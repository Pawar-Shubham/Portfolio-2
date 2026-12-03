import { moreWork } from "@/data/projects";

/** Work without its own case study: shared platform engineering and smaller backends. */
export function MoreWork() {
  return (
    <section id="more" className="section-sm">
      <div className="container">
        <div className="section-head">
          <div className="section-title">
            <p className="label">[More work]</p>
            <h2 className="h h-lg">Platform and backends</h2>
          </div>
          <p className="code">
            <span className="c">// smaller builds, no case study yet</span>
          </p>
        </div>
        <ol className="index-list">
          {moreWork.map((w, i) => (
            <li key={w.name} className="index-row more-row">
              <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="more-name">
                <h3 className="h h-xs">{w.name}</h3>
                <span className="body-sm muted">{w.what}</span>
              </div>
              <div className="more-name">
                <p className="body-sm" style={{ color: "var(--ink-2)" }}>
                  {w.built}
                </p>
                <span className="code muted">{w.stack}</span>
              </div>
              <span className="index-side">
                {w.company}
                <br />
                {w.role}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
