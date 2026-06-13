import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { ArrowRight, Sparkles, Zap, Smartphone, Globe, LifeBuoy, Code2, ShoppingBag, LayoutDashboard, Star } from "lucide-react";
import { TiltCard } from "@/components/tilt-card";

const HeroScene = lazy(() => import("@/components/hero-scene").then(m => ({ default: m.HeroScene })));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Beyond Reality — AI-Powered Web Development Agency" },
      { name: "description", content: "Futuristic web development for local businesses across India and international clients. Custom sites, e-commerce, web apps." },
      { property: "og:title", content: "Beyond Reality — AI-Powered Web Development Agency" },
      { property: "og:description", content: "We build websites that go beyond reality." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <WhoWeAre />
      <ServicesSnapshot />
      <Testimonials />
      <WhyChoose />
      <FinalCTA />
    </>
  );
}

function Hero() {
  return (
    <section className="relative -mt-24 flex min-h-[100svh] items-center overflow-hidden pt-24">
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-4">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-aurora-teal">
            <Sparkles className="h-3.5 w-3.5" /> AI-Powered Web Agency
          </div>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] sm:text-7xl md:text-8xl">
            We build websites <br />
            <span className="text-aurora">beyond reality.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
            Beyond Reality is a futuristic web development studio crafting fast, beautiful,
            conversion-focused experiences for local businesses across India and clients worldwide.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#work" className="group inline-flex items-center gap-2 rounded-full glass-strong px-6 py-3.5 font-semibold transition hover:bg-white/10">
              See Our Work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-aurora)] px-6 py-3.5 font-semibold text-white shadow-glow-magenta transition hover:scale-[1.03]">
              Get a Free Quote <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-muted-foreground/70">
        Scroll to explore
      </div>
    </section>
  );
}

const stats = [
  { n: "12+", l: "Countries Served" },
  { n: "150+", l: "Websites Delivered" },
  { n: "98%", l: "Client Satisfaction" },
  { n: "5+", l: "Years In Business" },
];

function TrustBar() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="rounded-3xl glass-strong p-8 sm:p-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="text-center">
                <div className="font-display text-4xl font-bold text-aurora sm:text-5xl">{s.n}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhoWeAre() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-aurora-teal">Who we are</span>
        <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
          A creative tech studio on a mission to{" "}
          <span className="text-aurora">grow your business online.</span>
        </h2>
        <p className="mt-6 text-lg text-muted-foreground">
          We blend design, AI, and engineering to deliver web experiences that feel a generation ahead —
          built fast, optimized for conversions, and made to scale with you.
        </p>
      </div>
    </section>
  );
}

const services = [
  { icon: Code2, title: "Business Websites", desc: "Custom sites for restaurants, clinics, salons, portfolios & landing pages." },
  { icon: ShoppingBag, title: "E-Commerce", desc: "Online stores with payments, inventory & catalog management built in." },
  { icon: LayoutDashboard, title: "Web Apps", desc: "Dashboards, booking systems & CRM portals tailored to your workflow." },
];

function ServicesSnapshot() {
  return (
    <section id="work" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-aurora-teal">What we do</span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Services that ship.</h2>
          </div>
          <Link to="/services" className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-semibold hover:bg-white/10">
            All Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <TiltCard key={s.title} className="rounded-3xl">
              <div className="h-full rounded-3xl glass-strong p-8">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--gradient-aurora-soft)] text-white shadow-glow">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{s.desc}</p>
                <Link to="/services" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-aurora-teal">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  { name: "Priya Sharma", biz: "Boutique Owner", country: "India", text: "Our new website tripled enquiries in the first month. The design is stunning." },
  { name: "Marcus Holden", biz: "Café Founder", country: "UK", text: "Beyond Reality delivered in 12 days. Fast, professional, and the result blew us away." },
  { name: "Aisha Khan", biz: "Clinic Director", country: "UAE", text: "Booking system is flawless. Our patients love how easy it is to schedule appointments." },
];

function Testimonials() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-aurora-teal">Loved worldwide</span>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Clients who went beyond.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-3xl glass-strong p-8">
              <div className="flex gap-1 text-aurora-teal">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground/90">"{t.text}"</p>
              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.biz} · {t.country}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const reasons = [
  { icon: Sparkles, title: "Custom-Built", desc: "No templates. Every site designed and coded for your brand." },
  { icon: Zap, title: "Fast Delivery", desc: "From kickoff to launch in as little as 14 days." },
  { icon: Smartphone, title: "Mobile-First", desc: "Pixel-perfect on every device, optimized for thumbs." },
  { icon: Globe, title: "Global Clients", desc: "Serving businesses across India and 12+ countries." },
  { icon: LifeBuoy, title: "Ongoing Support", desc: "We're here after launch — maintenance, updates, growth." },
];

function WhyChoose() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-aurora-teal">Why Beyond Reality</span>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Built different. On purpose.</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:grid-cols-5">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-2xl glass p-6 transition hover:glass-strong">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-[image:var(--gradient-aurora-soft)] text-white">
                <r.icon className="h-4 w-4" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">{r.title}</h3>
              <p className="mt-2 text-xs text-muted-foreground">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-5xl px-4">
        <div className="relative overflow-hidden rounded-[2.5rem] glass-strong p-12 text-center glow-ring sm:p-20">
          <div className="absolute inset-0 -z-10 opacity-60">
            <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-aurora-magenta/40 blur-3xl" />
            <div className="absolute -bottom-20 right-1/4 h-72 w-72 rounded-full bg-aurora-teal/40 blur-3xl" />
          </div>
          <h2 className="font-display text-4xl font-bold sm:text-6xl">
            Ready to build something <span className="text-aurora">beyond reality?</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">Let's talk. Free quote in 24 hours.</p>
          <Link to="/contact" className="mt-10 inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-aurora)] px-8 py-4 text-base font-semibold text-white shadow-glow-magenta transition hover:scale-105">
            Start Your Project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
