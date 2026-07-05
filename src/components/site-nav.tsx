import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/beyond-reality-logo.jpg";

const servicesSubLinks = [
  { to: "/websites", label: "Websites" },
  { to: "/voice-agents", label: "Voice Agents" },
  { to: "/ugc-ads", label: "UGC Ads" },
  { to: "/chatbots", label: "Chatbots" },
  { to: "/automation", label: "Automation" },
  { to: "/video-production", label: "Video" },
  { to: "/logo-design", label: "Logo" },
] as const;

const desktopLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  ...servicesSubLinks,
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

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
            "flex items-center justify-between rounded-3xl px-4 py-3 transition-all",
            scrolled ? "glass-strong" : "glass"
          )}
        >
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src={logo}
              alt="Beyond Reality Agency logo"
              className="h-10 w-10 rounded-full object-cover ring-1 ring-white/15"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-display text-base font-bold tracking-tight bg-[image:var(--gradient-aurora)] bg-clip-text text-transparent whitespace-nowrap">
                Beyond Reality
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-muted-foreground">Agency</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-0.5">
            {desktopLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-2xl px-2.5 py-2 text-xs text-foreground/80 transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground clay-inset" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center rounded-2xl bg-[image:var(--gradient-aurora)] px-5 py-2.5 text-sm font-semibold text-white shadow-glow-magenta transition-transform hover:scale-105 active:scale-95"
            >
              Get a Quote
            </Link>
            <button
              className="lg:hidden grid h-10 w-10 place-items-center rounded-2xl glass"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="lg:hidden mt-3 rounded-[28px] glass-strong p-3 animate-fade-in">
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="glass rounded-[24px] px-4 py-3 text-sm font-medium text-foreground/90 transition-transform active:scale-[0.98]"
                activeProps={{ className: "clay-inset text-foreground" }}
                activeOptions={{ exact: true }}
              >
                Home
              </Link>

              <Link
                to="/about"
                onClick={() => setOpen(false)}
                className="glass rounded-[24px] px-4 py-3 text-sm font-medium text-foreground/90 transition-transform active:scale-[0.98]"
                activeProps={{ className: "clay-inset text-foreground" }}
              >
                About
              </Link>

              <div className="rounded-[24px]">
                <button
                  type="button"
                  onClick={() => setServicesOpen((v) => !v)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-[24px] px-4 py-3 text-sm font-medium text-foreground/90 transition-transform active:scale-[0.98]",
                    servicesOpen ? "clay-inset text-foreground" : "glass"
                  )}
                  aria-expanded={servicesOpen}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-200",
                      servicesOpen && "rotate-180"
                    )}
                  />
                </button>
                {servicesOpen && (
                  <div className="mt-2 flex flex-col gap-2 pl-2 pb-1 animate-fade-in">
                    <Link
                      to="/services"
                      onClick={() => setOpen(false)}
                      className="glass rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-aurora-teal self-start"
                    >
                      All Services
                    </Link>
                    {servicesSubLinks.map((l) => (
                      <Link
                        key={l.to}
                        to={l.to}
                        onClick={() => setOpen(false)}
                        className="glass rounded-[24px] px-4 py-3 text-sm text-foreground/85 transition-transform active:scale-[0.98]"
                        activeProps={{ className: "clay-inset text-foreground" }}
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/pricing"
                onClick={() => setOpen(false)}
                className="glass rounded-[24px] px-4 py-3 text-sm font-medium text-foreground/90 transition-transform active:scale-[0.98]"
                activeProps={{ className: "clay-inset text-foreground" }}
              >
                Pricing
              </Link>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="glass rounded-[24px] px-4 py-3 text-sm font-medium text-foreground/90 transition-transform active:scale-[0.98]"
                activeProps={{ className: "clay-inset text-foreground" }}
              >
                Contact
              </Link>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-1 inline-flex items-center justify-center rounded-[24px] bg-[image:var(--gradient-aurora)] px-5 py-3 text-sm font-semibold text-white shadow-glow-magenta active:scale-95 transition-transform"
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
