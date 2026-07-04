import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, MessageCircle, Instagram, Linkedin, Twitter, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Beyond Reality" },
      { name: "description", content: "Tell us about your project. We'll get back within 24 hours via WhatsApp or email." },
      { property: "og:title", content: "Contact — Beyond Reality" },
      { property: "og:description", content: "Let's build something beyond reality." },
      { property: "og:url", content: "https://beyondrealityagency-in.lovable.app/contact" },
    ],
    links: [{ rel: "canonical", href: "https://beyondrealityagency-in.lovable.app/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  whatsapp: z.string().trim().min(6, "WhatsApp number is required").max(20),
  country: z.string().trim().min(2, "Country is required").max(60),
  projectType: z.string().min(1, "Please select a project type"),
  budget: z.string().min(1, "Please select a budget"),
  description: z.string().trim().min(10, "Please describe your project").max(1000),
});

const projectTypes = ["Business Website", "Landing Page", "E-Commerce Store", "Web App / Dashboard", "Website Redesign", "Other"];
const budgets = ["Under ₹15,000", "₹15,000 – ₹50,000", "₹50,000 – ₹1,50,000", "₹1,50,000+", "Not sure yet"];

function ContactPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 700);
  };

  return (
    <>
      <section className="relative py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-aurora-teal">Contact</span>
          <h1 className="mt-4 font-display text-5xl font-bold sm:text-7xl">
            Let's build something <br /><span className="text-aurora">beyond reality.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">Tell us about your project. We respond within 24 hours.</p>
        </div>
      </section>

      <section className="relative py-12">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative rounded-3xl glass-strong p-8 sm:p-10">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-aurora-teal/20 text-aurora-teal">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="mt-6 font-display text-3xl font-bold">Message received</h2>
                <p className="mt-3 max-w-md text-muted-foreground">
                  We'll get back to you within 24 hours via WhatsApp or email.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" name="name" error={errors.name} />
                  <Field label="Email" name="email" type="email" error={errors.email} />
                  <Field label="WhatsApp number" name="whatsapp" type="tel" error={errors.whatsapp} />
                  <Field label="Country" name="country" error={errors.country} />
                  <SelectField label="Project type" name="projectType" options={projectTypes} error={errors.projectType} />
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-muted-foreground">Project description</label>
                  <textarea
                    name="description"
                    rows={5}
                    maxLength={1000}
                    placeholder="Tell us about your business and what you'd like to build..."
                    className="w-full rounded-2xl glass px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-aurora-blue"
                  />
                  {errors.description && <p className="mt-1.5 text-xs text-destructive">{errors.description}</p>}
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[image:var(--gradient-aurora)] px-6 py-4 font-semibold text-white shadow-glow-magenta transition hover:scale-[1.01] disabled:opacity-60"
                >
                  {loading ? "Sending..." : <>Send message <Send className="h-4 w-4" /></>}
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-4">
            <div className="rounded-3xl glass p-6">
              <h3 className="font-display text-lg font-bold">Direct contact</h3>
              <div className="mt-4 space-y-3 text-sm">
                <a href="mailto:beyondreality.agency@gmail.com" className="flex items-start gap-3 group">
                  <Mail className="mt-0.5 h-4 w-4 text-aurora-teal" />
                  <span className="group-hover:text-aurora-teal transition">beyondreality.agency@gmail.com</span>
                </a>
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
                  <MessageCircle className="mt-0.5 h-4 w-4 text-[#25D366]" />
                  <span className="group-hover:text-[#25D366] transition">+91 8805878197</span>
                </a>
              </div>
            </div>

            <div className="rounded-3xl glass p-6">
              <h3 className="font-display text-lg font-bold">Follow us</h3>
              <div className="mt-4 flex gap-3">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full glass-strong hover:bg-white/10 transition"><Instagram className="h-4 w-4" /></a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full glass-strong hover:bg-white/10 transition"><Linkedin className="h-4 w-4" /></a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="grid h-11 w-11 place-items-center rounded-full glass-strong hover:bg-white/10 transition"><Twitter className="h-4 w-4" /></a>
              </div>
            </div>

            <div className="rounded-3xl bg-[image:var(--gradient-aurora-soft)] p-6">
              <h3 className="font-display text-lg font-bold text-white">Response time</h3>
              <p className="mt-2 text-sm text-white/90">We reply within 24 hours, usually much faster.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", error }: { label: string; name: string; type?: string; error?: string }) {
  return (
    <div>
      <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        className="w-full rounded-2xl glass px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-aurora-blue"
      />
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function SelectField({ label, name, options, error }: { label: string; name: string; options: string[]; error?: string }) {
  return (
    <div>
      <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</label>
      <select
        name={name}
        defaultValue=""
        className="w-full rounded-2xl glass px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-aurora-blue"
      >
        <option value="" disabled className="bg-background">Select…</option>
        {options.map((o) => <option key={o} value={o} className="bg-background">{o}</option>)}
      </select>
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}
