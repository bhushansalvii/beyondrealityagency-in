import { createFileRoute } from "@tanstack/react-router";

type WebhookBody = {
  event?: string;
  payload?: {
    payment?: { entity?: { order_id?: string } };
    order?: { entity?: { id?: string } };
  };
};

export const Route = createFileRoute("/api/razorpay-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env["RAZORPAY_WEBHOOK_SECRET"]?.trim();
        if (!secret) return Response.json({ error: "Webhook not configured" }, { status: 500 });

        const raw = await request.text();
        const { verifyHmacSha256 } = await import("@/lib/razorpay-crypto.server");
        if (!(await verifyHmacSha256(secret, raw, request.headers.get("x-razorpay-signature") ?? ""))) {
          return Response.json({ error: "Bad signature" }, { status: 400 });
        }
        const eventId = request.headers.get("x-razorpay-event-id");
        if (!eventId) return Response.json({ error: "Missing event ID" }, { status: 400 });

        try {
          const body = JSON.parse(raw) as WebhookBody;
          if (body.event !== "payment.captured" && body.event !== "order.paid") {
            return Response.json({ ok: true });
          }
          const orderId = body.payload?.payment?.entity?.order_id ?? body.payload?.order?.entity?.id;
          if (!orderId) return Response.json({ ok: true });

          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const inserted = await supabaseAdmin
            .from("razorpay_webhook_events")
            .insert({ event_id: eventId, event_type: body.event, razorpay_order_id: orderId });
          if (inserted.error) {
            if (inserted.error.code !== "23505") throw new Error("Could not record the event");
            const seen = await supabaseAdmin
              .from("razorpay_webhook_events")
              .select("processed_at")
              .eq("event_id", eventId)
              .maybeSingle();
            if (seen.error) throw new Error("Could not read the event");
            if (seen.data?.processed_at) return Response.json({ ok: true });
          }

          const payments = await import("@/lib/razorpay-payment.server");
          const order = await payments.findOrderByRazorpayId(orderId);
          if (order) {
            const result = await payments.reconcilePaymentOrder(order);
            // Non-200 makes Razorpay retry later.
            if (!result.verified) return Response.json({ error: "Not captured yet" }, { status: 503 });
          }

          const done = await supabaseAdmin
            .from("razorpay_webhook_events")
            .update({ processed_at: new Date().toISOString() })
            .eq("event_id", eventId);
          if (done.error) throw new Error("Could not finish the event");
          return Response.json({ ok: true });
        } catch (error) {
          console.error("razorpay-webhook failed", error);
          return Response.json({ error: "Processing failed" }, { status: 500 });
        }
      },
    },
  },
});
