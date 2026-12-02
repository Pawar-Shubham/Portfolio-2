import { profile } from "@/data/team";
import { IconFrame } from "@/components/pixel-icon";

export function ContactIntro() {
  return (
    <div className="section-title">
      <div className="animate-in">
        <IconFrame name="spark" />
      </div>
      <p className="code animate-in">
        <span className="k">POST</span> /contact <span className="c">// say hello</span>
      </p>
      <h1 className="h h-xl animate-in animate-delay-1">Let&apos;s work together.</h1>
      <p className="body-lg animate-in animate-delay-2" style={{ maxWidth: "30rem", color: "var(--ink-2)" }}>
        Have a project that needs AI? I&apos;d love to hear about it. Fill out the form or drop
        me an email directly.
      </p>
      <dl className="spec animate-in animate-delay-3" style={{ marginTop: "1rem" }}>
        <dt>Email</dt>
        <dd>
          <a href={`mailto:${profile.email}`} className="link-red" style={{ textTransform: "none" }}>
            {profile.email}
          </a>
        </dd>
        <dt>Base</dt>
        <dd>{profile.location}</dd>
        <dt>Status</dt>
        <dd className="hero-status">
          <span className="status-dot" aria-hidden="true" />
          Available for new projects
        </dd>
      </dl>
    </div>
  );
}
