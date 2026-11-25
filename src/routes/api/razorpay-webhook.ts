import { createFileRoute } from "@tanstack/react-router";

// Optional. Razorpay holds the payment records, so this only verifies and logs events.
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
        console.log("Razorpay webhook received", request.headers.get("x-razorpay-event-id"));
        return Response.json({ ok: true });
      },
    },
  },
});
