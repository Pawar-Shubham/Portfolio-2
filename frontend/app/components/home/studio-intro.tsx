import { Link } from "react-router";

export function StudioIntro() {
  return (
    <section className="band-blue section">
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(2rem, 4vw, 4rem)",
            alignItems: "center",
          }}
        >
          <div>
            <p
              className="eyebrow"
              style={{ color: "var(--color-soft-blue)", marginBottom: "1rem" }}
            >
              About Me
            </p>
            <h2
              className="display display-sm"
              style={{ marginBottom: "1.5rem" }}
            >
              AI Engineer building production systems that work.
            </h2>
          </div>
          <div>
            <p
              className="body-lg"
              style={{ marginBottom: "2rem", opacity: 0.9 }}
            >
              I build and deploy LLM applications, document-intelligence
              pipelines, RAG systems, and computer-vision workflows.
              From prototyping to production — Python, FastAPI, and
              containerised deployment on AWS.
            </p>
            <Link to="/about" className="btn btn-outline-cream">
              More about me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
