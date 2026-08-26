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
        const parsed = schema.safeParse(await request.json());
        if (!parsed.success) {
          return Response.json({ verified: false, error: "Invalid request" }, { status: 400 });
        }
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, id } = parsed.data;

        const keySecret = process.env["RAZORPAY_KEY_SECRET"];
        if (!keySecret) {
          return Response.json({ verified: false, error: "Payments not configured" }, { status: 500 });
        }

        const encoder = new TextEncoder();
        const key = await crypto.subtle.importKey(
          "raw",
          encoder.encode(keySecret),
          { name: "HMAC", hash: "SHA-256" },
          false,
          ["sign"],
        );
        const sigBytes = await crypto.subtle.sign(
          "HMAC",
          key,
          encoder.encode(`${razorpay_order_id}|${razorpay_payment_id}`),
        );
        const expected = Array.from(new Uint8Array(sigBytes))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");

        if (expected.length !== razorpay_signature.length) {
          return Response.json({ verified: false, error: "Signature mismatch" }, { status: 400 });
        }
        let diff = 0;
        for (let i = 0; i < expected.length; i++) {
          diff |= expected.charCodeAt(i) ^ razorpay_signature.charCodeAt(i);
        }
        if (diff !== 0) {
          return Response.json({ verified: false, error: "Signature mismatch" }, { status: 400 });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { error } = await supabaseAdmin
          .from("orders")
          .update({ status: "confirmed", razorpay_payment_id })
          .eq("id", id)
          .eq("razorpay_order_id", razorpay_order_id);

        if (error) {
          return Response.json({ verified: false, error: "Could not confirm order" }, { status: 500 });
        }

        return Response.json({ verified: true });
      },
    },
  },
});
