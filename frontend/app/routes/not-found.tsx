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
    <main className="not-found dot-grid">
      <div className="not-found-inner">
        <p className="code">
          <span className="c">// predict(&quot;this page&quot;)</span> → <span className="k">null</span>
        </p>
        <h1 className="h h-xxl">404</h1>
        <p className="body-lg muted">
          This page doesn&apos;t exist. Maybe it never did.
        </p>
        <Link to="/" className="btn">
          <span className="btn-chev">&gt;&gt;</span>
          <span className="btn-txt">Back to home</span>
          <span className="btn-chev btn-chev--end">&gt;&gt;</span>
        </Link>
      </div>
    </main>
  );
}
