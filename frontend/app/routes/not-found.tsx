import { Link } from "react-router";
import type { Route } from "./+types/not-found";
import { seo } from "@/lib/seo";

export function meta({ matches }: Route.MetaArgs) {
  const origin =
    (matches[0]?.loaderData as { origin?: string } | undefined)?.origin || "";
  const { meta: m } = seo({
    title: "Not Found — Shubham Pawar",
    description: "The page you're looking for doesn't exist.",
    url: `${origin}/not-found`,
  });
  return m;
}

export default function NotFound() {
  return (
    <main className="not-found">
      <div>
        <h1
          className="display display-xl"
          style={{ color: "var(--color-blue)", marginBottom: "1rem" }}
        >
          LOST IN SPACE?
        </h1>
        <p
          className="body-lg"
          style={{ marginBottom: "2rem", maxWidth: "480px", margin: "0 auto 2rem" }}
        >
          This page doesn&apos;t exist. Maybe it never did.
        </p>
        <Link to="/" className="btn btn-blue">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
