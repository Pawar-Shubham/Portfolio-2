import { techStack } from "@/data/team";

export function TechStackSection() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow" style={{ marginBottom: "1rem" }}>
          Technical Stack
        </p>
        <h2
          className="display display-sm"
          style={{ marginBottom: "clamp(2rem, 4vw, 3rem)" }}
        >
          Tools &amp; Tech
        </h2>
        <div className="stack-grid">
          {Object.entries(techStack).map(([category, items]) => (
            <div key={category}>
              <p className="stack-category">{category}</p>
              <p className="stack-items">{items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
