import { useEffect, useRef } from "react";
import { PIXEL_FONT, PIXEL_ROWS as ROWS } from "@/data/pixel-font";

/* An LED-style dot board, in the same 5×7 dot-matrix the hero network
   reads from. It wipes between a few words with a red scan line, and
   dots glow red around the pointer. */

const WORDS = ["SHUBHAM PAWAR", "SAY HELLO", "AI ENGINEER"];
const COLS = Math.max(...WORDS.map((w) => w.length * 6 - 1));
const N = COLS * ROWS;

const HOLD = 3400;
const WIPE = 1100;
const HOVER_R = 3.4;

function bitmap(word: string) {
  const m = new Uint8Array(N);
  const off = Math.floor((COLS - (word.length * 6 - 1)) / 2);
  [...word].forEach((ch, li) => {
    const g = PIXEL_FONT[ch];
    if (!g) return;
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < 5; c++) if (g[r][c] === "#") m[r * COLS + off + li * 6 + c] = 1;
  });
  return m;
}

const MAPS = WORDS.map(bitmap);

export function DotBoard() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isReduced = () => mq.matches || document.documentElement.dataset.motion === "reduce";

    const level = new Float32Array(MAPS[0]);
    const heat = new Float32Array(N);
    let colors = { off: "#333", on: "#eee", hot: "#e33" };
    let cell = 0;
    let dot = 0;
    let dpr = 1;
    let word = 0;
    let prev = 0;
    let t0 = performance.now();
    let last = t0;
    let pointer: { c: number; r: number } | null = null;
    let raf = 0;
    let visible = true;

    const readColors = () => {
      const cs = getComputedStyle(canvas);
      colors = {
        off: cs.getPropertyValue("--line").trim() || colors.off,
        on: cs.getPropertyValue("--ink").trim() || colors.on,
        hot: cs.getPropertyValue("--red").trim() || colors.hot,
      };
    };

    const resize = () => {
      const w = canvas.clientWidth;
      if (!w) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cell = w / COLS;
      dot = Math.max(1, cell * 0.68);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(cell * ROWS * dpr);
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const pad = (cell - dot) / 2;
      // Three passes so each colour is set once per frame.
      ctx.fillStyle = colors.off;
      ctx.globalAlpha = 1;
      for (let i = 0; i < N; i++) {
        if (level[i] > 0.98) continue;
        ctx.fillRect((i % COLS) * cell + pad, Math.floor(i / COLS) * cell + pad, dot, dot);
      }
      ctx.fillStyle = colors.on;
      for (let i = 0; i < N; i++) {
        if (level[i] < 0.02) continue;
        ctx.globalAlpha = level[i];
        ctx.fillRect((i % COLS) * cell + pad, Math.floor(i / COLS) * cell + pad, dot, dot);
      }
      ctx.fillStyle = colors.hot;
      for (let i = 0; i < N; i++) {
        const h = heat[i] * (0.25 + 0.75 * level[i]);
        if (h < 0.02) continue;
        ctx.globalAlpha = h;
        ctx.fillRect((i % COLS) * cell + pad, Math.floor(i / COLS) * cell + pad, dot, dot);
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(64, now - last);
      last = now;

      let t = now - t0;
      if (t > WIPE + HOLD) {
        prev = word;
        word = (word + 1) % MAPS.length;
        t0 = now;
        t = 0;
      }
      const front = t < WIPE ? (t / WIPE) * (COLS + 8) - 4 : Infinity;
      const ease = Math.min(1, dt / 70);
      const cool = Math.exp(-dt / 260);

      for (let i = 0; i < N; i++) {
        const c = i % COLS;
        const target = c < front ? MAPS[word][i] : MAPS[prev][i];
        level[i] += (target - level[i]) * ease;
        let h = heat[i] * cool;
        if (front !== Infinity) {
          const d = Math.abs(c - front);
          if (d < 1.5) h = Math.max(h, 1 - d / 1.5);
        }
        if (pointer) {
          const d = Math.hypot(c - pointer.c, Math.floor(i / COLS) - pointer.r);
          if (d < HOVER_R) h = Math.max(h, 1 - d / HOVER_R);
        }
        heat[i] = h;
      }
      draw();
      if (visible) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf || !visible) return;
      if (isReduced()) {
        level.set(MAPS[0]);
        heat.fill(0);
        draw();
        return;
      }
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const restart = () => {
      stop();
      readColors();
      start();
    };

    const onMove = (e: PointerEvent) => {
      if (isReduced() || !cell) return;
      const r = canvas.getBoundingClientRect();
      pointer = { c: (e.clientX - r.left) / cell - 0.5, r: (e.clientY - r.top) / cell - 0.5 };
    };
    const onLeave = () => {
      pointer = null;
    };

    readColors();
    resize();
    draw();

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => {
      visible = !document.hidden;
      if (visible) start();
      else stop();
    };
    document.addEventListener("visibilitychange", onVis);
    const mo = new MutationObserver(restart);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-motion", "class"] });
    mq.addEventListener("change", restart);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      mq.removeEventListener("change", restart);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="dot-board"
      style={{ aspectRatio: `${COLS} / ${ROWS}` }}
      aria-hidden="true"
    />
  );
}
