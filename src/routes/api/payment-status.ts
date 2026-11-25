import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

// The token is the Razorpay order ID. No customer details are returned.
const schema = z.object({ token: z.string().regex(/^order_[A-Za-z0-9]+$/) });

export const Route = createFileRoute("/api/payment-status")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = schema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ error: "Invalid request" }, { status: 400 });

        try {
          const payments = await import("@/lib/razorpay-payment.server");
          const result = await payments.checkPayment(parsed.data.token);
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
