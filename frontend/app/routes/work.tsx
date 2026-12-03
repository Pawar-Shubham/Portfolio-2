import type { Route } from "./+types/work";
import { seo } from "@/lib/seo";
import { projects } from "@/data/projects";
import { PageHero } from "@/components/page-hero";
import { WorkGroups, workGroups } from "@/components/work/work-groups";
import { LabSection } from "@/components/home/lab-section";
import { MoreWork } from "@/components/work/more-work";
import { ExperienceSection } from "@/components/about/experience-section";

export function meta({ matches }: Route.MetaArgs) {
  const origin =
    (matches[0]?.loaderData as { origin?: string } | undefined)?.origin || "";
  const { meta: m, links } = seo({
    title: "Work — Shubham Pawar",
    description:
      "Case studies from Persist Ventures and Vital Ventures in document AI, LLM applications, computer vision and machine learning, plus platform work, lab projects and career history.",
    url: `${origin}/work`,
  });
  return [...m, ...links.map((l) => ({ tagName: "link" as const, ...l }))];
}

export default function Work() {
  return (
    <main>
      <PageHero
        icon="layers"
        code={
          <>
            <span className="k">GET</span> /work <span className="c">// {projects.length} case studies</span>
          </>
        }
        title="Work"
        lede="Systems I've taken from prototype to production, grouped by the field they live in."
        jumps={[
          ...workGroups.map((g) => ({ id: g.id, label: g.name })),
          { id: "more", label: "More" },
          { id: "lab", label: "Lab" },
          { id: "experience", label: "Career" },
        ]}
      />
      <WorkGroups />
      <MoreWork />
      <LabSection />
      <ExperienceSection />
    </main>
  );
}
