import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const schema = z.object({ token: z.string().uuid() });

// Private lookup by random token. Returns no customer details.
export const Route = createFileRoute("/api/payment-status")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = schema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ error: "Invalid request" }, { status: 400 });

        try {
          const payments = await import("@/lib/razorpay-payment.server");
          const order = await payments.findOrderByStatusToken(parsed.data.token);
          if (!order) return Response.json({ error: "Not found" }, { status: 404 });
          const result = await payments.reconcilePaymentOrder(order);
          return Response.json(
            { status: result.verified ? "confirmed" : "pending", payment_id: result.paymentId },
            { headers: { "Cache-Control": "no-store" } },
          );
        } catch (error) {
          console.error("payment-status failed", error);
          return Response.json({ error: "Could not check the payment" }, { status: 502 });
        }
      },
    },
  },
});
