import { useState } from "react";
import { skillCards } from "@/data/home";
import { IconFrame, PixelIcon } from "@/components/pixel-icon";
import { TLink, Chev } from "@/components/t-link";

export function SkillsSection({ showLink = true }: { showLink?: boolean }) {
  const [i, setI] = useState(0);
  const card = skillCards[i];
  const go = (d: number) => setI((v) => (v + d + skillCards.length) % skillCards.length);

  return (
    <section id="skills" className="band-red section">
      <div className="container split skills-grid">
        <div className="section-title">
          <IconFrame name="spark" />
          <p className="label">[About me]</p>
          <h2 className="h h-xl">
            Skills and
            <br />
            !skills
          </h2>
          <p className="body-lg" style={{ maxWidth: "28rem", color: "var(--ink-2)" }}>
            What I&apos;m good at, and a few things I&apos;m still working on. Not all of them are
            on the résumé.
          </p>
          {showLink && (
            <div>
              <TLink to="/about" className="btn btn-inverse">
                <Chev>More about me</Chev>
              </TLink>
            </div>
          )}
        </div>

        <div className="tcard-wrap">
          <article
            key={i}
            className={`tcard${card.kind === "!skill" ? " tcard--not" : ""}`}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${skillCards.length}`}
          >
            <p className="tcard-kind label">{card.kind}</p>
            <h3 className="tcard-name h h-md">{card.name}</h3>
            <div className="tcard-art">
              <button type="button" className="tcard-nav" onClick={() => go(-1)} aria-label="Previous card">
                ◀
              </button>
              <span className="tcard-icon">
                <PixelIcon name={card.icon} />
              </span>
              <button type="button" className="tcard-nav" onClick={() => go(1)} aria-label="Next card">
                ▶
              </button>
            </div>
            <p className="tcard-stars" aria-label={`${card.rating} of 5`}>
              {Array.from({ length: 5 }, (_, s) => (
                <PixelIcon key={s} name="star" className={s < card.rating ? "is-on" : undefined} />
              ))}
            </p>
            <p className="tcard-caption label">{card.caption}</p>
          </article>
          <p className="code tcard-count" aria-live="polite">
            {String(i + 1).padStart(2, "0")} / {String(skillCards.length).padStart(2, "0")}
          </p>
        </div>
      </div>
    </section>
  );
}
