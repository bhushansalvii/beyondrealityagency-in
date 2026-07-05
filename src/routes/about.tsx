import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MessageCircle } from "lucide-react";

interface Founder {
  name: string;
  role: string;
  bio: string;
  instagram?: string;
  whatsapp?: string;
  initials: string;
}

const founders: Founder[] = [
  {
    name: "Bhushan",
    role: "Founder & CEO",
    bio: "Bhushan founded Beyond Reality Agency to help businesses harness AI-powered digital solutions — from websites and voice agents to automation and content. He leads the agency's vision, client strategy, and technical delivery, drawing on hands-on experience building and shipping AI-driven products for businesses across India and internationally. We Are bringing a strong technical foundation to every project the agency delivers.",
    instagram: "https://instagram.com/bhushxns",
    whatsapp: "https://wa.me/918805878197",
    initials: "BS",
  },
  {
    name: "Atharv",
    role: "Co-founder & Marketing Manager",
    instagram: "https://instagram.com/atharv_sable_4535",
    whatsapp: "https://wa.me/918983733822",
    bio: "Atharv co-founded Beyond Reality Agency and shapes its brand and client relationships. With a marketing background rooted in the hospitality industry, he brings a sharp eye for positioning, outreach, and growth strategy to every campaign the agency runs.",
    initials: "AS",
  },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Beyond Reality" },
      { name: "description", content: "Meet the team behind Beyond Reality Agency. We blend design, AI, and engineering to help businesses grow online." },
      { property: "og:title", content: "About — Beyond Reality" },
      { property: "og:description", content: "Meet the team behind Beyond Reality Agency." },
      { property: "og:url", content: "https://beyondrealityagency-in.lovable.app/about" },
    ],
    links: [{ rel: "canonical", href: "https://beyondrealityagency-in.lovable.app/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="relative py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-aurora-teal">About</span>
          <h1 className="mt-4 font-display text-5xl font-bold sm:text-7xl">
            Meet the <span className="text-aurora">team.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Beyond Reality Agency is a creative tech studio blending design, AI, and engineering to deliver
            digital experiences that help businesses grow online.
          </p>
        </div>
      </section>

      <section className="relative pb-24">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid gap-6 md:grid-cols-2">
            {founders.map((founder) => (
              <div
                key={founder.name}
                className="group flex flex-col items-center rounded-[2rem] glass p-8 text-center transition duration-300 hover:glass-strong hover:-translate-y-1 sm:p-10"
              >
                <div className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-full bg-[image:var(--gradient-aurora-soft)] text-white shadow-glow">
                  <span className="font-display text-2xl font-bold">{founder.initials}</span>
                </div>
                <h2 className="mt-6 font-display text-2xl font-bold">{founder.name}</h2>
                <p className="mt-1 text-sm font-semibold text-aurora-teal">{founder.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{founder.bio}</p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {founder.instagram && (
                    <a
                      href={founder.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[image:var(--gradient-aurora-soft)] px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-105"
                      aria-label={`${founder.name} on Instagram`}
                    >
                      <Instagram className="h-4 w-4" />
                      <span className="hidden sm:inline">Instagram</span>
                    </a>
                  )}
                  {founder.whatsapp && (
                    <a
                      href={founder.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-105"
                      aria-label={`Message ${founder.name} on WhatsApp`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span className="hidden sm:inline">WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
