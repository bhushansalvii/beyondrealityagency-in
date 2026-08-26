import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const schema = z.object({
  customer_name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(6).max(20),
});

const AMOUNT = 999900;

export const Route = createFileRoute("/api/create-order")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = schema.safeParse(await request.json());
        if (!parsed.success) {
          return Response.json({ error: "Invalid details" }, { status: 400 });
        }

        const keyId = process.env["RAZORPAY_KEY_ID"];
        const keySecret = process.env["RAZORPAY_KEY_SECRET"];
        if (!keyId || !keySecret) {
          return Response.json({ error: "Payments not configured" }, { status: 500 });
        }

        const res = await fetch("https://api.razorpay.com/v1/orders", {
          method: "POST",
          headers: {
            Authorization: `Basic ${btoa(`${keyId}:${keySecret}`)}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: AMOUNT,
            currency: "INR",
            receipt: `rcpt_${Date.now()}`,
          }),
        });

        const order = (await res.json()) as { id?: string; error?: unknown };
        if (!res.ok || !order.id) {
          return Response.json({ error: "Could not create payment order" }, { status: 502 });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin
          .from("orders")
          .insert({
            customer_name: parsed.data.customer_name,
            email: parsed.data.email,
            phone: parsed.data.phone,
            service: "Website Package",
            amount: AMOUNT,
            razorpay_order_id: order.id,
            status: "pending",
          })
          .select("id")
          .single();

        if (error || !data) {
          return Response.json({ error: "Could not save your order" }, { status: 500 });
        }

        return Response.json({
          order_id: order.id,
          id: data.id,
          key_id: keyId,
          amount: AMOUNT,
        });
      },
    },
  },
});
