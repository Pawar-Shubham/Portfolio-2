import type { Project } from "@/data/projects";
import { TLink } from "@/components/t-link";

interface Props {
  project: Project;
  nextProject: Project;
}

export function CaseStudyContent({ project, nextProject }: Props) {
  return (
    <>
      <section className="section-sm page-top dot-grid">
        <div className="container">
          <TLink to="/work" className="back-link label link-red animate-in">
            &lt;&lt; All projects
          </TLink>

          <div className="case-head">
            <div className="section-title">
              <p className="code animate-in">
                <span className="c">// case study</span> {project.slug}
              </p>
              <h1 className="h h-xxl animate-in animate-delay-1">{project.name}</h1>
              <p className="body-lg animate-in animate-delay-2" style={{ maxWidth: "44rem", color: "var(--ink-2)" }}>
                {project.headline}
              </p>
            </div>
            <dl className="spec animate-in animate-delay-3">
              <dt>Year</dt>
              <dd>{project.year}</dd>
              <dt>Industry</dt>
              <dd>{project.industry}</dd>
              <dt>Fields</dt>
              <dd>{project.categories.join(" · ")}</dd>
            </dl>
          </div>

          <figure className="case-cover brackets animate-in animate-delay-4">
            <img src={project.image} alt={project.alt} />
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="section-title">
            <p className="label accent">[01] The challenge</p>
            <p className="body-lg" style={{ color: "var(--ink-2)" }}>
              {project.challenge}
            </p>
          </div>
          <div className="section-title">
            <p className="label accent-blue">[02] The approach</p>
            <p className="body-lg" style={{ color: "var(--ink-2)" }}>
              {project.idea}
            </p>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container split">
          <div className="section-title">
            <p className="label">[Deliverables]</p>
            <h2 className="h h-lg">What shipped</h2>
          </div>
          <ol className="index-list">
            {project.deliverables.map((d, i) => (
              <li key={d} className="index-row">
                <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="h h-xs">{d}</span>
                <span className="index-side" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <TLink to={`/work/${nextProject.slug}`} className="next-project">
            <div className="section-title">
              <p className="code">
                <span className="c">// next project</span>
              </p>
              <h2 className="h h-xl">{nextProject.name}</h2>
            </div>
            <span className="next-arrow" aria-hidden="true">
              &gt;&gt;
            </span>
          </TLink>
        </div>
      </section>
    </>
  );
}
