import { education, achievements } from "@/data/team";

export function EducationSection() {
  return (
    <section className="section">
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(2rem, 4vw, 4rem)",
          }}
        >
          <div>
            <p className="eyebrow" style={{ marginBottom: "1rem" }}>
              Education
            </p>
            <h2
              className="display display-sm"
              style={{ marginBottom: "clamp(1.5rem, 3vw, 2rem)" }}
            >
              Background
            </h2>
            {education.map((edu) => (
              <div key={edu.degree} className="education-item">
                <div>
                  <p className="education-degree">{edu.degree}</p>
                  <p className="body-sm" style={{ color: "var(--color-muted)" }}>
                    {edu.institution} &middot; {edu.location}
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p className="education-meta">{edu.period}</p>
                  <p
                    style={{
                      fontWeight: 700,
                      color: "var(--color-blue)",
                      fontSize: "14px",
                    }}
                  >
                    {edu.grade}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div>
            <p className="eyebrow" style={{ marginBottom: "1rem" }}>
              Achievements
            </p>
            <h2
              className="display display-sm"
              style={{ marginBottom: "clamp(1.5rem, 3vw, 2rem)" }}
            >
              Recognition
            </h2>
            <ul>
              {achievements.map((a, i) => (
                <li
                  key={i}
                  style={{
                    padding: "1rem 0",
                    borderBottom: "var(--border)",
                    fontSize: "16px",
                    lineHeight: 1.6,
                    display: "flex",
                    gap: "1rem",
                    alignItems: "flex-start",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 800,
                      color: "var(--color-blue)",
                      fontSize: "14px",
                      flexShrink: 0,
                      marginTop: "3px",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
