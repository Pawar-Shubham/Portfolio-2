interface SeoConfig {
  title: string;
  description: string;
  url: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown>;
}

export function seo({
  title,
  description,
  url,
  image,
  type = "website",
  jsonLd,
}: SeoConfig) {
  const meta = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: type },
    { property: "og:site_name", content: "Studio Halo" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];

  if (image) {
    meta.push(
      { property: "og:image", content: image },
      { name: "twitter:image", content: image },
    );
  }

  const links = [{ rel: "canonical", href: url }];

  return { meta, links, jsonLd };
}

export function jsonLdScript(data: Record<string, unknown>): string {
  return JSON.stringify({ "@context": "https://schema.org", ...data });
}
