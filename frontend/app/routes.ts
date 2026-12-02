import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("work", "routes/work.tsx"),
  route("about", "routes/about.tsx"),
  route("stack", "routes/stack.tsx"),
  route("process", "routes/process.tsx"),
  route("contact", "routes/contact.tsx"),
  route("privacy", "routes/privacy.tsx"),
  route("work/:slug", "routes/work.$slug.tsx"),
  route("not-found", "routes/not-found.tsx"),
  route("sitemap.xml", "routes/sitemap[.]xml.tsx"),
  route("robots.txt", "routes/robots[.]txt.tsx"),
  route("llms.txt", "routes/llms[.]txt.tsx"),
  route("health", "routes/health.tsx"),
  route("api/*", "routes/api.$.tsx"),
] satisfies RouteConfig;
