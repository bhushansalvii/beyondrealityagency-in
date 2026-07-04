import { createFileRoute } from "@tanstack/react-router";
import { ServiceHero } from "@/components/service-hero";

export const Route = createFileRoute("/chatbots")({
  head: () => ({
    meta: [
      { title: "AI Chatbots — Beyond Reality" },
      { name: "description", content: "Always-on website, WhatsApp and customer support chatbots powered by AI." },
      { property: "og:title", content: "AI Chatbots — Beyond Reality" },
      { property: "og:description", content: "Always-on chat support for your business." },
      { property: "og:url", content: "https://beyondrealityagency-in.lovable.app/chatbots" },
    ],
    links: [{ rel: "canonical", href: "https://beyondrealityagency-in.lovable.app/chatbots" }],
  }),
  component: () => (
    <ServiceHero
      badge="AI Chatbots"
      title="AI Chatbots"
      tagline="Always-on chat support for your business."
      items={["Website chatbots", "WhatsApp bots", "Customer support bots"]}
      whatsappText={encodeURIComponent("Hi, I'm interested in AI Chatbots")}
    />
  ),
});
