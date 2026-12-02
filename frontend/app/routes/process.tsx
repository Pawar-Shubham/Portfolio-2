import type { Route } from "./+types/process";
import { seo } from "@/lib/seo";
import { processSteps } from "@/data/options";
import { PageHero } from "@/components/page-hero";
import { ProcessSection } from "@/components/about/process-section";
import { ZonesSection } from "@/components/home/zones-section";

export function meta({ matches }: Route.MetaArgs) {
  const origin =
    (matches[0]?.loaderData as { origin?: string } | undefined)?.origin || "";
  const { meta: m, links } = seo({
    title: "Process — Shubham Pawar",
    description:
      "How Shubham Pawar takes an AI project from discovery to a deployed, monitored system, working remotely across time zones.",
    url: `${origin}/process`,
  });
  return [...m, ...links.map((l) => ({ tagName: "link" as const, ...l }))];
}

export default function Process() {
  return (
    <main>
      <PageHero
        icon="neuron"
        code={
          <>
            <span className="k">GET</span> /process{" "}
            <span className="c">// {processSteps.length} steps, one feedback loop</span>
          </>
        }
        title="Process"
        lede="How a problem becomes a production system, and how we stay in sync while it does."
        jumps={[
          { id: "process", label: "How I work" },
          { id: "zones", label: "Time zones" },
        ]}
      />
      <ProcessSection />
      <ZonesSection />
    </main>
  );
}
