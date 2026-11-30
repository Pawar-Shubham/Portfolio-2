export function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div style={{ flex: 1, minWidth: "min(100%, 500px)" }}>
            <p className="eyebrow animate-in" style={{ marginBottom: "1.5rem" }}>
              AI Engineer — LLM Applications &amp; Computer Vision
            </p>
            <h1
              className="display display-xl animate-in animate-delay-1"
              style={{ marginBottom: "1.5rem" }}
            >
              BUILD SMART.
              <br />
              SHIP FAST.
            </h1>
            <p
              className="body-lg animate-in animate-delay-2"
              style={{ maxWidth: "540px", marginBottom: "2rem" }}
            >
              Production-ready AI systems — from document intelligence
              and RAG pipelines to computer vision and LLM applications.
            </p>
          </div>
          <div className="sticker animate-in animate-delay-3">
            Available
            <br />
            for new
            <br />
            projects
          </div>
        </div>
      </div>
    </section>
  );
}
