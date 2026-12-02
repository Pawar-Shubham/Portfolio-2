import { useEffect, useState } from "react";
import { zones } from "@/data/home";
import { IconFrame } from "@/components/pixel-icon";

function timeIn(tz: string, now: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);
}

function offsetIn(tz: string, now: Date) {
  const part = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "shortOffset" })
    .formatToParts(now)
    .find((p) => p.type === "timeZoneName");
  return part?.value.replace("GMT", "UTC") || "";
}

export function ZonesSection() {
  // Rendered as --:-- on the server, then live in the browser.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="zones" className="section dot-grid">
      <div className="container">
        <div className="section-head">
          <div className="section-title">
            <IconFrame name="clock" />
            <p className="label">[Remote-ready]</p>
            <h2 className="h h-xl">
              Shipping across
              <br />
              time zones
            </h2>
          </div>
          <div className="zones-legend label">
            <span>
              <i className="zone-dot zone-dot--based" /> Based
            </span>
            <span>
              <i className="zone-dot zone-dot--remote" /> Remote team
            </span>
          </div>
        </div>

        <ol className="zones">
          {zones.map((z) => (
            <li key={z.city} className={`zone zone--${z.role}`}>
              <span className="zone-node" aria-hidden="true" />
              <p className="code">
                <span className="c">{now ? offsetIn(z.tz, now) : "UTC"}</span>
              </p>
              <p className="zone-time" suppressHydrationWarning>
                {now ? timeIn(z.tz, now) : "--:--"}
              </p>
              <h3 className="h h-sm">{z.city}</h3>
              <p className="label muted">
                {z.region} · {z.note}
              </p>
            </li>
          ))}
        </ol>
        <p className="code zones-foot">
          <span className="c">// remote-friendly, wherever the team sits</span>
        </p>
      </div>
    </section>
  );
}
