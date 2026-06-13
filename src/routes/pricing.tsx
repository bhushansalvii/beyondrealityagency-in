import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Sparkles } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Beyond Reality" },
      { name: "description", content: "One simple plan: ₹14,999 for a complete custom website. 14-day delivery, mobile responsive, SEO ready." },
      { property: "og:title", content: "Pricing — Beyond Reality" },
      { property: "og:description", content: "Simple, transparent pricing for world-class web development." },
    ],
  }),
  component: PricingPage,
});

const includes = [
  "Custom designed website",
  "Up to 10 pages",
  "Fully mobile responsive",
  "SEO setup & meta tags",
  "Speed optimization",
  "WhatsApp integration",
  "Contact form & email setup",
  "14-day delivery",
];

const faqs = [
  {
    q: "How many revisions are included?",
    a: "You get 2 rounds of revisions after the preview to fine-tune design and content. Additional revisions are available at a small fee.",
  },
  {
    q: "Is hosting included in the price?",
    a: "Hosting is not included in the ₹14,999 package, but we'll help you set up affordable hosting (typically ₹2,000–₹6,000/year depending on your needs).",
  },
  {
    q: "What happens after delivery?",
    a: "You get 30 days of free post-delivery support for bug fixes. After that, ongoing maintenance plans are available — speed, security updates, content changes.",
  },
  {
    q: "What if I'm not satisfied with the preview?",
    a: "If the initial preview doesn't meet expectations, we'll revise it until you're happy — or you can walk away before the 50% milestone payment. No risk.",
  },
];

function PricingPage() {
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
                <div className="mt-6 flex items-end gap-3">
                  <span className="font-display text-6xl font-bold text-aurora sm:text-7xl">₹14,999</span>
                  <span className="pb-3 text-sm text-muted-foreground">one-time</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">A complete, custom website — designed, built, and launched in 14 days.</p>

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

                <Link
                  to="/contact"
                  className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[image:var(--gradient-aurora)] px-6 py-4 text-base font-semibold text-white shadow-glow-magenta transition hover:scale-[1.02]"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl glass p-6 text-center">
            <p className="font-display text-lg font-bold">
              50% payment required after preview · Remaining 50% after final publishing
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Terms and conditions applied.
            </p>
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
