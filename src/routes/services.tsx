import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Globe,
  Phone,
  Megaphone,
  MessageSquare,
  Workflow,
  Video,
  PenTool,
} from "lucide-react";
import { TiltCard } from "@/components/tilt-card";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Beyond Reality" },
      { name: "description", content: "Websites, AI voice agents, UGC ads, chatbots, automation, video production and logo design — all under one roof." },
      { property: "og:title", content: "Services — Beyond Reality" },
      { property: "og:description", content: "Everything we build for modern businesses." },
      { property: "og:url", content: "https://beyondrealityagency-in.lovable.app/services" },
    ],
    links: [{ rel: "canonical", href: "https://beyondrealityagency-in.lovable.app/services" }],
  }),
  component: ServicesPage,
});

const services = [
  {
    icon: Globe,
    title: "Websites",
    to: "/websites",
    desc: "Fast, modern business sites, landing pages and booking systems designed to convert.",
  },
  {
    icon: Phone,
    title: "AI Voice Agents",
    to: "/voice-agents",
    desc: "AI receptionists that answer calls, qualify leads and book appointments 24/7.",
  },
  {
    icon: Megaphone,
    title: "AI UGC Ads",
    to: "/ugc-ads",
    desc: "Scroll-stopping product, testimonial and social ad creatives produced with AI.",
  },
  {
    icon: MessageSquare,
    title: "AI Chatbots",
    to: "/chatbots",
    desc: "Always-on website, WhatsApp and support bots that handle customer questions instantly.",
  },
  {
    icon: Workflow,
    title: "AI Automation",
    to: "/automation",
    desc: "CRM, email, follow-up and reminder workflows that save your team hours every week.",
  },
  {
    icon: Video,
    title: "AI Video Production",
    to: "/video-production",
    desc: "Faceless YouTube videos, explainers, product demos, reels and shorts — produced with AI.",
  },
  {
    icon: PenTool,
    title: "Logo Design",
    to: "/logo-design",
    desc: "Custom logo concepts, brand palette and a mini brand guide so your identity stands out.",
  },
] as const;

function ServicesPage() {
  return (
    <>
      <section className="relative py-16">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-aurora-teal">Services</span>
          <h1 className="mt-4 font-display text-5xl font-bold sm:text-7xl">
            Everything you need, <span className="text-aurora">beyond reality.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Seven specialised services, one studio. Explore what we build for modern businesses.
          </p>
        </div>
      </section>

      <section className="relative py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <TiltCard key={s.title} className="rounded-3xl" intensity={6}>
                <div className="flex h-full flex-col rounded-3xl glass-strong p-8">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--gradient-aurora-soft)] text-white shadow-glow">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{s.desc}</p>
                  <Link
                    to={s.to}
                    className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-aurora-teal"
                  >
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
