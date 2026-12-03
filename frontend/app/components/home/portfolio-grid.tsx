import { useState, useMemo, useEffect } from "react";
import { projects } from "@/data/projects";
import { IconFrame } from "@/components/pixel-icon";
import { TLink, Chev } from "@/components/t-link";
import { Arrows } from "@/components/arrows";
import { useRail } from "@/components/use-rail";

const allCategories = Array.from(new Set(projects.flatMap((p) => p.categories)));
const pad = (n: number) => String(n).padStart(2, "0");

export function PortfolioGrid() {
  const [filter, setFilter] = useState<string>("All");

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  );
  const rail = useRail<HTMLUListElement>(filtered.length);

  // Back to the first card whenever the filter changes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    rail.reset();
  }, [filter]);

  const count = (cat: string) =>
    cat === "All" ? projects.length : projects.filter((p) => p.categories.includes(cat)).length;

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-title">
            <IconFrame name="layers" />
            <p className="label">[Selected work]</p>
            <h2 className="h h-xl">Shipped systems</h2>
          </div>
          <div className="rail-controls">
            <p className="code" aria-live="polite">
              <span className="accent">{pad(Math.min(rail.index + 1, filtered.length))}</span>
              <span className="c"> / {pad(filtered.length)}</span>
            </p>
            <Arrows
              label="Scroll projects"
              onPrev={rail.prev}
              onNext={rail.next}
              prevDisabled={rail.atStart}
              nextDisabled={rail.atEnd}
            />
          </div>
        </div>

        <div className="filter-bar label" role="group" aria-label="Filter projects">
          {["All", ...allCategories].map((cat) => (
            <button
              key={cat}
              type="button"
              className="filter-btn"
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
            >
              {cat}
              <sup>{count(cat)}</sup>
            </button>
          ))}
        </div>

        <ul className="rail" ref={rail.ref} aria-label="Projects">
          {filtered.map((project) => (
            <li key={project.slug} className="rail-item">
              <TLink to={`/work/${project.slug}`} className="project-card">
                <div className="project-media">
                  <img src={project.image} alt={project.alt} loading="lazy" />
                  <span className="tag-chip">{project.categories[0]}</span>
                </div>
                <div className="project-row">
                  <div>
                    <h3 className="h h-sm project-name">{project.name}</h3>
                    <p className="project-meta">
                      {project.industry} · {project.company}
                    </p>
                  </div>
                  <span className="btn btn-sm" aria-hidden="true">
                    <Chev>View</Chev>
                  </span>
                </div>
                <p className="project-headline">{project.headline}</p>
              </TLink>
            </li>
          ))}
        </ul>

        <div className="rail-foot">
          <TLink to="/work" className="btn btn-solid">
            <span className="roll">View all projects</span>
          </TLink>
        </div>
      </div>
    </section>
  );
}
