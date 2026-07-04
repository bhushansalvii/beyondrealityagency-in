import { createFileRoute } from "@tanstack/react-router";
import { ServiceHero } from "@/components/service-hero";

export const Route = createFileRoute("/voice-agents")({
  head: () => ({
    meta: [
      { title: "AI Voice Agents — Beyond Reality" },
      { name: "description", content: "AI receptionists that answer calls, qualify leads and book appointments 24/7." },
      { property: "og:title", content: "AI Voice Agents — Beyond Reality" },
      { property: "og:description", content: "AI that answers calls and books clients for you." },
      { property: "og:url", content: "https://beyondrealityagency-in.lovable.app/voice-agents" },
    ],
    links: [{ rel: "canonical", href: "https://beyondrealityagency-in.lovable.app/voice-agents" }],
  }),
  component: () => (
    <ServiceHero
      badge="AI Voice Agents"
      title="AI Voice Agents"
      tagline="AI that answers calls and books clients for you."
      items={["AI receptionists", "Appointment booking", "Lead qualification"]}
      whatsappText={encodeURIComponent("Hi, I'm interested in AI Voice Agents")}
    />
  ),
});
