import { experience } from "@/data/team";

export function ExperienceSection() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow" style={{ marginBottom: "1rem" }}>
          Experience Log
        </p>
        <h2
          className="display display-sm"
          style={{ marginBottom: "clamp(2rem, 4vw, 3rem)" }}
        >
          Where I&apos;ve Worked
        </h2>
        <div className="timeline">
          {experience.map((exp) => (
            <div key={exp.company} className="timeline-item">
              <div className="timeline-marker-wrap">
                <span
                  className={`timeline-dot${exp.current ? " timeline-dot--active" : ""}`}
                />
                <span className="timeline-line" />
              </div>
              <div className="timeline-content">
                <p className="timeline-period">{exp.period}</p>
                <h3 className="timeline-role">{exp.role}</h3>
                <p className="timeline-company">{exp.company}</p>
                <p className="timeline-description">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
