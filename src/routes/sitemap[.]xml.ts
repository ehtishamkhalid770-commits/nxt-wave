import { createFileRoute } from "@tanstack/react-router";
import { articles } from "@/content/insights";
import { services } from "@/content/services";

function originOf(request: Request) {
  const url = new URL(request.url);
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host;
  const local = host.startsWith("localhost") || host.startsWith("127.");
  return `${local ? url.protocol.replace(":", "") : "https"}://${host}`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = originOf(request);
        const paths = [
          "/",
          "/about",
          "/services",
          ...services.map((s) => `/services/${s.slug}`),
          "/industries",
          "/insights",
          ...articles.map((a) => `/insights/${a.slug}`),
          "/contact",
          "/privacy",
          "/terms",
        ];
        const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
          .map((p) => `  <url><loc>${origin}${p}</loc></url>`)
          .join("\n")}\n</urlset>\n`;
        return new Response(body, {
          headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" },
        });
      },
    },
  },
});
