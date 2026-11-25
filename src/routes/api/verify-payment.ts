import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const schema = z.object({
  razorpay_order_id: z.string().trim().min(3).max(120),
  razorpay_payment_id: z.string().trim().min(3).max(120),
  razorpay_signature: z.string().trim().min(3).max(256),
  id: z.string().uuid(),
});

export const Route = createFileRoute("/api/verify-payment")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = schema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) {
          return Response.json({ verified: false, error: "Invalid request" }, { status: 400 });
        }
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, id } = parsed.data;

        try {
          const payments = await import("@/lib/razorpay-payment.server");
          const { verifyHmacSha256 } = await import("@/lib/razorpay-crypto.server");

          const order = await payments.findOrderById(id);
          if (!order || order.razorpay_order_id !== razorpay_order_id) {
            return Response.json({ verified: false, error: "Order not found" }, { status: 404 });
          }
          const valid = await verifyHmacSha256(
            payments.razorpayKeys().keySecret,
            `${order.razorpay_order_id}|${razorpay_payment_id}`,
            razorpay_signature,
          );
          if (!valid) {
            return Response.json({ verified: false, error: "Signature mismatch" }, { status: 400 });
          }

          // Confirms with Razorpay that the money is captured, for the right amount.
          const result = await payments.reconcilePaymentOrder(order, razorpay_payment_id);
          return Response.json({ verified: result.verified, payment_id: result.paymentId });
        } catch (error) {
          console.error("verify-payment failed", error);
          return Response.json({ verified: false, error: "Could not confirm yet" }, { status: 502 });
        }
      },
    },
  },
});
