import type { Route } from "./+types/robots[.]txt";
import { getSiteOrigin } from "@/lib/site-origin.server";

export function loader({ request }: Route.LoaderArgs) {
  const origin = getSiteOrigin(request.url);
  const isPublished =
    !origin.includes("localhost") && !origin.includes("127.0.0.1");

  const content = isPublished
    ? `User-agent: *
Allow: /

User-agent: GPTBot
Disallow: /

User-agent: ChatGPT-User
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: anthropic-ai
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: ClaudeBot
Disallow: /

Sitemap: ${origin}/sitemap.xml
`
    : `User-agent: *
Disallow: /
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
