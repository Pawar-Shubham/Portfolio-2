import { Link } from "react-router";
import type { Project } from "@/data/projects";

interface Props {
  project: Project;
  nextProject: Project;
}

export function CaseStudyContent({ project, nextProject }: Props) {
  return (
    <>
      <section className="case-study-header section-sm">
        <div className="container">
          <Link
            to="/"
            className="animate-in"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "13px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              marginBottom: "2rem",
              color: "var(--color-muted)",
            }}
          >
            &larr; All Projects
          </Link>

          <h1 className="display display-xl animate-in animate-delay-1" style={{ marginBottom: "1rem" }}>
            {project.name}
          </h1>

          <div
            className="animate-in animate-delay-2"
            style={{
              display: "flex",
              gap: "2rem",
              flexWrap: "wrap",
              alignItems: "center",
              marginBottom: "1.5rem",
            }}
          >
            <span className="eyebrow">{project.year}</span>
            <span className="eyebrow">{project.industry}</span>
          </div>

          <p
            className="body-lg animate-in animate-delay-3"
            style={{ maxWidth: "700px", marginBottom: "1.5rem" }}
          >
            {project.headline}
          </p>

          <div
            className="animate-in animate-delay-4"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              marginBottom: "clamp(2rem, 4vw, 3rem)",
            }}
          >
            {project.categories.map((cat) => (
              <span key={cat} className="tag tag-blue">
                {cat}
              </span>
            ))}
          </div>

          <img
            src={project.image}
            alt={project.alt}
            className="case-study-cover animate-in animate-delay-4"
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="case-study-story">
            <div>
              <p
                className="eyebrow"
                style={{ color: "var(--color-blue)", marginBottom: "1rem" }}
              >
                The Challenge
              </p>
              <p className="body-lg">{project.challenge}</p>
            </div>
            <div>
              <p
                className="eyebrow"
                style={{ color: "var(--color-blue)", marginBottom: "1rem" }}
              >
                The Approach
              </p>
              <p className="body-lg">{project.idea}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: "1.5rem" }}>
            Deliverables
          </p>
          <div style={{ maxWidth: "600px" }}>
            {project.deliverables.map((d, i) => (
              <div key={i} className="deliverable-item">
                <span className="deliverable-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <Link
            to={`/work/${nextProject.slug}`}
            className="next-project"
            style={{ textDecoration: "none" }}
          >
            <div>
              <p className="next-project-label">Next Project</p>
              <h2 className="next-project-name">{nextProject.name}</h2>
            </div>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "32px",
                color: "var(--color-blue)",
              }}
            >
              &rarr;
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
