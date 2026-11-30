import { profile } from "@/data/team";

export function ContactIntro() {
  return (
    <div>
      <p className="eyebrow animate-in" style={{ marginBottom: "1rem" }}>
        Get in Touch
      </p>
      <h1
        className="display display-md animate-in animate-delay-1"
        style={{ marginBottom: "1.5rem" }}
      >
        Let&apos;s Work Together
      </h1>
      <p
        className="body-lg animate-in animate-delay-2"
        style={{ marginBottom: "2rem", maxWidth: "480px" }}
      >
        Have a project that needs AI? I&apos;d love to hear about it.
        Fill out the form or drop me an email directly.
      </p>
      <div style={{ marginBottom: "1.5rem" }}>
        <p className="eyebrow" style={{ marginBottom: "0.5rem" }}>
          Email
        </p>
        <a
          href={`mailto:${profile.email}`}
          style={{
            fontSize: "18px",
            fontWeight: 600,
            color: "var(--color-blue)",
            textDecoration: "underline",
            textUnderlineOffset: "3px",
          }}
        >
          {profile.email}
        </a>
      </div>
      <div>
        <p style={{ fontSize: "14px" }}>
          <span className="status-dot" aria-hidden="true" />
          Available for new projects
        </p>
      </div>
    </div>
  );
}
