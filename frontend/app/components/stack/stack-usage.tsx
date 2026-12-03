import { projects } from "@/data/projects";
import { techStack } from "@/data/team";
import { TLink } from "@/components/t-link";

const split = (items: string) => items.split(/,\s*(?![^()]*\))/).filter(Boolean);

const haystack = (p: (typeof projects)[number]) =>
  [p.description, p.idea, p.challenge, ...p.deliverables, ...p.stack].join(" ").toLowerCase();

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const tools = Object.values(techStack).flatMap(split);

/** Every listed tool that a case study actually mentions, with the projects that use it. */
const usage = tools
  .map((tool) => {
    const t = tool.toLowerCase();
    // Longer tool names that contain this one ("React Native" for "React") don't count as a hit.
    const longer = tools.map((x) => x.toLowerCase()).filter((x) => x !== t && x.includes(t));
    // Word boundaries so "RAG" doesn't match "storage".
    const re = new RegExp(`\\b${escape(t)}\\b`);
    return {
      tool,
      used: projects.filter((p) => re.test(longer.reduce((h, x) => h.split(x).join(" "), haystack(p)))),
    };
  })
  .filter((u) => u.used.length > 0)
  .sort((a, b) => b.used.length - a.used.length);

export function StackUsage() {
  if (!usage.length) return null;
  return (
    <section id="in-production" className="band-dark section dot-grid">
      <div className="container">
        <div className="section-head">
          <div className="section-title">
            <p className="label">[In production]</p>
            <h2 className="h h-xl">Where it ships</h2>
          </div>
          <p className="code">
            <span className="c">// grep -l &lt;tool&gt; ./case-studies/*</span>
          </p>
        </div>
        <ol className="index-list usage-list">
          {usage.map((u, i) => (
            <li key={u.tool} className="index-row">
              <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="h h-xs">{u.tool}</span>
              <span className="index-side usage-projects">
                {u.used.map((p) => (
                  <TLink key={p.slug} to={`/work/${p.slug}`} className="link-red">
                    {p.name}
                  </TLink>
                ))}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
