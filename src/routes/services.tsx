import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, ShoppingCart, Layers, Wrench, Check, Clock } from "lucide-react";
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
        time: "14 days",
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
        time: "10 days",
      },
      {
        name: "Restaurant / Clinic / Salon",
        desc: "Industry-tailored websites with menus, services, booking and WhatsApp orders.",
        includes: ["Menu / service pages", "Booking enquiries", "Maps & hours", "WhatsApp integration"],
        time: "10 days",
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
        time: "14 days",
      },
      {
        name: "Payment Integration",
        desc: "Add Razorpay, Stripe, PayPal or any local gateway to your existing site.",
        includes: ["Gateway setup", "Webhook handling", "Test & live keys", "Receipts & emails"],
        time: "5 days",
      },
      {
        name: "Inventory Management",
        desc: "Stock tracking, low-stock alerts, and admin tools to keep your store organized.",
        includes: ["Admin dashboard", "Stock alerts", "Variant tracking", "Reports export"],
        time: "10 days",
      },
    ],
  },
  {
    icon: Layers,
    category: "Web Apps",
    services: [
      {
        name: "Custom Web Application",
        desc: "Tailor-made software for your business logic — built modern, fast, and scalable.",
        includes: ["Discovery & wireframes", "Custom backend & DB", "Auth & roles", "Deployment"],
        time: "30 days",
      },
      {
        name: "Admin Dashboard",
        desc: "Manage your business with a clean, real-time dashboard built for your data.",
        includes: ["Custom charts & KPIs", "User management", "Export tools", "Responsive layout"],
        time: "21 days",
      },
      {
        name: "Booking System",
        desc: "Online appointments, calendar sync, reminders and confirmations.",
        includes: ["Calendar & slots", "Email / SMS reminders", "Admin panel", "Payment option"],
        time: "21 days",
      },
      {
        name: "CRM Portal",
        desc: "Track leads, customers, deals and tasks — your own private CRM.",
        includes: ["Leads & pipeline", "Notes & tasks", "User roles", "Reports"],
        time: "30 days",
      },
    ],
  },
  {
    icon: Wrench,
    category: "Website Maintenance",
    services: [
      {
        name: "Speed Optimization",
        desc: "Make your site load in under 2 seconds. Better UX, better SEO, better conversions.",
        includes: ["Lighthouse audit", "Image & code optimization", "Caching & CDN", "Before/after report"],
        time: "5 days",
      },
      {
        name: "Bug Fixing",
        desc: "Squash bugs across any stack — fast turnaround, transparent reporting.",
        includes: ["Issue triage", "Root cause fix", "Regression testing", "Documentation"],
        time: "3 days",
      },
      {
        name: "Website Redesign",
        desc: "Modernize your existing site with a fresh, conversion-focused redesign.",
        includes: ["Design system", "New pages", "Content migration", "Launch support"],
        time: "21 days",
      },
      {
        name: "Hosting & Security",
        desc: "Hosting setup, SSL, backups, monitoring and ongoing security updates.",
        includes: ["Hosting setup", "SSL & domain", "Daily backups", "Security patches"],
        time: "3 days",
      },
    ],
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
            From a single landing page to full custom web apps — every project is designed, coded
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
    </>
  );
}
