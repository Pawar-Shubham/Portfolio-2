import type { Route } from "./+types/privacy";
import { seo } from "@/lib/seo";
import { PrivacyContent } from "@/components/privacy/privacy-content";

export function meta({ matches }: Route.MetaArgs) {
  const origin =
    (matches[0]?.loaderData as { origin?: string } | undefined)?.origin || "";
  const { meta: m, links } = seo({
    title: "Privacy Policy — Shubham Pawar",
    description:
      "Privacy policy for the personal portfolio website of Shubham Pawar. Version 2026-10.",
    url: `${origin}/privacy`,
  });
  return [...m, ...links.map((l) => ({ tagName: "link" as const, ...l }))];
}

export default function Privacy() {
  return (
    <main>
      <PrivacyContent />
    </main>
  );
}
