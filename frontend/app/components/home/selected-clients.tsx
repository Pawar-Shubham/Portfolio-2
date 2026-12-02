import { clients } from "@/data/options";

export function SelectedClients() {
  return (
    <section className="section">
      <div className="container split">
        <div className="section-title">
          <p className="label">[Affiliations]</p>
          <h2 className="h h-lg">Worked with</h2>
          <p className="code">
            <span className="c">// teams, labs and programmes</span>
          </p>
        </div>
        <ol className="index-list">
          {clients.map((client, i) => (
            <li key={client} className="index-row">
              <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="h h-xs">{client}</span>
              <span className="index-side" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
