export interface SiteTab {
  label: string;
  to: string;
}

/** The site's pages. The header nav and the hero network's output layer share this list. */
export const SITE_TABS: SiteTab[] = [
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Stack", to: "/stack" },
  { label: "Process", to: "/process" },
  { label: "Contact", to: "/contact" },
];
