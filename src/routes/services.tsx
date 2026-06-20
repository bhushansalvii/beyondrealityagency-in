import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, ShoppingCart, Check, Clock, ExternalLink } from "lucide-react";
import { TiltCard } from "@/components/tilt-card";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Beyond Reality" },
      { name: "description", content: "Custom business websites, e-commerce, web apps & maintenance. Built fast, designed to convert." },
      { property: "og:title", content: "Services — Beyond Reality" },
      { property: "og:description", content: "Web development services for businesses worldwide." },
    ],
  }),
  component: ServicesPage,
});

const categories = [
  {
    icon: Briefcase,
    category: "Business Websites",
    services: [
      {
        name: "Custom Business Website",
        desc: "A bespoke marketing site that captures your brand and converts visitors into customers.",
        includes: ["Up to 10 custom pages", "Mobile responsive", "SEO setup", "Contact form & WhatsApp"],
        time: "8 days",
      },
      {
        name: "Landing Page",
        desc: "High-conversion single page for product launches, campaigns or lead generation.",
        includes: ["1 long-form page", "Conversion-optimized copy", "A/B test ready", "Analytics integration"],
        time: "7 days",
      },
      {
        name: "Portfolio Site",
        desc: "Showcase your work with cinematic galleries and immersive case studies.",
        includes: ["Project case studies", "Image & video galleries", "About & contact", "Smooth animations"],
        time: "8 days",
      },
      {
        name: "Restaurant / Clinic / Salon",
        desc: "Industry-tailored websites with menus, services, booking and WhatsApp orders.",
        includes: ["Menu / service pages", "Booking enquiries", "Maps & hours", "WhatsApp integration"],
        time: "8 days",
      },
    ],
  },
  {
    icon: ShoppingCart,
    category: "E-Commerce",
    services: [
      {
        name: "Online Store",
        desc: "Full-featured store ready for launch — products, cart, checkout, payments.",
        includes: ["Product catalog", "Cart & checkout", "Payment gateway", "Order management"],
        time: "21 days",
      },
      {
        name: "Product Catalog Site",
        desc: "Beautiful catalog browsing without the full checkout — perfect for B2B inquiries.",
        includes: ["Category navigation", "Search & filters", "Enquiry forms", "WhatsApp ordering"],
        time: "8 days",
      },
    ],
  },
];

const projects = [
  {
    name: "Glow Lab Clinic",
    category: "Clinic Website",
    desc: "A modern, conversion-focused clinic site with bookings, services and a polished brand experience.",
    url: "https://glow-lab-clinic.bhushansalvii19.workers.dev",
  },
  {
    name: "Billie Gym — AI Voice Agent",
    category: "AI Voice Assistant",
    desc: "An AI-powered voice agent built for a fitness brand — handles enquiries, bookings and member support.",
    url: "https://billie-gym-assistant.lovable.app/",
  },
];

function ServicesPage() {
  return (
    <>
      <section className="relative py-16">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-aurora-teal">Services</span>
          <h1 className="mt-4 font-display text-5xl font-bold sm:text-7xl">
            Web development, <span className="text-aurora">elevated.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            From a single landing page to full e-commerce stores — every project is designed, coded
            and shipped by us. Pick a service or talk to us about something custom.
          </p>
        </div>
      </section>

      {categories.map((cat) => (
        <section key={cat.category} className="relative py-12">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--gradient-aurora-soft)] text-white shadow-glow">
                <cat.icon className="h-5 w-5" />
              </div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">{cat.category}</h2>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {cat.services.map((s) => (
                <TiltCard key={s.name} className="rounded-3xl" intensity={6}>
                  <div className="flex h-full flex-col rounded-3xl glass-strong p-8 transition group-hover:glow-ring">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-2xl font-bold">{s.name}</h3>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full glass px-3 py-1 text-xs text-aurora-teal">
                        <Clock className="h-3 w-3" /> {s.time}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">{s.desc}</p>
                    <ul className="mt-6 space-y-2.5">
                      {s.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2 text-sm">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-aurora-teal" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 pt-6 border-t border-white/10">
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-aurora)] px-5 py-2.5 text-sm font-semibold text-white shadow-glow"
                      >
                        Get a Quote <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center">
            <span className="text-xs uppercase tracking-[0.3em] text-aurora-teal">Our Projects</span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
              View our <span className="text-aurora">live work.</span>
            </h2>
            <p className="mt-4 text-sm text-muted-foreground max-w-xl mx-auto">
              A glimpse at the products we've shipped — explore them live.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
            {projects.map((p) => (
              <TiltCard key={p.name} className="rounded-3xl" intensity={6}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl glass-strong p-8 transition hover:glow-ring"
                >
                  <div className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-aurora-magenta/20 blur-3xl transition-opacity opacity-60 group-hover:opacity-100" />
                  <span className="text-[10px] uppercase tracking-[0.25em] text-aurora-teal">{p.category}</span>
                  <h3 className="mt-3 font-display text-2xl font-bold">{p.name}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{p.desc}</p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-aurora-teal">
                    Visit live site <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </a>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
