import { processSteps } from "@/data/options";

export function ProcessSection() {
  return (
    <section id="process" className="band-dark section dot-grid">
      <div className="container">
        <div className="section-head">
          <div className="section-title">
            <p className="label">[Process]</p>
            <h2 className="h h-xl">How I work</h2>
          </div>
          <p className="code">
            <span className="c">// forward pass, then backprop on feedback</span>
          </p>
        </div>
        <ol className="process-grid">
          {processSteps.map((step) => (
            <li key={step.number} className="process-step">
              <span className="process-num" aria-hidden="true">
                {step.number}
              </span>
              <h3 className="h h-sm">{step.title}</h3>
              <p className="body-sm" style={{ color: "var(--ink-2)" }}>
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
