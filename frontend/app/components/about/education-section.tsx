import { education, achievements } from "@/data/team";

export function EducationSection() {
  return (
    <section className="section">
      <div className="container split">
        <div className="section-title">
          <p className="label">[Education]</p>
          <h2 className="h h-lg">Background</h2>
          <ol className="index-list">
            {education.map((edu, i) => (
              <li key={edu.degree} className="index-row">
                <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="h h-xs">{edu.degree}</span>
                  <br />
                  <span className="body-sm muted">
                    {edu.institution} · {edu.location}
                  </span>
                </span>
                <span className="index-side">
                  {edu.period}
                  <br />
                  <span className="accent-blue">{edu.grade}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="section-title">
          <p className="label">[Achievements]</p>
          <h2 className="h h-lg">Recognition</h2>
          <ol className="index-list">
            {achievements.map((a, i) => (
              <li key={a} className="index-row">
                <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="body">{a}</span>
                <span className="index-side" />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
