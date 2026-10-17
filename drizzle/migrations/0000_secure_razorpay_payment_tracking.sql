ALTER TABLE public.orders
  ADD COLUMN currency text NOT NULL DEFAULT 'INR',
  ADD COLUMN idempotency_key text,
  ADD COLUMN status_token text,
  ADD COLUMN verified_at timestamptz,
  ADD COLUMN updated_at timestamptz NOT NULL DEFAULT now();

CREATE UNIQUE INDEX orders_idempotency_key_uidx ON public.orders (idempotency_key) WHERE idempotency_key IS NOT NULL;
CREATE UNIQUE INDEX orders_status_token_uidx ON public.orders (status_token) WHERE status_token IS NOT NULL;
CREATE UNIQUE INDEX orders_razorpay_order_id_uidx ON public.orders (razorpay_order_id) WHERE razorpay_order_id IS NOT NULL;

CREATE TABLE public.razorpay_webhook_events (
  event_id text PRIMARY KEY,
  event_type text NOT NULL,
  razorpay_order_id text,
  created_at timestamptz NOT NULL DEFAULT now(),
  processed_at timestamptz
);
GRANT ALL ON public.razorpay_webhook_events TO service_role;
ALTER TABLE public.razorpay_webhook_events ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON public.orders TO service_role;