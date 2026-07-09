import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Twitter, Mail, MessageCircle } from "lucide-react";
import logo from "@/assets/beyond-reality-logo.jpg.asset.json";

export function SiteFooter() {
  return (
    <footer className="relative mt-32 border-t border-white/10">
      <div className="absolute inset-x-0 -top-px h-px bg-[image:var(--gradient-aurora)] opacity-60" />
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logo.url}
                alt="Beyond Reality Agency logo"
                className="h-12 w-12 rounded-full object-cover ring-1 ring-white/15"
              />
              <div className="font-display text-xl font-bold bg-[image:var(--gradient-aurora)] bg-clip-text text-transparent">
                Beyond Reality
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              An AI-powered web development agency building cutting-edge digital experiences for local
              businesses across India and clients across the globe.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href="https://www.instagram.com/officialbeyondreality?igsh=eWk0cWljbGV5NTht" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full glass hover:bg-white/10 transition">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full glass hover:bg-white/10 transition">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="grid h-10 w-10 place-items-center rounded-full glass hover:bg-white/10 transition">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/" className="hover:text-aurora-teal transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-aurora-teal transition">About</Link></li>
              <li><Link to="/services" className="hover:text-aurora-teal transition">Services</Link></li>
              <li><Link to="/pricing" className="hover:text-aurora-teal transition">Pricing</Link></li>
              <li><Link to="/contact" className="hover:text-aurora-teal transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="mailto:beyondreality.agency@gmail.com" className="flex items-center gap-2 hover:text-aurora-teal transition">
                  <Mail className="h-4 w-4" /> beyondreality.agency@gmail.com
                </a>
              </li>
              <li>
                <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30 px-3 py-1.5 hover:bg-[#25D366]/25 transition">
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 Beyond Reality. All Rights Reserved.</p>
          <p className="opacity-70">Crafted beyond the ordinary.</p>
        </div>
      </div>
    </footer>
  );
}
