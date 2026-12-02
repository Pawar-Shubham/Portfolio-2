import type { Route } from "./+types/about";
import { seo, jsonLdScript } from "@/lib/seo";
import { StorySection } from "@/components/about/story-section";
import { SkillsSection } from "@/components/home/skills-section";
import { EducationSection } from "@/components/about/education-section";
import { SelectedClients } from "@/components/home/selected-clients";

export function meta({ matches }: Route.MetaArgs) {
  const origin =
    (matches[0]?.loaderData as { origin?: string } | undefined)?.origin || "";
  const { meta: m, links } = seo({
    title: "About — Shubham Pawar",
    description:
      "AI Engineer with experience in LLM applications, computer vision, document intelligence, and RAG systems. Published researcher and competition winner.",
    url: `${origin}/about`,
  });
  return [
    ...m,
    ...links.map((l) => ({ tagName: "link" as const, ...l })),
    {
      "script:ld+json": jsonLdScript({
        "@type": "Person",
        name: "Shubham Pawar",
        jobTitle: "AI Engineer",
        url: `${origin}/about`,
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "LDRP Institute of Technology and Research",
          },
        ],
      }),
    },
  ];
}

export default function About() {
  return (
    <main>
      <StorySection />
      <SkillsSection showLink={false} />
      <EducationSection />
      <SelectedClients />
    </main>
  );
}
