import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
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

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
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
      { title: "Beyond Reality — AI-Powered Web Development Agency" },
      { name: "description", content: "Beyond Reality builds futuristic, conversion-focused websites and web apps for businesses across India and the world." },
      { name: "author", content: "Beyond Reality" },
      { property: "og:title", content: "Beyond Reality — AI-Powered Web Development Agency" },
      { property: "og:description", content: "Beyond Reality builds futuristic, conversion-focused websites and web apps for businesses across India and the world." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Beyond Reality — AI-Powered Web Development Agency" },
      { name: "twitter:description", content: "Beyond Reality builds futuristic, conversion-focused websites and web apps for businesses across India and the world." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0c5e4534-ba1a-4aef-8367-4bdc9669f155/id-preview-2bb9c8e8--46d24de2-af67-4eb6-b2e6-c86f175a835a.lovable.app-1781362599004.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0c5e4534-ba1a-4aef-8367-4bdc9669f155/id-preview-2bb9c8e8--46d24de2-af67-4eb6-b2e6-c86f175a835a.lovable.app-1781362599004.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" },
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
