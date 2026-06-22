import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/beyond-reality-logo.jpg";



const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/websites", label: "Websites" },
  { to: "/voice-agents", label: "Voice Agents" },
  { to: "/ugc-ads", label: "UGC Ads" },
  { to: "/chatbots", label: "Chatbots" },
  { to: "/automation", label: "Automation" },
  { to: "/video-production", label: "Video" },
  { to: "/logo-design", label: "Logo" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <nav
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 py-3 transition-all",
            scrolled ? "glass-strong" : "glass"
          )}
        >
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src={logo}
              alt="Beyond Reality Agency logo"
              className="h-10 w-10 rounded-full object-cover ring-1 ring-white/15 shadow-glow"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-display text-base font-bold tracking-tight bg-[image:var(--gradient-aurora)] bg-clip-text text-transparent whitespace-nowrap">
                Beyond Reality
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-muted-foreground">Agency</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-0.5">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-full px-2.5 py-2 text-xs text-foreground/80 transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground bg-white/5" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center rounded-full bg-[image:var(--gradient-aurora)] px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105"
            >
              Get a Quote
            </Link>
            <button
              className="lg:hidden grid h-10 w-10 place-items-center rounded-xl glass"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="lg:hidden mt-2 rounded-2xl glass-strong p-4 animate-fade-in">
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-foreground/80 hover:bg-white/5"
                  activeProps={{ className: "text-foreground bg-white/5" }}
                  activeOptions={{ exact: l.to === "/" }}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[image:var(--gradient-aurora)] px-5 py-3 text-sm font-semibold text-white"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
