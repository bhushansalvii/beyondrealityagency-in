import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://beyondrealityagency-in.lovable.app";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", priority: "1.0" },
          { path: "/about", priority: "0.8" },
          { path: "/services", priority: "0.9" },
          { path: "/websites", priority: "0.8" },
          { path: "/voice-agents", priority: "0.8" },
          { path: "/ugc-ads", priority: "0.8" },
          { path: "/chatbots", priority: "0.8" },
          { path: "/automation", priority: "0.8" },
          { path: "/video-production", priority: "0.8" },
          { path: "/logo-design", priority: "0.8" },
          { path: "/pricing", priority: "0.9" },
          { path: "/contact", priority: "0.8" },
        ];
        const urls = entries.map(
          (e) => `  <url><loc>${BASE_URL}${e.path}</loc><changefreq>weekly</changefreq><priority>${e.priority}</priority></url>`
        ).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
