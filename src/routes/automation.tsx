import { createFileRoute } from "@tanstack/react-router";
import { ServiceHero } from "@/components/service-hero";

export const Route = createFileRoute("/automation")({
  head: () => ({
    meta: [
      { title: "AI Automation — Beyond Reality" },
      { name: "description", content: "Save hours every week with CRM, email, lead follow-up and appointment automation." },
      { property: "og:title", content: "AI Automation — Beyond Reality" },
      { property: "og:description", content: "Save hours every week with automated workflows." },
      { property: "og:url", content: "https://beyondrealityagency-in.lovable.app/automation" },
    ],
    links: [{ rel: "canonical", href: "https://beyondrealityagency-in.lovable.app/automation" }],
  }),
  component: () => (
    <ServiceHero
      badge="AI Automation"
      title="AI Automation"
      tagline="Save hours every week with automated workflows."
      items={[
        "CRM automation",
        "Email automation",
        "Lead follow-up automation",
        "Appointment reminders",
      ]}
      whatsappText={encodeURIComponent("Hi, I'm interested in AI Automation")}
    />
  ),
});
