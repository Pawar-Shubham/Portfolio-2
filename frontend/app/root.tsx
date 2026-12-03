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
import { A11yPanel } from "@/components/a11y-panel";
import "./index.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&display=swap",
  },
  // A 3-2-1 network with the chosen output in red, like the hero.
  { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
  { rel: "icon", href: "/icon.svg", type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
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
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");document.documentElement.setAttribute("data-theme",t==="light"?"light":"dark")}catch(e){document.documentElement.setAttribute("data-theme","dark")}})();(function(){try{var a=JSON.parse(localStorage.getItem("a11y")||"{}"),d=document.documentElement;if(a.motion)d.dataset.motion="reduce";if(a.readable)d.dataset.readable="true"}catch(e){}})()`,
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
          <A11yPanel />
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

  return (
    <main className="not-found">
      <div className="not-found-inner">
        <p className="code">
          <span className="c">// error</span> {String(status)}
        </p>
        <h1 className="h h-xxl">{status === 404 ? "404" : String(status)}</h1>
        <p className="body-lg muted">{message}</p>
        <Link to="/" className="btn">
          <span className="btn-chev">&gt;&gt;</span>
          <span className="btn-txt">Back to home</span>
          <span className="btn-chev btn-chev--end">&gt;&gt;</span>
        </Link>
      </div>
    </main>
  );
}
