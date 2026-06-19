// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Cloudflare deployment:
// nitro's `cloudflare-module` preset produces a ready-to-deploy Worker bundle
// under `.output/` at build time. wrangler.toml points at that output and
// `wrangler deploy` ships it. We intentionally do NOT add @cloudflare/vite-plugin
// here — it tries to own the Worker build itself and conflicts with nitro,
// breaking `vite dev` (it expects `main` to exist before the build runs).
export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this; preset 'cloudflare-module' targets Cloudflare Workers.
    server: { entry: "server", preset: "cloudflare-module" },
    nitro: true,
  },
});
