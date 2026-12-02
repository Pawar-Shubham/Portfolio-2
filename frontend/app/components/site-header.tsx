import { Link, useLocation } from "react-router";
import { useState, useCallback, useEffect } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { usePageTransition } from "@/components/page-transition";
import { SITE_TABS } from "@/data/nav";

const NAV = SITE_TABS.filter((t) => t.to !== "/contact");

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { navigateWithTransition } = usePageTransition();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    close();
  }, [location.pathname, close]);

  const handleNav = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      close();
      navigateWithTransition(to);
    },
    [close, navigateWithTransition],
  );

  function isCurrent(to: string) {
    const [path, hash] = to.split("#");
    const p = path || "/";
    if (location.pathname !== p && !(p !== "/" && location.pathname.startsWith(p + "/"))) return false;
    const current = location.hash.slice(1);
    if (hash) return current === hash;
    // A bare path is current unless a sibling hash tab is the active one.
    return !NAV.some((t) => t.to === `${p}#${current}`);
  }

  return (
    <>
      <header className="site-header">
        <div className="container site-header-inner">
          <Link to="/" className="logo" onClick={(e) => handleNav(e, "/")}>
            <span className="logo-mark" aria-hidden="true">
              SP
            </span>
            <span className="logo-word label">
              Shubham Pawar
              <br />
              <span className="muted">AI Engineer</span>
            </span>
            <span className="sr-only">Shubham Pawar, home</span>
          </Link>

          <nav className="site-nav label" aria-label="Primary">
            {NAV.map((tab) => (
              <Link
                key={tab.to}
                to={tab.to}
                aria-current={isCurrent(tab.to) ? "page" : undefined}
                onClick={(e) => handleNav(e, tab.to)}
              >
                {tab.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <Link
              to="/contact"
              className="btn btn-solid header-cta"
              onClick={(e) => handleNav(e, "/contact")}
            >
              <span className="roll">Contact</span>
            </Link>
            <button
              type="button"
              className="menu-btn label"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "[Close]" : "[Menu]"}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu${open ? " open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <ol>
          {SITE_TABS.map((tab, i) => (
            <li key={tab.to}>
              <Link
                to={tab.to}
                aria-current={isCurrent(tab.to) ? "page" : undefined}
                onClick={(e) => handleNav(e, tab.to)}
              >
                <span className="code">{String(i + 1).padStart(2, "0")}</span>
                <span className="h h-lg">{tab.label}</span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="code">
          <span className="c">// based in Ahmedabad, India</span>
        </p>
      </div>
    </>
  );
}
