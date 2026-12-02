import { IconFrame, type PixelIconName } from "@/components/pixel-icon";

export interface PageHeroJump {
  id: string;
  label: string;
}

interface Props {
  icon: PixelIconName;
  /** Monospace line above the title, e.g. "GET /work". */
  code: React.ReactNode;
  title: string;
  lede: React.ReactNode;
  /** In-page anchors shown as a small index under the lede. */
  jumps?: PageHeroJump[];
}

/** The big centred opener every dedicated page starts with. */
export function PageHero({ icon, code, title, lede, jumps }: Props) {
  return (
    <section className="page-hero section page-top dot-grid">
      <div className="container page-hero-inner">
        <div className="animate-in">
          <IconFrame name={icon} />
        </div>
        <p className="code animate-in">{code}</p>
        <h1 className="h page-hero-title animate-in animate-delay-1">{title}</h1>
        <p className="body-lg page-hero-lede animate-in animate-delay-2">{lede}</p>
        {jumps && jumps.length > 0 && (
          <nav className="page-hero-jumps label animate-in animate-delay-3" aria-label="On this page">
            {jumps.map((j, i) => (
              <a key={j.id} href={`#${j.id}`} className="link-red">
                <span className="code muted">{String(i + 1).padStart(2, "0")}</span> {j.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
