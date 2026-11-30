import { profile } from "@/data/team";

export function StorySection() {
  return (
    <section className="section" style={{ paddingTop: "calc(64px + clamp(2rem, 4vw, 4rem))" }}>
      <div className="container">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "clamp(3rem, 6vw, 6rem)",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: 1, minWidth: "min(100%, 400px)" }}>
            <p className="eyebrow" style={{ marginBottom: "1rem" }}>
              About
            </p>
            <h1
              className="display display-lg"
              style={{ marginBottom: "1.5rem" }}
            >
              {profile.name}
            </h1>
            <p
              className="body-lg"
              style={{ marginBottom: "1.5rem", maxWidth: "580px" }}
            >
              {profile.bio}
            </p>
            <p className="body-md" style={{ color: "var(--color-muted)" }}>
              {profile.location}
            </p>
          </div>
          <div className="halo-graphic" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
