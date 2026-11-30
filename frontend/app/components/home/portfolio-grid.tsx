import { useState, useMemo } from "react";
import { Link } from "react-router";
import { projects } from "@/data/projects";

const allCategories = Array.from(
  new Set(projects.flatMap((p) => p.categories)),
);

export function PortfolioGrid() {
  const [filter, setFilter] = useState<string>("All");

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.categories.includes(filter)),
    [filter],
  );

  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow" style={{ marginBottom: "1rem" }}>
          Selected Projects
        </p>
        <h2
          className="display display-sm"
          style={{ marginBottom: "2rem" }}
        >
          Recent Work
        </h2>

        <div className="filter-bar">
          <button
            className={`filter-btn${filter === "All" ? " active" : ""}`}
            onClick={() => setFilter("All")}
          >
            All
          </button>
          {allCategories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn${filter === cat ? " active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              to={`/work/${project.slug}`}
              className="card"
              style={{ textDecoration: "none" }}
            >
              <img
                src={project.image}
                alt={project.alt}
                className="card-image"
                loading="lazy"
              />
              <div className="card-body">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "0.75rem",
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 800,
                        fontSize: "22px",
                        textTransform: "uppercase",
                        lineHeight: 1.1,
                        marginBottom: "0.25rem",
                      }}
                    >
                      {project.name}
                    </h3>
                    <p className="eyebrow" style={{ color: "var(--color-muted)" }}>
                      {project.industry}
                    </p>
                  </div>
                  <span className="hover-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.375rem",
                  }}
                >
                  {project.categories.map((cat) => (
                    <span key={cat} className="tag">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
