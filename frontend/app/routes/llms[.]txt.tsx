import type { Route } from "./+types/llms[.]txt";
import { projects, moreWork } from "@/data/projects";
import { profile, experience } from "@/data/team";
import { getSiteOrigin } from "@/lib/site-origin.server";

export function loader({ request }: Route.LoaderArgs) {
  const origin = getSiteOrigin(request.url);

  const content = `# Shubham Pawar — AI Engineer
> Personal portfolio of Shubham Pawar, an AI/ML engineer specialising in LLM applications, RAG and MCP systems, computer vision and document AI.

## About
${profile.bio}

## Experience
${experience.map((e) => `- ${e.role}, ${e.company} (${e.period}): ${e.description}`).join("\n")}

## Case Studies
${projects.map((p) => `- [${p.name}](${origin}/work/${p.slug}) (${p.company}, ${p.role}): ${p.description}${p.url ? ` Live: ${p.url}` : ""}`).join("\n")}

## More work
${moreWork.map((w) => `- ${w.name} (${w.company}, ${w.role}): ${w.built}`).join("\n")}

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
