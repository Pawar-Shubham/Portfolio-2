import { useState } from "react";
import { lab } from "@/data/home";
import { getProject } from "@/data/projects";
import { IconFrame } from "@/components/pixel-icon";
import { TLink, Chev } from "@/components/t-link";
import { Arrows } from "@/components/arrows";

const pad = (n: number) => String(n).padStart(2, "0");

export function LabSection() {
  const entries = lab
    .map((e) => ({ ...e, project: getProject(e.slug) }))
    .filter((e) => e.project);
  const [i, setI] = useState(0);
  if (!entries.length) return null;

  const entry = entries[i];
  const project = entry.project!;
  const go = (d: number) => setI((v) => (v + d + entries.length) % entries.length);

  return (
    <section id="lab" className="band-dark section lab">
      <div className="container">
        <div className="lab-head">
          <IconFrame name="flask" />
          <h2 className="h h-xl">Lab</h2>
          <p className="code">
            <span className="c">// research, prototypes and side builds</span>
          </p>
        </div>

        <div className="lab-grid" aria-roledescription="carousel" aria-label="Lab projects">
          <dl className="lab-spec">
            <dt>Year</dt>
            <dd>{project.year ?? "—"}</dd>
            <dt>Title</dt>
            <dd>{entry.title}</dd>
            <dt>Tools</dt>
            <dd>{entry.tools}</dd>
          </dl>

          <div className="lab-stage">
            <div className="lab-orbit" aria-hidden="true" />
            <figure key={entry.slug} className="lab-shot brackets">
              <img src={project.image} alt={project.alt} loading="lazy" />
            </figure>
          </div>

          <div className="lab-side">
            <p className="lab-count" aria-live="polite">
              <span className="accent">{pad(i + 1)}</span>
              <span className="muted">/{pad(entries.length)}</span>
            </p>
            <p key={entry.slug} className="body-sm lab-note">
              {entry.note}
            </p>
            <Arrows label="Lab projects" onPrev={() => go(-1)} onNext={() => go(1)} />
          </div>
        </div>

        <div className="lab-foot">
          <TLink to={`/work/${project.slug}`} className="btn btn-inverse">
            <Chev>Read the case study</Chev>
          </TLink>
        </div>
      </div>
    </section>
  );
}
