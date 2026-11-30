import { clients } from "@/data/options";

export function SelectedClients() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow" style={{ marginBottom: "1rem" }}>
          Experience &amp; Affiliations
        </p>
        <h2
          className="display display-sm"
          style={{ marginBottom: "clamp(2rem, 4vw, 3rem)" }}
        >
          Worked With
        </h2>
        <ul className="clients-grid">
          {clients.map((client) => (
            <li key={client}>{client}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
