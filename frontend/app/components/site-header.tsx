import { Link, useLocation } from "react-router";
import { useState, useCallback } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => setOpen(false), []);

  function isCurrent(path: string) {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  }

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link to="/" className="site-logo" onClick={close}>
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
            onClick={close}
          >
            Work
          </Link>
          <Link
            to="/about"
            aria-current={isCurrent("/about") ? "page" : undefined}
            onClick={close}
          >
            About
          </Link>
          <Link
            to="/contact"
            aria-current={isCurrent("/contact") ? "page" : undefined}
            onClick={close}
          >
            Contact
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
