import { projects, type Project } from "@/data/projects";
import { TLink, Chev } from "@/components/t-link";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Projects grouped by their primary field, in first-seen order. */
export const workGroups = (() => {
  const map = new Map<string, Project[]>();
  for (const p of projects) {
    const key = p.categories[0];
    map.set(key, [...(map.get(key) ?? []), p]);
  }
  return [...map].map(([name, items]) => ({ id: slugify(name), name, items }));
})();

function ProjectCard({ project }: { project: Project }) {
  return (
    <TLink to={`/work/${project.slug}`} className="project-card">
      <div className="project-media">
        <img src={project.image} alt={project.alt} loading="lazy" />
        <span className="tag-chip">{project.company}</span>
      </div>
      <div className="project-row">
        <div>
          <h3 className="h h-sm project-name">{project.name}</h3>
          <p className="project-meta">
            {project.industry}
            {project.year ? ` · ${project.year}` : ""} · {project.role}
          </p>
        </div>
        <span className="btn btn-sm" aria-hidden="true">
          <Chev>View</Chev>
        </span>
      </div>
      <p className="project-headline">{project.headline}</p>
    </TLink>
  );
}

export function WorkGroups() {
  return (
    <div className="work-groups">
      {workGroups.map((group, gi) => (
        <section key={group.id} id={group.id} className="section-sm work-group">
          <div className="container">
            <div className="work-group-head">
              <span className="code accent">{String(gi + 1).padStart(2, "0")}</span>
              <h2 className="h h-lg">{group.name}</h2>
              <span className="code muted">
                {group.items.length} {group.items.length === 1 ? "project" : "projects"}
              </span>
            </div>
            <ul className="project-grid">
              {group.items.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
