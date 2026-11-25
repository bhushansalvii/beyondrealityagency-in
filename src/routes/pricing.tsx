import { createFileRoute } from "@tanstack/react-router";
import { Check, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { WEBSITE_PACKAGE_PRICE_LABEL } from "@/lib/pricing";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Beyond Reality" },
      { name: "description", content: "One simple plan: ₹9999 for a complete custom website. 8-day delivery, mobile responsive, SEO ready." },
      { property: "og:title", content: "Pricing — Beyond Reality" },
      { property: "og:description", content: "Simple, transparent pricing for world-class web development." },
      { property: "og:url", content: "https://beyondrealityagency-in.lovable.app/pricing" },
    ],
    links: [{ rel: "canonical", href: "https://beyondrealityagency-in.lovable.app/pricing" }],
  }),
  component: PricingPage,
});

const includes = [
  "Custom Designed website",
  "1 Year Domain Free",
  "1 Hosting Free",
  "Call Button Integration",
  "Social Media Integration",
  "Fully Responsive (Tab,Laptop or Desktop)",
  "Full SEO Friendly",
  "WhatsApp integration",
  "Contact form & email setup",
  "8-day delivery",
];

const faqs = [
  {
    q: "How many revisions are included?",
    a: "You get 2 rounds of revisions after the preview to fine-tune design and content. Additional revisions are available at a small fee.",
  },
  {
    q: "Is hosting included in the price?",
    a: "Yes Hosting is included in the ₹9999 package,Yes It Is Included But For Limited Period.",
  },
  {
    q: "What happens after delivery?",
    a: "You get 1 Years of free post-delivery support for bug fixes. After that, ongoing maintenance plans are available — speed, security updates, content changes.",
  },
  {
    q: "What if I'm not satisfied with the preview?",
    a: "If the initial preview doesn't meet expectations, we'll revise it until you're happy. No risk.",
  },
];

declare global {
  interface Window {
    Razorpay: any;
  }
}

function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

const STORAGE_KEY = "br_payment_token";

function saveToken(token: string | null) {
  try {
    if (token) localStorage.setItem(STORAGE_KEY, token);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // storage can be blocked (private mode); payment still works
  }
}

function readToken() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function PricingPage() {
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ customer_name: "", email: "", phone: "" });
  const [paymentId, setPaymentId] = useState("");
  // Same details = same key, so a retry reuses the same order.
  const attempt = useRef({ details: "", key: "" });

  const showConfirmed = (id?: string) => {
    setPaymentId(id ?? "");
    setConfirmed(true);
    setLoading(false);
    setError("");
  };

  // Restores the confirmation after a refresh, or after an iPhone user returns from a UPI app.
  useEffect(() => {
    const check = async () => {
      const token = readToken();
      if (!token || document.visibilityState !== "visible") return;
      try {
        const res = await fetch("/api/payment-status", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });
        const result = await res.json();
        if (result.status === "confirmed" && readToken() === token) showConfirmed(result.payment_id);
      } catch {
        // checked again on the next return to the page
      }
    };
    check();
    document.addEventListener("visibilitychange", check);
    return () => document.removeEventListener("visibilitychange", check);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (form.customer_name.trim().length < 2) return setError("Please enter your full name.");
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return setError("Please enter a valid email address.");
    if (form.phone.trim().length < 6) return setError("Please enter a valid phone number.");

    setLoading(true);
    try {
      const ok = await loadRazorpay();
      if (!ok) throw new Error("Could not load the payment window.");

      const details = {
        customer_name: form.customer_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      };
      const fingerprint = JSON.stringify(details);
      if (attempt.current.details !== fingerprint) {
        attempt.current = { details: fingerprint, key: crypto.randomUUID() };
      }

      const orderRes = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...details, idempotency_key: attempt.current.key }),
      });
      const order = await orderRes.json();
      if (!orderRes.ok) throw new Error(order.error || "Could not start the payment.");
      saveToken(order.status_token);
      if (order.already_paid) return showConfirmed(order.payment_id);

      const rzp = new window.Razorpay({
        key: order.key_id,
        amount: order.amount,
        currency: "INR",
        name: "Beyond Reality Agency",
        description: "Beyond Reality Web Package",
        order_id: order.order_id,
        prefill: { name: form.customer_name, email: form.email, contact: form.phone },
        theme: { color: "#a855f7" },
        modal: {
          ondismiss: () => {
            setLoading(false);
            setError("Payment cancelled. You can try again.");
          },
        },
        handler: async (response: any) => {
          try {
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                id: order.id,
              }),
            });
            const result = await verifyRes.json();
            if (result.verified) {
              showConfirmed(result.payment_id);
            } else {
              setError("We could not confirm your payment yet. If money was debited, do not pay again. Contact us on WhatsApp.");
            }
          } catch {
            setError("We could not confirm your payment yet. If money was debited, do not pay again. Contact us on WhatsApp.");
          } finally {
            setLoading(false);
          }
        },
      });
      rzp.on("payment.failed", () => {
        setLoading(false);
        setError("Payment failed. Please try again.");
      });
      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setLoading(false);
    }
  };


  return (
    <>
      <section className="relative py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-aurora-teal">Pricing</span>
          <h1 className="mt-4 font-display text-5xl font-bold sm:text-7xl">
            One plan. <span className="text-aurora">Everything you need.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            No hidden fees, no inflated retainers. One transparent price for a complete,
            production-ready website.
          </p>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-3xl px-4">
          <div className="relative">
            <div className="absolute -inset-1 rounded-[2.5rem] bg-[image:var(--gradient-aurora)] opacity-60 blur-2xl animate-pulse-glow" />
            <div className="relative overflow-hidden rounded-[2.5rem] glass-strong p-10 sm:p-14 glow-ring">
              <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-aurora-magenta/30 blur-3xl" />
              <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-aurora-teal/30 blur-3xl" />

              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-aurora-teal">
                  <Sparkles className="h-3 w-3" /> Beyond Reality Web Package
                </div>
                <div className="mt-6">
                  <div className="font-display text-3xl font-bold text-aurora opacity-70 line-through sm:text-4xl">
                    ₹50,000
                  </div>
                  <div className="flex items-end gap-3">
                    <span className="font-display text-6xl font-bold text-aurora sm:text-7xl">{WEBSITE_PACKAGE_PRICE_LABEL}</span>
                    <span className="pb-3 text-sm text-muted-foreground">one-time</span>
                  </div>
                </div>

                <p className="mt-3 text-sm text-muted-foreground">A complete, custom website — designed, built, and launched in 8 days.</p>

                <ul className="mt-10 grid gap-3 sm:grid-cols-2">
                  {includes.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-aurora-teal/20 text-aurora-teal">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>

                {confirmed ? (
                  <div className="mt-10 rounded-[24px] glass p-6 text-center">
                    <p className="font-display text-2xl font-bold text-aurora">Payment confirmed</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Thank you! We'll be in touch shortly on WhatsApp and email.
                    </p>
                    {paymentId && <p className="mt-2 break-all text-xs text-muted-foreground">Payment ID: {paymentId}</p>}
                    <button
                      type="button"
                      onClick={() => {
                        saveToken(null);
                        attempt.current = { details: "", key: "" };
                        setConfirmed(false);
                        setShowForm(false);
                      }}
                      className="mt-4 text-xs underline text-muted-foreground"
                    >
                      Start a new order
                    </button>
                  </div>
                ) : !showForm ? (
                  <button
                    onClick={() => setShowForm(true)}
                    className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[image:var(--gradient-aurora)] px-6 py-4 text-base font-semibold text-white shadow-glow-magenta transition hover:scale-[1.02]"
                  >
                    Get Started
                  </button>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-10 space-y-4" noValidate>
                    <input
                      value={form.customer_name}
                      onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                      placeholder="Full name"
                      maxLength={100}
                      className="w-full rounded-2xl glass px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-aurora-blue"
                    />
                    <input
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      type="email"
                      placeholder="Email"
                      maxLength={255}
                      className="w-full rounded-2xl glass px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-aurora-blue"
                    />
                    <input
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      type="tel"
                      placeholder="Phone / WhatsApp number"
                      maxLength={20}
                      className="w-full rounded-2xl glass px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-aurora-blue"
                    />
                    {error && <p className="text-sm text-destructive">{error}</p>}
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[image:var(--gradient-aurora)] px-6 py-4 text-base font-semibold text-white shadow-glow-magenta transition hover:scale-[1.02] disabled:opacity-60"
                    >
                      {loading ? "Processing..." : `Pay ${WEBSITE_PACKAGE_PRICE_LABEL} securely`}
                    </button>
                  </form>
                )}

              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="mx-auto max-w-3xl px-4">
          <div className="text-center">
            <span className="text-xs uppercase tracking-[0.3em] text-aurora-teal">FAQ</span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Questions, answered.</h2>
          </div>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => <FaqItem key={f.q} {...f} defaultOpen={i === 0} />)}
          </div>
        </div>
      </section>
    </>
  );
}

function FaqItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="overflow-hidden rounded-2xl glass">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-display text-lg font-semibold">{q}</span>
        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/5 transition-transform ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      {open && (
        <div className="px-6 pb-6 text-sm text-muted-foreground animate-fade-in">{a}</div>
      )}
    </div>
  );
}
