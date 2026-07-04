import { createFileRoute } from "@tanstack/react-router";
import { ServiceHero } from "@/components/service-hero";

export const Route = createFileRoute("/logo-design")({
  head: () => ({
    meta: [
      { title: "Logo Design — Beyond Reality" },
      { name: "description", content: "Custom logo concepts, brand palette, mini brand guide and multiple file formats." },
      { property: "og:title", content: "Logo Design — Beyond Reality" },
      { property: "og:description", content: "A brand identity that stands out." },
      { property: "og:url", content: "https://beyondrealityagency-in.lovable.app/logo-design" },
    ],
    links: [{ rel: "canonical", href: "https://beyondrealityagency-in.lovable.app/logo-design" }],
  }),
  component: () => (
    <ServiceHero
      badge="Logo Design"
      title="Logo Design"
      tagline="A brand identity that stands out."
      items={[
        "Custom logo concepts",
        "Brand color palette",
        "Mini brand guide",
        "Multiple file formats",
      ]}
      whatsappText={encodeURIComponent("Hi, I'm interested in Logo Design")}
    />
  ),
});
