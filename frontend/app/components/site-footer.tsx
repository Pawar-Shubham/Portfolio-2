import { Link } from "react-router";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <p className="site-footer-copy">
          &copy; {new Date().getFullYear()} Shubham Pawar. All rights reserved.
        </p>
        <div className="site-footer-links">
          <Link to="/privacy">Privacy</Link>
          <a
            href="https://linkedin.com/in/pawar-shubham-live"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Pawar-Shubham"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
