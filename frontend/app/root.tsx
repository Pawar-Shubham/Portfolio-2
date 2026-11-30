import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  Link,
} from "react-router";
import type { Route } from "./+types/root";
import { getSiteOrigin } from "@/lib/site-origin.server";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageTransitionProvider } from "@/components/page-transition";
import "./index.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "icon",
    href: "/halo-icon.svg",
    type: "image/svg+xml",
  },
];

export function headers() {
  return {
    "X-Sitemap": "/sitemap.xml",
  };
}

export function loader({ request }: Route.LoaderArgs) {
  return { origin: getSiteOrigin(request.url) };
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme:dark)").matches)){document.documentElement.setAttribute("data-theme","dark")}else{document.documentElement.setAttribute("data-theme","light")}}catch(e){document.documentElement.setAttribute("data-theme","light")}})();(function(){var r,d=document.documentElement;d.addEventListener("mousemove",function(e){if(!r){r=requestAnimationFrame(function(){d.style.setProperty("--mx",Math.round(e.clientX/innerWidth*100));d.style.setProperty("--my",Math.round(e.clientY/innerHeight*100));r=0})}})})()`,
          }}
        />
        <Meta />
        <Links />
      </head>
      <body>
        <PageTransitionProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </PageTransitionProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let status = 500;
  let message = "Something went wrong.";

  if (isRouteErrorResponse(error)) {
    status = error.status;
    message =
      status === 404
        ? "The page you're looking for doesn't exist."
        : error.statusText || message;
  }

  if (status === 404) {
    return (
      <div className="not-found">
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
            {message}
          </p>
          <Link to="/" className="btn btn-blue">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="not-found">
      <div>
        <h1
          className="display display-lg"
          style={{ marginBottom: "1rem" }}
        >
          {status}
        </h1>
        <p className="body-lg" style={{ marginBottom: "2rem" }}>
          {message}
        </p>
        <Link to="/" className="btn btn-blue">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
