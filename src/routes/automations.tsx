import { createFileRoute } from '@tanstack/react-router'
import ServiceCard from '../components/ServiceCard'

export const Route = createFileRoute('/automations')({ component: Page })

function Page() {
  return (
    <section className="bg-[#0a0a0f] min-h-screen py-20 px-6">
      <div className="max-w-md mx-auto">
        <ServiceCard
          badge="AI AUTOMATION"
          title="AI Automation"
          tagline="Save hours every week with automated workflows."
          items={["CRM automation", "Email automation", "Lead follow-up automation", "Appointment reminders"]}
          whatsappText="Hi%2C%20I%27m%20interested%20in%20AI%20Automation"
        />
      </div>
    </section>
  )
}