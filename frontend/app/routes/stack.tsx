import type { Route } from "./+types/stack";
import { seo } from "@/lib/seo";
import { techStack } from "@/data/team";
import { PageHero } from "@/components/page-hero";
import { TechStackSection } from "@/components/about/tech-stack-section";
import { StackUsage } from "@/components/stack/stack-usage";

export function meta({ matches }: Route.MetaArgs) {
  const origin =
    (matches[0]?.loaderData as { origin?: string } | undefined)?.origin || "";
  const { meta: m, links } = seo({
    title: "Stack — Shubham Pawar",
    description:
      "The languages, models, frameworks and infrastructure Shubham Pawar uses to build and ship AI systems.",
    url: `${origin}/stack`,
  });
  return [...m, ...links.map((l) => ({ tagName: "link" as const, ...l }))];
}

export default function Stack() {
  return (
    <main>
      <PageHero
        icon="chip"
        code={
          <>
            <span className="k">GET</span> /stack{" "}
            <span className="c">// {Object.keys(techStack).length} layers, notebook to prod</span>
          </>
        }
        title="Stack"
        lede="The tools I reach for every day, and the case studies where each one actually shipped."
        jumps={[
          { id: "stack", label: "Tools & tech" },
          { id: "in-production", label: "Where it ships" },
        ]}
      />
      <TechStackSection />
      <StackUsage />
    </main>
  );
}
