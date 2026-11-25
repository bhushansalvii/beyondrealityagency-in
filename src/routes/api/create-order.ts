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
          const { idempotency_key: receipt, ...customer } = parsed.data;

          let order = await payments.findOrderByReceipt(receipt);
          if (order) {
            // A retry: never charge twice for an order that is already paid.
            const result = await payments.checkPayment(order.id);
            if (result.verified) {
              return Response.json({
                already_paid: true,
                payment_id: result.paymentId,
                status_token: order.id,
              });
            }
          }
          if (!order || order.amount !== WEBSITE_PACKAGE_AMOUNT_PAISE) {
            order = await payments.createRazorpayOrder({ receipt, ...customer });
          }

          return Response.json({
            order_id: order.id,
            id: order.id,
            key_id: keyId,
            amount: order.amount,
            status_token: order.id,
          });
        } catch (error) {
          console.error("create-order failed", error);
          const reason = error instanceof Error ? error.message : "unknown";
          return Response.json({ error: `Could not start the payment. (${reason})` }, { status: 502 });
        }
      },
    },
  },
});
