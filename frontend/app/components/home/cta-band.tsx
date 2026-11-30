import { Link } from "react-router";

export function CtaBand() {
  return (
    <section className="band-blue section">
      <div className="container" style={{ textAlign: "center" }}>
        <h2
          className="display display-md"
          style={{ marginBottom: "1.5rem" }}
        >
          LET&apos;S BUILD SOMETHING.
        </h2>
        <p
          className="body-lg"
          style={{ marginBottom: "2rem", opacity: 0.9, maxWidth: "600px", margin: "0 auto 2rem" }}
        >
          Have a project that needs AI? Let&apos;s talk about making it real.
        </p>
        <Link to="/contact" className="btn btn-outline-cream">
          Get in touch
        </Link>
      </div>
    </section>
  );
}
