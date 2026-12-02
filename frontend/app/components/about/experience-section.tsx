import { experience } from "@/data/team";

export function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-head">
          <div className="section-title">
            <p className="label">[Experience]</p>
            <h2 className="h h-xl">Where I&apos;ve worked</h2>
          </div>
          <p className="code">
            <span className="c">// git log --author=shubham</span>
          </p>
        </div>
        <ol className="xp-list">
          {experience.map((exp) => (
            <li key={exp.company} className="xp-row">
              <div className="xp-period">
                <span className="code">{exp.period}</span>
                {exp.current && <span className="xp-now label">Now</span>}
              </div>
              <div>
                <h3 className="h h-sm">{exp.role}</h3>
                <p className="xp-company">
                  {exp.company} · <span className="muted">{exp.location}</span>
                </p>
              </div>
              <p className="body-sm" style={{ color: "var(--ink-2)" }}>
                {exp.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
