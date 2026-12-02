import type { Route } from "./+types/sitemap[.]xml";
import { projects } from "@/data/projects";
import { getSiteOrigin } from "@/lib/site-origin.server";

export function loader({ request }: Route.LoaderArgs) {
  const origin = getSiteOrigin(request.url);

  const staticPaths = ["/", "/work", "/about", "/stack", "/process", "/contact", "/privacy"];
  const projectPaths = projects.map((p) => `/work/${p.slug}`);
  const allPaths = [...staticPaths, ...projectPaths];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths
  .map(
    (path) => `  <url>
    <loc>${origin}${path}</loc>
    <changefreq>${path === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${path === "/" ? "1.0" : "0.8"}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
