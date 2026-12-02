import { data } from "react-router";
import type { Route } from "./+types/contact";
import { seo, jsonLdScript } from "@/lib/seo";
import { submitInquiry } from "@/lib/api.server";
import { ContactIntro } from "@/components/contact/contact-intro";
import { InquiryForm } from "@/components/contact/inquiry-form";

export function meta({ matches }: Route.MetaArgs) {
  const origin =
    (matches[0]?.loaderData as { origin?: string } | undefined)?.origin || "";
  const { meta: m, links } = seo({
    title: "Contact — Shubham Pawar",
    description:
      "Have an AI project in mind? Get in touch to discuss LLM applications, computer vision, document intelligence, or machine learning solutions.",
    url: `${origin}/contact`,
  });
  return [
    ...m,
    ...links.map((l) => ({ tagName: "link" as const, ...l })),
    {
      "script:ld+json": jsonLdScript({
        "@type": "ContactPage",
        name: "Contact Shubham Pawar",
        url: `${origin}/contact`,
      }),
    },
  ];
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();

  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  const payload = {
    name: (form.get("name") as string) || "",
    email: (form.get("email") as string) || "",
    company: (form.get("company") as string) || "",
    services: form.getAll("services") as string[],
    budget: (form.get("budget") as string) || "",
    timeline: (form.get("timeline") as string) || "",
    message: (form.get("message") as string) || "",
    consent: form.get("consent") === "true",
    privacy_version: (form.get("privacy_version") as string) || "",
    website: (form.get("website") as string) || "",
  };

  const result = await submitInquiry(payload, clientIp);

  return data(result, { status: result.ok ? 200 : 400 });
}

export default function Contact() {
  return (
    <main className="section page-top dot-grid">
      <div className="container contact-grid">
        <ContactIntro />
        <InquiryForm />
      </div>
    </main>
  );
}
