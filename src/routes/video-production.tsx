import { createFileRoute } from "@tanstack/react-router";
import { ServiceHero } from "@/components/service-hero";

export const Route = createFileRoute("/video-production")({
  head: () => ({
    meta: [
      { title: "AI Video Production — Beyond Reality" },
      { name: "description", content: "Faceless YouTube videos, explainers, product demos, reels and shorts produced with AI." },
      { property: "og:title", content: "AI Video Production — Beyond Reality" },
      { property: "og:description", content: "High-quality video content, produced with AI." },
      { property: "og:url", content: "https://beyondrealityagency-in.lovable.app/video-production" },
    ],
    links: [{ rel: "canonical", href: "https://beyondrealityagency-in.lovable.app/video-production" }],
  }),
  component: () => (
    <ServiceHero
      badge="AI Video Production"
      title="AI Video Production"
      tagline="High-quality video content, produced with AI."
      items={[
        "Faceless YouTube videos",
        "Explainer videos",
        "Product demos",
        "Reels and Shorts",
      ]}
      whatsappText={encodeURIComponent("Hi, I'm interested in AI Video Production")}
    />
  ),
});
