import { createFileRoute } from "@tanstack/react-router";
import { ServiceHero } from "@/components/service-hero";

export const Route = createFileRoute("/ugc-ads")({
  head: () => ({
    meta: [
      { title: "AI UGC Ads — Beyond Reality" },
      { name: "description", content: "Scroll-stopping product, testimonial and social media ad creatives made with AI." },
      { property: "og:title", content: "AI UGC Ads — Beyond Reality" },
      { property: "og:description", content: "Scroll-stopping ad creatives, made with AI." },
      { property: "og:url", content: "https://beyondrealityagency-in.lovable.app/ugc-ads" },
    ],
    links: [{ rel: "canonical", href: "https://beyondrealityagency-in.lovable.app/ugc-ads" }],
  }),
  component: () => (
    <ServiceHero
      badge="AI UGC Ads"
      title="AI UGC Ads"
      tagline="Scroll-stopping ad creatives, made with AI."
      items={["Product ads", "Testimonial ads", "Social media creatives"]}
      whatsappText={encodeURIComponent("Hi, I'm interested in AI UGC Ads")}
    />
  ),
});
