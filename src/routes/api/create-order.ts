import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { WEBSITE_PACKAGE_AMOUNT_PAISE } from "@/lib/pricing";

const schema = z.object({
  customer_name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(6).max(20),
  idempotency_key: z.string().uuid(),
});

export const Route = createFileRoute("/api/create-order")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = schema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) {
          return Response.json({ error: "Please check your details." }, { status: 400 });
        }

        try {
          const payments = await import("@/lib/razorpay-payment.server");
          const { keyId } = payments.razorpayKeys();

          let order = await payments.findOrderByIdempotencyKey(parsed.data.idempotency_key);
          if (!order) {
            try {
              order = await payments.createPendingOrder({
                ...parsed.data,
                status_token: crypto.randomUUID(),
              });
            } catch (error) {
              if (!(error instanceof Error) || error.message !== "ORDER_ALREADY_EXISTS") throw error;
              order = await payments.findOrderByIdempotencyKey(parsed.data.idempotency_key);
              if (!order) throw error;
            }
          }
          order = await payments.ensureStatusToken(order);

          if (!order.razorpay_order_id) {
            const razorpayOrderId = await payments.createRazorpayOrder(order.id);
            order = await payments.saveRazorpayOrderId(order.id, razorpayOrderId);
          } else {
            // A retry: never charge twice for an order that is already paid.
            const result = await payments.reconcilePaymentOrder(order);
            if (result.verified) {
              return Response.json({
                already_paid: true,
                payment_id: result.paymentId,
                status_token: order.status_token,
              });
            }
          }

          if (order.amount !== WEBSITE_PACKAGE_AMOUNT_PAISE) {
            return Response.json({ error: "The price changed. Please refresh the page." }, { status: 409 });
          }

          return Response.json({
            order_id: order.razorpay_order_id,
            id: order.id,
            key_id: keyId,
            amount: order.amount,
            status_token: order.status_token,
          });
        } catch (error) {
          console.error("create-order failed", error);
          // TEMPORARY diagnostic: shows why it failed. Never prints key values.
          const reason = error instanceof Error ? error.message : "unknown";
          const found = (name: string) => (process.env[name]?.trim() ? "yes" : "NO");
          return Response.json(
            {
              error: `Reason: ${reason} | Key ID: ${found("RAZORPAY_KEY_ID")} | Key Secret: ${found("RAZORPAY_KEY_SECRET")}`,
            },
            { status: 502 },
          );
        }
      },
    },
  },
});


          
