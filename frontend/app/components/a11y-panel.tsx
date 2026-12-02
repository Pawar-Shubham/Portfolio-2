import { useEffect, useRef, useState } from "react";
import { PixelIcon } from "@/components/pixel-icon";

/* Accessibility preferences, stored in localStorage "a11y" and applied as
   data attributes on <html> (also set by the inline script in root.tsx
   before first paint):
     data-motion="reduce"   stops animation, including the hero network
     data-readable="true"   plain sans display type, looser spacing */

type Prefs = { motion: boolean; readable: boolean };

function apply(p: Prefs) {
  const d = document.documentElement;
  if (p.motion) d.dataset.motion = "reduce";
  else delete d.dataset.motion;
  if (p.readable) d.dataset.readable = "true";
  else delete d.dataset.readable;
}

export function A11yPanel() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>({ motion: false, readable: false });
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = document.documentElement;
    setPrefs({ motion: d.dataset.motion === "reduce", readable: d.dataset.readable === "true" });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!panelRef.current?.parentElement?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const set = (key: keyof Prefs) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = { ...prefs, [key]: e.target.checked };
    setPrefs(next);
    apply(next);
    try {
      localStorage.setItem("a11y", JSON.stringify(next));
    } catch {
      /* storage unavailable: preference lasts for this visit only */
    }
  };

  return (
    <div className="a11y">
      <button
        type="button"
        className="a11y-btn"
        aria-expanded={open}
        aria-controls="a11y-panel"
        aria-label="Accessibility settings"
        onClick={() => setOpen((v) => !v)}
      >
        <PixelIcon name="accessibility" />
      </button>
      <div
        id="a11y-panel"
        ref={panelRef}
        className={`a11y-panel${open ? " open" : ""}`}
        role="dialog"
        aria-label="Accessibility settings"
        hidden={!open}
      >
        <p className="label">[Accessibility]</p>
        <label className="a11y-row">
          <span>
            <span className="h h-xs">Reduce motion</span>
            <span className="code">
              <span className="c">// stops animations and the network</span>
            </span>
          </span>
          <input type="checkbox" className="switch" checked={prefs.motion} onChange={set("motion")} />
        </label>
        <label className="a11y-row">
          <span>
            <span className="h h-xs">Readable text</span>
            <span className="code">
              <span className="c">// plain type, more spacing</span>
            </span>
          </span>
          <input type="checkbox" className="switch" checked={prefs.readable} onChange={set("readable")} />
        </label>
      </div>
    </div>
  );
}
