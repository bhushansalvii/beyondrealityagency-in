// No database: Razorpay itself stores each order, the customer details and the payment status.
import { WEBSITE_PACKAGE_AMOUNT_PAISE } from "@/lib/pricing";

const RAZORPAY_API = "https://api.razorpay.com/v1";

export type RazorpayOrder = {
  id: string;
  amount: number;
  amount_paid?: number;
  currency: string;
  status: string;
  receipt?: string;
};

type RazorpayPayment = {
  id?: string;
  order_id?: string;
  amount?: number;
  currency?: string;
  status?: string;
};

export function razorpayKeys(): { keyId: string; keySecret: string } {
  const keyId = process.env["RAZORPAY_KEY_ID"]?.trim();
  const keySecret = process.env["RAZORPAY_KEY_SECRET"]?.trim();
  if (!keyId || !keySecret) throw new Error("Razorpay keys are not configured");
  return { keyId, keySecret };
}

async function razorpayApi<T>(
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

export async function findOrderByReceipt(receipt: string): Promise<RazorpayOrder | null> {
  const result = await razorpayApi<{ items?: RazorpayOrder[] }>(
    `orders?receipt=${encodeURIComponent(receipt)}`,
  );
  return result.items?.find((order) => order.receipt === receipt) ?? null;
}

export async function createRazorpayOrder(input: {
  receipt: string;
  customer_name: string;
  email: string;
  phone: string;
}): Promise<RazorpayOrder> {
  const order = await razorpayApi<RazorpayOrder>("orders", {
    method: "POST",
    body: {
      amount: WEBSITE_PACKAGE_AMOUNT_PAISE,
      currency: "INR",
      receipt: input.receipt,
      notes: {
        service: "Website Package",
        customer_name: input.customer_name,
        email: input.email,
        phone: input.phone,
      },
    },
  });
  if (!order.id) throw new Error("Razorpay did not return an order ID");
  return order;
}

// Confirms with Razorpay that the money is captured, for the right order and amount.
export async function checkPayment(
  orderId: string,
  claimedPaymentId?: string,
): Promise<{ verified: boolean; paymentId: string | null }> {
  const notPaid = { verified: false, paymentId: null };
  const path = `orders/${encodeURIComponent(orderId)}`;
  const order = await razorpayApi<RazorpayOrder>(path);
  if (
    order.id !== orderId ||
    order.amount !== WEBSITE_PACKAGE_AMOUNT_PAISE ||
    order.currency !== "INR"
  ) {
    return notPaid;
  }

  const result = await razorpayApi<{ items?: RazorpayPayment[] }>(`${path}/payments`);
  const matching = (result.items ?? []).filter(
    (payment) =>
      payment.order_id === orderId &&
      payment.amount === WEBSITE_PACKAGE_AMOUNT_PAISE &&
      payment.currency === "INR" &&
      (!claimedPaymentId || payment.id === claimedPaymentId),
  );

  const captured = matching.find((payment) => payment.status === "captured");
  if (captured?.id) return { verified: true, paymentId: captured.id };

  const authorized = matching.find((payment) => payment.status === "authorized");
  if (!authorized?.id) return notPaid;
  const after = await razorpayApi<RazorpayPayment>(
    `payments/${encodeURIComponent(authorized.id)}/capture`,
    { method: "POST", body: { amount: WEBSITE_PACKAGE_AMOUNT_PAISE, currency: "INR" } },
  );
  return after.status === "captured" ? { verified: true, paymentId: authorized.id } : notPaid;
}
