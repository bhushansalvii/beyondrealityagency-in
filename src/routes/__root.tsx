import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  type ErrorComponentProps,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { AuroraBackground } from "@/components/aurora-background";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { BackToTop } from "@/components/back-to-top";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-aurora">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Lost beyond reality</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for has drifted into another dimension.
        </p>
        <a href="/" className="mt-6 inline-flex items-center rounded-full bg-[image:var(--gradient-aurora)] px-5 py-2.5 text-sm font-semibold text-white">
          Go home
        </a>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong on our end.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-full bg-[image:var(--gradient-aurora)] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Try again
          </button>
          <a href="/" className="rounded-full glass px-5 py-2.5 text-sm font-semibold">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Beyond Reality — AI-Powered Digital Agency" },
      { name: "description", content: "Beyond Reality builds futuristic websites, AI voice agents, chatbots, automation and ad creatives for businesses across India and worldwide." },
      { name: "author", content: "Beyond Reality" },
      { name: "robots", content: "index, follow" },
      { property: "og:site_name", content: "Beyond Reality" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@beyondreality" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Beyond Reality",
          url: "https://beyondrealityagency-in.lovable.app",
          description: "AI-powered digital agency building websites, AI voice agents, chatbots, automation and ad creatives.",
          sameAs: ["https://instagram.com", "https://linkedin.com"],
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+91-8805878197",
            contactType: "customer service",
            email: "beyondreality.agency@gmail.com",
            areaServed: "Worldwide",
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <AuroraBackground />
      <SiteNav />
      <main className="pt-24">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <BackToTop />
    </QueryClientProvider>
  );
}
