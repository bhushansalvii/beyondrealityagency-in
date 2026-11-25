import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { WEBSITE_PACKAGE_AMOUNT_PAISE } from "@/lib/pricing";

export type PaymentOrder = {
  id: string;
  amount: number;
  currency: string;
  status: string;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  status_token: string | null;
  idempotency_key: string | null;
};

const ORDER_COLUMNS =
  "id, amount, currency, status, razorpay_order_id, razorpay_payment_id, status_token, idempotency_key" as const;
const RAZORPAY_API = "https://api.razorpay.com/v1";

type ApiOrder = {
  id?: string;
  amount?: number;
  amount_paid?: number;
  currency?: string;
  status?: string;
};

type ApiPayment = {
  id?: string;
  order_id?: string;
  amount?: number;
  currency?: string;
  status?: string;
};

type ApiPaymentList = { items?: ApiPayment[] };

export function razorpayKeys(): { keyId: string; keySecret: string } {
  const keyId = process.env["RAZORPAY_KEY_ID"]?.trim();
  const keySecret = process.env["RAZORPAY_KEY_SECRET"]?.trim();
  if (!keyId || !keySecret) throw new Error("Razorpay keys are not configured");
  return { keyId, keySecret };
}

export async function razorpayApi<T>(
  path: string,
  options: { method?: "GET" | "POST"; body?: unknown } = {},
): Promise<T> {
  const { keyId, keySecret } = razorpayKeys();
  const response = await fetch(`${RAZORPAY_API}/${path}`, {
    method: options.method ?? "GET",
    headers: {
      Authorization: `Basic ${btoa(`${keyId}:${keySecret}`)}`,
      "Content-Type": "application/json",
    },
    ...(options.body === undefined ? {} : { body: JSON.stringify(options.body) }),
  });

  if (!response.ok) {
    const details = await response.text();
    console.error(`Razorpay request failed [${response.status}]: ${details}`);
    throw new Error(`Razorpay request failed [${response.status}]`);
  }

  return (await response.json()) as T;
}

export async function findOrderByIdempotencyKey(key: string): Promise<PaymentOrder | null> {
  const { data, error } = await supabaseAdmin
    .from("orders")
    .select(ORDER_COLUMNS)
    .eq("idempotency_key", key)
    .maybeSingle();
  if (error) throw new Error("Could not read the payment order");
  return data;
}

export async function findOrderById(id: string): Promise<PaymentOrder | null> {
  const { data, error } = await supabaseAdmin
    .from("orders")
    .select(ORDER_COLUMNS)
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error("Could not read the payment order");
  return data;
}

export async function findOrderByStatusToken(token: string): Promise<PaymentOrder | null> {
  const { data, error } = await supabaseAdmin
    .from("orders")
    .select(ORDER_COLUMNS)
    .eq("status_token", token)
    .maybeSingle();
  if (error) throw new Error("Could not read the payment status");
  return data;
}

export async function findOrderByRazorpayId(orderId: string): Promise<PaymentOrder | null> {
  const { data, error } = await supabaseAdmin
    .from("orders")
    .select(ORDER_COLUMNS)
    .eq("razorpay_order_id", orderId)
    .maybeSingle();
  if (error) throw new Error("Could not read the payment order");
  return data;
}

export async function createPendingOrder(input: {
  customer_name: string;
  email: string;
  phone: string;
  idempotency_key: string;
  status_token: string;
}): Promise<PaymentOrder> {
  const { data, error } = await supabaseAdmin
    .from("orders")
    .insert({
      customer_name: input.customer_name,
      email: input.email,
      phone: input.phone,
      service: "Website Package",
      amount: WEBSITE_PACKAGE_AMOUNT_PAISE,
      currency: "INR",
      status: "pending",
      idempotency_key: input.idempotency_key,
      status_token: input.status_token,
    })
    .select(ORDER_COLUMNS)
    .single();

  if (error || !data) {
    if (error?.code === "23505") throw new Error("ORDER_ALREADY_EXISTS");
    throw new Error("Could not save the payment order");
  }
  return data;
}

export async function ensureStatusToken(order: PaymentOrder): Promise<PaymentOrder> {
  if (order.status_token) return order;

  const { data, error } = await supabaseAdmin
    .from("orders")
    .update({ status_token: crypto.randomUUID() })
    .eq("id", order.id)
    .is("status_token", null)
    .select(ORDER_COLUMNS)
    .maybeSingle();
  if (error) throw new Error("Could not prepare the payment status");
  if (data) return data;

  const refreshed = await findOrderById(order.id);
  if (!refreshed) throw new Error("Could not read the payment order");
  return refreshed;
}

export async function createRazorpayOrder(internalOrderId: string): Promise<string> {
  const result = await razorpayApi<{ id?: string }>("orders", {
    method: "POST",
    body: {
      amount: WEBSITE_PACKAGE_AMOUNT_PAISE,
      currency: "INR",
      receipt: internalOrderId.slice(0, 40),
      notes: { internalOrderId },
    },
  });
  if (!result.id) throw new Error("Razorpay did not return an order ID");
  return result.id;
}

export async function saveRazorpayOrderId(
  internalOrderId: string,
  razorpayOrderId: string,
): Promise<PaymentOrder> {
  const { data, error } = await supabaseAdmin
    .from("orders")
    .update({ razorpay_order_id: razorpayOrderId })
    .eq("id", internalOrderId)
    .is("razorpay_order_id", null)
    .select(ORDER_COLUMNS)
    .maybeSingle();
  if (error) throw new Error("Could not attach the payment order");
  if (data) return data;
  const current = await findOrderById(internalOrderId);
  if (!current?.razorpay_order_id) throw new Error("Could not attach the payment order");
  return current;
}

async function getCapturedPayment(
  razorpayOrderId: string,
  claimedPaymentId?: string,
): Promise<string | null> {
  const order = await razorpayApi<ApiOrder>(`orders/${encodeURIComponent(razorpayOrderId)}`);
  if (
    order.id !== razorpayOrderId ||
    order.amount !== WEBSITE_PACKAGE_AMOUNT_PAISE ||
    order.currency !== "INR"
  ) {
    return null;
  }

  const result = await razorpayApi<ApiPaymentList>(
    `orders/${encodeURIComponent(razorpayOrderId)}/payments`,
  );
  const payments = Array.isArray(result.items) ? result.items : [];
  const matchesOrder = (payment: ApiPayment) =>
    payment.order_id === razorpayOrderId &&
    payment.amount === WEBSITE_PACKAGE_AMOUNT_PAISE &&
    payment.currency === "INR" &&
    (!claimedPaymentId || payment.id === claimedPaymentId);

  const captured = payments.find((payment) => payment.status === "captured" && matchesOrder(payment));
  if (
    captured?.id &&
    order.status === "paid" &&
    order.amount_paid === WEBSITE_PACKAGE_AMOUNT_PAISE
  ) {
    return captured.id;
  }

  const authorized = payments.find(
    (payment) => payment.status === "authorized" && payment.id && matchesOrder(payment),
  );
  if (order.status !== "attempted" || !authorized?.id) return null;

  const resultAfterCapture = await razorpayApi<ApiPayment>(
    `payments/${encodeURIComponent(authorized.id)}/capture`,
    { method: "POST", body: { amount: WEBSITE_PACKAGE_AMOUNT_PAISE, currency: "INR" } },
  );
  if (
    resultAfterCapture.id === authorized.id &&
    resultAfterCapture.order_id === razorpayOrderId &&
    resultAfterCapture.status === "captured" &&
    resultAfterCapture.amount === WEBSITE_PACKAGE_AMOUNT_PAISE &&
    resultAfterCapture.currency === "INR"
  ) {
    return authorized.id;
  }
  return null;
}

export async function reconcilePaymentOrder(
  order: PaymentOrder,
  claimedPaymentId?: string,
): Promise<{ verified: boolean; paymentId: string | null }> {
  if (order.status === "confirmed" && order.razorpay_payment_id) {
    return { verified: true, paymentId: order.razorpay_payment_id };
  }
  if (
    order.status !== "pending" ||
    !order.razorpay_order_id ||
    order.amount !== WEBSITE_PACKAGE_AMOUNT_PAISE ||
    order.currency !== "INR"
  ) {
    return { verified: false, paymentId: null };
  }

  const paymentId = await getCapturedPayment(order.razorpay_order_id, claimedPaymentId);
  if (!paymentId) return { verified: false, paymentId: null };

  const verifiedAt = new Date().toISOString();
  const { data, error } = await supabaseAdmin
    .from("orders")
    .update({
      status: "confirmed",
      razorpay_payment_id: paymentId,
      verified_at: verifiedAt,
      updated_at: verifiedAt,
    })
    .eq("id", order.id)
    .eq("razorpay_order_id", order.razorpay_order_id)
    .eq("status", "pending")
    .select("id")
    .maybeSingle();
  if (error) throw new Error("Could not save the payment confirmation");
  if (data) return { verified: true, paymentId };

  const current = await findOrderById(order.id);
  if (current?.status === "confirmed" && current.razorpay_payment_id) {
    return { verified: true, paymentId: current.razorpay_payment_id };
  }
  return { verified: false, paymentId: null };
}