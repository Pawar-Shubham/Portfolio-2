import { Link, useLocation } from "react-router";
import { useState, useCallback } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { usePageTransition } from "@/components/page-transition";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { navigateWithTransition } = usePageTransition();

  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => setOpen(false), []);

  const handleNav = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
      if (to !== location.pathname) {
        e.preventDefault();
        close();
        navigateWithTransition(to);
      } else {
        close();
      }
    },
    [location.pathname, close, navigateWithTransition],
  );

  function isCurrent(path: string) {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  }

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link to="/" className="site-logo" onClick={(e) => handleNav(e, "/")}>
          Shubham Pawar
        </Link>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={toggle}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`site-nav${open ? " open" : ""}`}>
          <Link
            to="/"
            aria-current={isCurrent("/") ? "page" : undefined}
            onClick={(e) => handleNav(e, "/")}
          >
            Work
          </Link>
          <Link
            to="/about"
            aria-current={isCurrent("/about") ? "page" : undefined}
            onClick={(e) => handleNav(e, "/about")}
          >
            About
          </Link>
          <Link
            to="/contact"
            aria-current={isCurrent("/contact") ? "page" : undefined}
            onClick={(e) => handleNav(e, "/contact")}
          >
            Contact
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
