import { techStack } from "@/data/team";

// Split on commas that are not inside parentheses.
const split = (items: string) => items.split(/,\s*(?![^()]*\))/).filter(Boolean);

export function TechStackSection() {
  return (
    <section id="stack" className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-title">
            <p className="label">[Stack]</p>
            <h2 className="h h-xl">Tools &amp; tech</h2>
          </div>
          <p className="code">
            <span className="k">import</span> * <span className="k">as</span> stack{" "}
            <span className="k">from</span> <span className="s">&quot;./daily-drivers&quot;</span>;
          </p>
        </div>
        <dl className="stack-list">
          {Object.entries(techStack).map(([category, items]) => (
            <div key={category} className="stack-row">
              <dt className="label">{category}</dt>
              <dd className="chips">
                {split(items).map((item) => (
                  <span key={item} className="chip-tag">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
