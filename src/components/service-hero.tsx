import { Check, Sparkles } from "lucide-react";

type Props = {
  badge: string;
  title: string;
  tagline: string;
  items: string[];
  whatsappText: string;
};

export function ServiceHero({ badge, title, tagline, items, whatsappText }: Props) {
  const waUrl = `https://wa.me/91XXXXXXXXXX?text=${whatsappText}`;
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-3xl px-4">
        <div className="relative">
          <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-br from-fuchsia-600 via-violet-600 to-cyan-500 opacity-60 blur-2xl animate-pulse-glow" />
          <div className="relative overflow-hidden rounded-[2.5rem] p-1 bg-gradient-to-br from-fuchsia-600 via-violet-600 to-cyan-500">
            <div className="rounded-[calc(2.5rem-4px)] bg-gradient-to-br from-[#1a0b2e] via-[#1e2a5e] to-[#0a3d4d] p-10 sm:p-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-300">
                <Sparkles className="h-3 w-3" /> {badge}
              </div>
              <h1 className="mt-6 font-display text-4xl font-bold text-white sm:text-6xl">
                {title}
              </h1>
              <p className="mt-4 text-lg text-gray-300">{tagline}</p>
              <ul className="mt-10 space-y-3">
                {items.map((i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-100">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/10 text-emerald-300">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-400 px-6 py-4 text-base font-semibold text-white shadow-glow-magenta transition hover:scale-[1.02]"
              >
                Request a Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
