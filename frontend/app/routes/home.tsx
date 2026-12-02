import type { Route } from "./+types/home";
import { seo, jsonLdScript } from "@/lib/seo";
import { Hero } from "@/components/home/hero";
import { PortfolioGrid } from "@/components/home/portfolio-grid";
import { LabSection } from "@/components/home/lab-section";
import { SkillsSection } from "@/components/home/skills-section";
import { ZonesSection } from "@/components/home/zones-section";

export function meta({ matches }: Route.MetaArgs) {
  const origin =
    (matches[0]?.loaderData as { origin?: string } | undefined)?.origin || "";
  const { meta: m, links } = seo({
    title: "Shubham Pawar — AI Engineer",
    description:
      "AI Engineer building production-ready LLM applications, computer vision systems, document intelligence pipelines, and RAG workflows.",
    url: origin,
  });
  return [
    ...m,
    ...links.map((l) => ({ tagName: "link" as const, ...l })),
    {
      "script:ld+json": jsonLdScript({
        "@type": "Person",
        name: "Shubham Pawar",
        jobTitle: "AI Engineer",
        url: origin,
      }),
    },
  ];
}

export default function Home() {
  return (
    <main>
      <Hero />
      <PortfolioGrid />
      <LabSection />
      <SkillsSection />
      <ZonesSection />
    </main>
  );
}
