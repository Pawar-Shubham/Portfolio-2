import { data } from "react-router";
import type { Route } from "./+types/work.$slug";
import { getProject, getNextProject } from "@/data/projects";
import { seo, jsonLdScript } from "@/lib/seo";
import { CaseStudyContent } from "@/components/work/case-study-content";

export function loader({ params }: Route.LoaderArgs) {
  const project = getProject(params.slug);
  if (!project) {
    throw data(null, { status: 404 });
  }
  const nextProject = getNextProject(params.slug);
  return { project, nextProject };
}

export function meta({ loaderData, matches }: Route.MetaArgs) {
  if (!loaderData) return [{ title: "Not Found" }];
  const { project } = loaderData;
  const origin =
    (matches[0]?.loaderData as { origin?: string } | undefined)?.origin || "";
  // Social cards need an absolute image URL; local images live under /projects.
  const image = project.image.startsWith("/") ? `${origin}${project.image}` : project.image;
  const { meta: m, links } = seo({
    title: `${project.name} — Shubham Pawar`,
    description: project.headline,
    url: `${origin}/work/${project.slug}`,
    image,
    type: "article",
  });
  return [
    ...m,
    ...links.map((l) => ({ tagName: "link" as const, ...l })),
    {
      "script:ld+json": jsonLdScript({
        "@type": "CreativeWork",
        name: project.name,
        description: project.headline,
        image,
        ...(project.year ? { dateCreated: String(project.year) } : {}),
        ...(project.url ? { url: project.url } : {}),
        author: { "@type": "Person", name: "Shubham Pawar" },
      }),
    },
  ];
}

export default function WorkSlug({ loaderData }: Route.ComponentProps) {
  const { project, nextProject } = loaderData;
  return (
    <main>
      <CaseStudyContent project={project} nextProject={nextProject} />
    </main>
  );
}
