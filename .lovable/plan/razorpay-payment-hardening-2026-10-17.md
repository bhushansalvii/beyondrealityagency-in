# Razorpay payment hardening

## What will change
- Align the checkout display with the ₹9,999 amount already sent by the server and explain order-creation failures safely.
- Harden server order creation with validation, retry idempotency, trusted price, and payment verification against Razorpay's actual captured-payment status, expected order, amount, and currency.
- Add signed, duplicate-safe webhook handling and a private payment-status lookup used by a refresh-safe thank-you page.
- Preserve the existing visual design; add a small amount correctness test and explain remaining Razorpay test/live and webhook setup requirements.

## Technical details
- Keep credentials and payment authority in existing server routes; use Cloudflare-compatible Web Crypto and the server-only database client.
- Extend the existing orders table additively and create a service-role-only webhook event ledger.
- Do not treat browser callbacks as proof of payment. Do not enable live checkout until explicit live opt-in; test credentials and webhook setup remain external configuration.
