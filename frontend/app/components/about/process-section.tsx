import { processSteps } from "@/data/options";

export function ProcessSection() {
  return (
    <section className="band-soft-blue section">
      <div className="container">
        <p
          className="eyebrow"
          style={{ marginBottom: "1rem", color: "var(--color-blue)" }}
        >
          How I Work
        </p>
        <h2
          className="display display-sm"
          style={{ marginBottom: "clamp(2rem, 4vw, 3rem)" }}
        >
          Process
        </h2>
        <div className="process-grid">
          {processSteps.map((step) => (
            <div key={step.number}>
              <div className="process-number">{step.number}</div>
              <h3 className="process-title">{step.title}</h3>
              <p className="body-md">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
