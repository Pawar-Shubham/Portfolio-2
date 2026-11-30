import type { Route } from "./+types/llms[.]txt";
import { projects } from "@/data/projects";
import { getSiteOrigin } from "@/lib/site-origin.server";

export function loader({ request }: Route.LoaderArgs) {
  const origin = getSiteOrigin(request.url);

  const content = `# Shubham Pawar — AI Engineer
> Personal portfolio of Shubham Pawar, an AI Engineer specialising in LLM applications, computer vision, document intelligence, and machine learning.

## About
AI Engineer with experience building and deploying production-oriented LLM applications, document-intelligence pipelines, RAG systems, computer-vision workflows, and AI-enabled business tools.

## Case Studies
${projects.map((p) => `- [${p.name}](${origin}/work/${p.slug}): ${p.headline}`).join("\n")}

## Contact
- Email: pawar.shubham.live@gmail.com
- LinkedIn: linkedin.com/in/pawar-shubham-live
- Portfolio: ${origin}
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
