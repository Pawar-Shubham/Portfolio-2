import { profile } from "@/data/team";
import { IconFrame } from "@/components/pixel-icon";

export function StorySection() {
  return (
    <section className="section page-top dot-grid">
      <div className="container story-grid">
        <div className="section-title">
          <div className="animate-in">
            <IconFrame name="terminal" />
          </div>
          <p className="code animate-in">
            <span className="k">whoami</span> <span className="c">// about</span>
          </p>
          <h1 className="h h-xxl animate-in animate-delay-1">{profile.name}</h1>
          <p className="body-lg animate-in animate-delay-2" style={{ maxWidth: "40rem", color: "var(--ink-2)" }}>
            {profile.bio}
          </p>
          <p className="label muted animate-in animate-delay-3">
            {profile.role} · {profile.location}
          </p>
        </div>
        <figure className="portrait brackets animate-in animate-delay-3">
          <img src="/profile.jpg" alt={`Portrait of ${profile.name}`} />
          <figcaption className="code">
            <span className="c">// fig.01</span> {profile.name.toLowerCase()}.jpg
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
