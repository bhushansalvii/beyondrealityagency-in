import { createServerFileRoute } from "@tanstack/react-start/server";

export const ServerRoute = createServerFileRoute("/api/verify-payment").methods({
  POST: async ({ request }) => {
    const { order_id, payment_id, signature } = await request.json();

    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(keySecret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );

    const signatureBytes = await crypto.subtle.sign(
      "HMAC",
      key,
      encoder.encode(`${order_id}|${payment_id}`)
    );

    const generatedSignature = Array.from(new Uint8Array(signatureBytes))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

    const isValid = generatedSignature === signature;

    return Response.json({ verified: isValid });
  },
});
