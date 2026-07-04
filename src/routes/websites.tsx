import { createFileRoute } from "@tanstack/react-router";
import { ServiceHero } from "@/components/service-hero";

export const Route = createFileRoute("/websites")({
  head: () => ({
    meta: [
      { title: "Websites — Beyond Reality" },
      { name: "description", content: "Fast, modern websites built to convert — business sites, landing pages and booking systems." },
      { property: "og:title", content: "Websites — Beyond Reality" },
      { property: "og:description", content: "Fast, modern websites built to convert." },
      { property: "og:url", content: "https://beyondrealityagency-in.lovable.app/websites" },
    ],
    links: [{ rel: "canonical", href: "https://beyondrealityagency-in.lovable.app/websites" }],
  }),
  component: () => (
    <ServiceHero
      badge="Websites"
      title="Websites"
      tagline="Fast, modern websites built to convert."
      items={["Business websites", "Landing pages", "Booking systems"]}
      whatsappText={encodeURIComponent("Hi, I'm interested in Websites")}
    />
  ),
});
