import { Link } from "react-router";
import { usePageTransition } from "@/components/page-transition";
import { SITE_TABS } from "@/data/nav";
import { profile } from "@/data/team";
import { DotBoard } from "@/components/dot-board";

const MARQUEE = ["Shubham Pawar", "AI Engineer", "LLM Systems", "Computer Vision", "RAG Pipelines"];

const LINKEDIN = "https://linkedin.com/in/pawar-shubham-live";
const GITHUB = "https://github.com/Pawar-Shubham";

export function SiteFooter() {
  const { navigateWithTransition } = usePageTransition();

  const go = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigateWithTransition(to);
  };

  return (
    <footer className="site-footer">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((word, i) => (
            <span key={i} className="marquee-item">
              {word}
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="footer-main">
          <div className="footer-left">
            <Link to="/" className="logo" onClick={(e) => go(e, "/")}>
              <span className="logo-mark" aria-hidden="true">
                SP
              </span>
              <span className="sr-only">Shubham Pawar, home</span>
            </Link>
            <h2 className="h h-xl footer-cta">
              Let&apos;s build
              <br />
              something that ships.
            </h2>
            <p className="code">
              <span className="k">shubham</span>.isAvailable = <span className="s">true</span>;
            </p>
            <div>
              <Link to="/contact" className="btn btn-solid" onClick={(e) => go(e, "/contact")}>
                <span className="roll">Start a project</span>
              </Link>
            </div>
          </div>

          <div className="footer-right">
            <nav className="footer-nav label" aria-label="Footer">
              {SITE_TABS.map((tab) => (
                <Link key={tab.to} to={tab.to} className="link-red" onClick={(e) => go(e, tab.to)}>
                  {tab.label}
                </Link>
              ))}
            </nav>
            <p className="body-sm muted" style={{ maxWidth: "22rem" }}>
              Write to me about the problem you&apos;re solving. I reply within 48 hours.
            </p>
            <a href={`mailto:${profile.email}`} className="footer-email link-red">
              {profile.email}
            </a>
            <div className="footer-socials label">
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="link-red"
              >
                LinkedIn
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="link-red"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom code">
          <span>&copy; {new Date().getFullYear()} Shubham Pawar</span>
          <span className="c">// {profile.location}</span>
          <Link to="/privacy" className="link-red" onClick={(e) => go(e, "/privacy")}>
            Privacy
          </Link>
        </div>

        <Link
          to="/contact"
          className="footer-board"
          aria-label="Say hello: go to the contact page"
          onClick={(e) => go(e, "/contact")}
        >
          <DotBoard />
        </Link>
      </div>
    </footer>
  );
}
