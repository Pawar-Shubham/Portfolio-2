import { useEffect, useMemo, useRef, useState } from "react";
import type { SiteTab } from "@/data/nav";
import { PIXEL_FONT as FONT, PIXEL_ROWS } from "@/data/pixel-font";

/* ------------------------------------------------------------------
   A small, hand-rolled MLP drawn on a 2D canvas with a manual 3D
   projection. The input layer spells the tab name as a dot-matrix
   "image", two hidden layers sit as floors beneath it, and the
   output layer is the site's tabs. It keeps running inference on
   each tab in turn; hovering an output holds it, clicking navigates.
   ------------------------------------------------------------------ */

const ROWS = PIXEL_ROWS;
const S_IN = 11;
const H1_N = 8;
const H1_S = 42;
const H2_N = 6;
const H2_S = 46;
const OUT_S = 92;
const Y_IN = -205;
const Y_H1 = -45;
const Y_H2 = 95;
const Y_OUT = 215;
const CAM = 900;

// Horizontal (left-to-right) layout: hidden layers stand as walls in the y–z plane.
const SH_IN = 9;
const XH_IN = -290;
const XH_H1 = 0;
const XH_H2 = 185;
const XH_OUT = 345;
const SH_H1 = 30;
const SH_H2 = 34;
const SH_OUT = 56;
const CAM_H = 1600;
/** Containers wider than this aspect ratio get the horizontal layout. */
const H_ASPECT = 1.2;

const T_IN = 600;
const T_L = 650;
const T_HOLD = 1900;
const T_FADE = 450;
const T_RESOLVE = T_IN + 3 * T_L;
const T_TOTAL = T_RESOLVE + T_HOLD + T_FADE;
const T_REDUCED = 4000;
const T_COUNT = 700;

/**
 * A probability that reads 0.00 until the prediction lands, counts up to its
 * value, and counts back down to 0.00 when the prediction clears. Written
 * straight to the DOM so the count doesn't re-render the network.
 */
function Prob({ value, on }: { value: number; on: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const from = shown.current;
    const to = on ? value : 0;
    const set = (v: number) => {
      shown.current = v;
      el.textContent = v.toFixed(2);
    };
    if (from === to || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(to);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / T_COUNT);
      set(from + (to - from) * (1 - (1 - k) ** 3));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [on, value]);
  return (
    <span ref={ref} className="nn-prob">
      0.00
    </span>
  );
}

interface Sample {
  word: string;
  x: Float32Array;
  h1: Float32Array;
  h2: Float32Array;
  /** Flat [from, to, strength] triples. */
  e1: number[];
  e2: number[];
  probs: number[];
}

interface Model {
  cols: number;
  samples: Sample[];
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Dense layer + sparse ReLU, normalised to [0, 1]. */
function dense(a: Float32Array, W: Float32Array, nA: number, nB: number) {
  const z = new Float32Array(nB);
  for (let i = 0; i < nA; i++) {
    const ai = a[i];
    if (!ai) continue;
    const row = i * nB;
    for (let j = 0; j < nB; j++) z[j] += ai * W[row + j];
  }
  let mean = 0;
  for (let j = 0; j < nB; j++) mean += z[j] / nB;
  let v = 0;
  for (let j = 0; j < nB; j++) v += (z[j] - mean) ** 2 / nB;
  const thr = mean + 0.25 * Math.sqrt(v);
  let max = 0;
  for (let j = 0; j < nB; j++) {
    z[j] = Math.max(0, z[j] - thr);
    max = Math.max(max, z[j]);
  }
  if (max > 0) for (let j = 0; j < nB; j++) z[j] /= max;
  return z;
}

function topK(candidates: number[], score: (i: number) => number, k: number) {
  return candidates
    .map((i) => [i, score(i)] as const)
    .filter(([, s]) => s > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([i]) => i);
}

function buildModel(labels: string[]): Model {
  const words = labels.map((l) => l.toUpperCase().replace(/[^A-Z]/g, ""));
  const maxLen = Math.max(1, ...words.map((w) => w.length));
  const cols = Math.max(29, maxLen * 6 - 1);
  const nIn = cols * ROWS;
  const n1 = H1_N * H1_N;
  const n2 = H2_N * H2_N;
  const rand = mulberry32(1337);
  const W1 = new Float32Array(nIn * n1).map(() => rand() * 2 - 1);
  const W2 = new Float32Array(n1 * n2).map(() => rand() * 2 - 1);
  const h1Idx = Array.from({ length: n1 }, (_, i) => i);

  const samples = words.map((word, target) => {
    const x = new Float32Array(nIn);
    const off = Math.floor((cols - (word.length * 6 - 1)) / 2);
    [...word].forEach((ch, li) => {
      const glyph = FONT[ch];
      if (!glyph) return;
      for (let r = 0; r < ROWS; r++)
        for (let c = 0; c < 5; c++)
          if (glyph[r][c] === "#") x[r * cols + off + li * 6 + c] = 1;
    });
    const lit: number[] = [];
    for (let i = 0; i < nIn; i++) if (x[i]) lit.push(i);

    const h1 = dense(x, W1, nIn, n1);
    const h2 = dense(h1, W2, n1, n2);

    const e1: number[] = [];
    for (let j = 0; j < n1; j++) {
      if (h1[j] < 0.05) continue;
      for (const i of topK(lit, (i) => W1[i * n1 + j], 3)) e1.push(i, j, h1[j]);
    }
    const e2: number[] = [];
    for (let k = 0; k < n2; k++) {
      if (h2[k] < 0.05) continue;
      for (const j of topK(h1Idx, (j) => h1[j] * W2[j * n2 + k], 4)) e2.push(j, k, h2[k]);
    }

    const r = mulberry32(101 + target);
    const logits = words.map((_, j) => (j === target ? 4.4 : r() * 1.4));
    const m = Math.max(...logits);
    const ex = logits.map((l) => Math.exp(l - m));
    const sum = ex.reduce((a, b) => a + b, 0);
    const probs = ex.map((e) => e / sum);

    return { word, x, h1, h2, e1, e2, probs };
  });

  return { cols, samples };
}

interface Pts {
  wx: Float32Array;
  wy: Float32Array;
  wz: Float32Array;
  sx: Float32Array;
  sy: Float32Array;
  ss: Float32Array;
}

function pts(n: number): Pts {
  return {
    wx: new Float32Array(n),
    wy: new Float32Array(n),
    wz: new Float32Array(n),
    sx: new Float32Array(n),
    sy: new Float32Array(n),
    ss: new Float32Array(n),
  };
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (p: number) => 1 - (1 - p) ** 3;

export function NeuralNet({
  tabs,
  onSelect,
  className,
}: {
  tabs: SiteTab[];
  onSelect: (to: string) => void;
  className?: string;
}) {
  const labelKey = tabs.map((t) => t.label).join("|");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const model = useMemo(() => buildModel(tabs.map((t) => t.label)), [labelKey]);

  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const outRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const layerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const hoverRef = useRef<number | null>(null);

  const [active, setActive] = useState(0);
  const [resolved, setResolved] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    const { cols, samples } = model;
    const n = samples.length;
    const nIn = cols * ROWS;
    const n1 = H1_N * H1_N;
    const n2 = H2_N * H2_N;

    // World positions (y grows downwards), filled by layout() for the current
    // orientation. Vertical flows top→bottom with floors in the x–z plane;
    // horizontal flows left→right with walls in the y–z plane.
    const pIn = pts(nIn);
    const pH1 = pts(n1);
    const pH2 = pts(n2);
    const pOut = pts(n);
    const pFrame = pts(4); // corners of the input plane, for bracket ticks
    const pInCenter = pts(1); // the input plane is billboarded around this point
    let horizontal = false;
    let sIn = S_IN;

    const grid = (p: Pts, N: number, S: number, at: number) => {
      for (let i = 0; i < N * N; i++) {
        const a = ((i % N) - (N - 1) / 2) * S;
        p.wz[i] = (Math.floor(i / N) - (N - 1) / 2) * S;
        p.wx[i] = horizontal ? at : a;
        p.wy[i] = horizontal ? a : at;
      }
    };
    const layout = () => {
      sIn = horizontal ? SH_IN : S_IN;
      const inX = horizontal ? XH_IN : 0;
      const inY = horizontal ? 0 : Y_IN;
      pInCenter.wx[0] = inX;
      pInCenter.wy[0] = inY;
      for (let i = 0; i < nIn; i++) {
        pIn.wx[i] = inX + ((i % cols) - (cols - 1) / 2) * sIn;
        pIn.wy[i] = inY + (Math.floor(i / cols) - (ROWS - 1) / 2) * sIn;
      }
      grid(pH1, H1_N, horizontal ? SH_H1 : H1_S, horizontal ? XH_H1 : Y_H1);
      grid(pH2, H2_N, horizontal ? SH_H2 : H2_S, horizontal ? XH_H2 : Y_H2);
      for (let i = 0; i < n; i++) {
        const k = i - (n - 1) / 2;
        pOut.wx[i] = horizontal ? XH_OUT : k * OUT_S;
        pOut.wy[i] = horizontal ? k * SH_OUT : Y_OUT;
      }
      const halfW = (cols / 2 + 0.6) * sIn;
      const halfH = (ROWS / 2 + 0.6) * sIn;
      [
        [-halfW, -halfH],
        [halfW, -halfH],
        [halfW, halfH],
        [-halfW, halfH],
      ].forEach(([x, y], i) => {
        pFrame.wx[i] = inX + x;
        pFrame.wy[i] = inY + y;
      });
      wrap.dataset.orient = horizontal ? "h" : "v";
    };

    const C = { ink: "#141414", faint: "#c4c8cf", signal: "#3554b5", hot: "#dc2f22", bg: "#ffffff" };
    const readColors = () => {
      const cs = getComputedStyle(wrap);
      const v = (name: string, fb: string) => cs.getPropertyValue(name).trim() || fb;
      C.ink = v("--nn-ink", C.ink);
      C.faint = v("--nn-faint", C.faint);
      C.signal = v("--nn-signal", C.signal);
      C.hot = v("--nn-hot", C.hot);
      C.bg = v("--bg", C.bg);
    };
    readColors();

    let W = 0;
    let H = 0;
    let padX = 6;
    let padY = 6;
    let laidOut = false;
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      W = r.width;
      H = r.height;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // .nn-out padding is 0.35rem 0.4rem; needed to line the hit box up with the node.
      const rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      padX = 0.4 * rootPx;
      padY = 0.35 * rootPx;
      const nextH = W / Math.max(1, H) > H_ASPECT;
      if (nextH !== horizontal || !laidOut) {
        horizontal = nextH;
        laidOut = true;
        layout();
      }
    };
    resize();

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = mq.matches || document.documentElement.dataset.motion === "reduce";

    let t = 0;
    let cur = 0;
    let clock = 0;
    let last = performance.now();
    let raf = 0;
    let visible = true;
    let shownCur = -1;
    let shownResolved = false;
    let first = true;

    let yawOff = 0;
    let yawVel = 0;
    let tiltOff = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastMove = 0;

    let cyaw = 1;
    let syaw = 0;
    let cp = 1;
    let sp = 0;
    let fit = 1;
    let cx = 0;
    let cy = 0;
    // Spin around the flow axis first, then tilt the view to show depth.
    const project = (p: Pts) => {
      for (let i = 0; i < p.wx.length; i++) {
        const x = p.wx[i];
        const y = p.wy[i];
        const z = p.wz[i];
        let X: number;
        let Y: number;
        let Z: number;
        let cam: number;
        if (horizontal) {
          const z1 = y * sp + z * cp;
          Y = y * cp - z * sp;
          X = x * cyaw + z1 * syaw;
          Z = -x * syaw + z1 * cyaw;
          cam = CAM_H;
        } else {
          const z1 = -x * syaw + z * cyaw;
          X = x * cyaw + z * syaw;
          Y = y * cp - z1 * sp;
          Z = y * sp + z1 * cp;
          cam = CAM;
        }
        const s = cam / (cam + Z);
        p.sx[i] = cx + X * s * fit;
        p.sy[i] = cy + Y * s * fit;
        p.ss[i] = s * fit;
      }
    };

    // Lines are batched into alpha buckets so each colour is a handful of strokes.
    const B = 10;
    const AMAX = 0.7;
    const buckets: number[][] = Array.from({ length: B }, () => []);
    const addLine = (x1: number, y1: number, x2: number, y2: number, a: number) => {
      if (a <= 0.01) return;
      const b = Math.min(B - 1, Math.floor((a / AMAX) * B));
      buckets[b].push(x1, y1, x2, y2);
    };
    const flushLines = (color: string, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      for (let b = 0; b < B; b++) {
        const l = buckets[b];
        if (!l.length) continue;
        ctx.globalAlpha = ((b + 0.5) / B) * AMAX;
        ctx.beginPath();
        for (let k = 0; k < l.length; k += 4) {
          ctx.moveTo(l[k], l[k + 1]);
          ctx.lineTo(l[k + 2], l[k + 3]);
        }
        ctx.stroke();
        l.length = 0;
      }
      ctx.globalAlpha = 1;
    };

    const edgeAlpha = (p: number, str: number) =>
      p <= 0 ? 0.03 : 0.03 + (0.05 + 0.25 * str) * easeOut(p) + 0.35 * str * Math.sin(Math.PI * p);

    const drawEdges = (
      e: number[],
      A: Pts,
      Bp: Pts,
      p: number,
      fade: number,
      pulses: boolean,
    ) => {
      for (let k = 0; k < e.length; k += 3) {
        const a = e[k];
        const b = e[k + 1];
        addLine(A.sx[a], A.sy[a], Bp.sx[b], Bp.sy[b], edgeAlpha(p, e[k + 2]) * fade);
      }
      flushLines(p <= 0 ? C.faint : C.signal);
      if (!pulses || p <= 0 || p >= 1) return;
      ctx.fillStyle = C.signal;
      for (let k = 0; k < e.length; k += 3) {
        const str = e[k + 2];
        if (str < 0.15) continue;
        const a = e[k];
        const b = e[k + 1];
        const jitter = ((a * 7 + b * 13) % 10) / 10;
        const q = easeOut(clamp01(p * 1.3 - jitter * 0.3));
        if (q <= 0 || q >= 1) continue;
        const x = A.sx[a] + (Bp.sx[b] - A.sx[a]) * q;
        const y = A.sy[a] + (Bp.sy[b] - A.sy[a]) * q;
        const s = 2.6 * fit;
        ctx.globalAlpha = Math.min(1, 0.4 + str) * fade;
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    };

    const drawFloor = (p: Pts, N: number, act: Float32Array, amt: number, size: number) => {
      // Grid lines between neighbours.
      ctx.strokeStyle = C.faint;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      for (let i = 0; i < N * N; i++) {
        const c = i % N;
        const r = Math.floor(i / N);
        if (c < N - 1) {
          ctx.moveTo(p.sx[i], p.sy[i]);
          ctx.lineTo(p.sx[i + 1], p.sy[i + 1]);
        }
        if (r < N - 1) {
          ctx.moveTo(p.sx[i], p.sy[i]);
          ctx.lineTo(p.sx[i + N], p.sy[i + N]);
        }
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
      // Node squares: background, outline, activation.
      ctx.fillStyle = C.bg;
      ctx.beginPath();
      for (let i = 0; i < N * N; i++) {
        const s = size * p.ss[i];
        ctx.rect(p.sx[i] - s / 2, p.sy[i] - s / 2, s, s);
      }
      ctx.fill();
      ctx.strokeStyle = C.faint;
      ctx.stroke();
      ctx.fillStyle = C.signal;
      for (let i = 0; i < N * N; i++) {
        const a = act[i] * amt;
        if (a < 0.02) continue;
        const s = size * p.ss[i];
        ctx.globalAlpha = a;
        ctx.fillRect(p.sx[i] - s / 2, p.sy[i] - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      clock += dt;

      // ---- Advance the inference cycle ----
      const hov = hoverRef.current;
      if (hov !== null && hov !== cur && hov < n) {
        cur = hov;
        t = 0;
      }
      t += dt;
      if (reduced) {
        if (hov === null && t >= T_REDUCED) {
          t = 0;
          cur = (cur + 1) % n;
        }
      } else {
        if (hov !== null) t = Math.min(t, T_RESOLVE + 200);
        if (t >= T_TOTAL) {
          t -= T_TOTAL;
          cur = (cur + 1) % n;
        }
      }

      let pScan = 1;
      let p1 = 1;
      let p2 = 1;
      let p3 = 1;
      let fade = 1;
      if (!reduced) {
        pScan = clamp01(t / T_IN);
        p1 = clamp01((t - T_IN) / T_L);
        p2 = clamp01((t - T_IN - T_L) / T_L);
        p3 = clamp01((t - T_IN - 2 * T_L) / T_L);
        fade = 1 - clamp01((t - (T_TOTAL - T_FADE)) / T_FADE);
      }
      const isResolved = p3 >= 1 && fade > 0.5;
      if (cur !== shownCur || isResolved !== shownResolved) {
        shownCur = cur;
        shownResolved = isResolved;
        setActive(cur);
        setResolved(isResolved);
      }

      // ---- Camera ----
      if (!dragging && !reduced) {
        yawOff += yawVel * dt;
        yawVel *= Math.pow(0.9, dt / 16);
      }
      const swing = reduced ? 0 : Math.sin(clock * 0.00021);
      let yaw: number;
      let pitch: number;
      if (horizontal) {
        yaw = 0.42 + yawOff;
        pitch = Math.max(-0.7, Math.min(0.7, 0.05 + 0.26 * swing + tiltOff));
        fit = Math.min(W / 1000, (H - 64) / 290);
        cx = W / 2 + 16 * fit;
        cy = H / 2;
      } else {
        yaw = (reduced ? 0.22 : 0.12 + 0.32 * swing) + yawOff;
        pitch = Math.max(0.1, Math.min(0.75, 0.38 + tiltOff));
        fit = Math.min(W / 600, H / 620);
        cx = W / 2;
        cy = H / 2 - 8 * fit;
      }
      cyaw = Math.cos(yaw);
      syaw = Math.sin(yaw);
      cp = Math.cos(pitch);
      sp = Math.sin(pitch);
      project(pH1);
      project(pH2);
      project(pOut);
      // Like the output squares and labels, the input word never rotates:
      // its centre follows the 3D camera, but the grid always faces the
      // screen (scaled by perspective), so the text stays upright and readable.
      project(pInCenter);
      const billboard = (p: Pts) => {
        const s = pInCenter.ss[0];
        for (let i = 0; i < p.wx.length; i++) {
          p.sx[i] = pInCenter.sx[0] + (p.wx[i] - pInCenter.wx[0]) * s;
          p.sy[i] = pInCenter.sy[0] + (p.wy[i] - pInCenter.wy[0]) * s;
          p.ss[i] = s;
        }
      };
      billboard(pIn);
      billboard(pFrame);

      const s = samples[cur];
      ctx.clearRect(0, 0, W, H);

      // ---- Edges ----
      drawEdges(s.e1, pIn, pH1, p1, fade, !reduced);
      drawEdges(s.e2, pH1, pH2, p2, fade, !reduced);
      const e3: number[] = [];
      for (let i = 0; i < n2; i++) {
        if (s.h2[i] < 0.05) continue;
        for (let j = 0; j < n; j++) e3.push(i, j, s.h2[i] * (j === cur ? 1 : 0.15));
      }
      if (isResolved) {
        // Winning path turns hot, the rest stays signal-blue.
        const hot: number[] = [];
        const rest: number[] = [];
        for (let k = 0; k < e3.length; k += 3) (e3[k + 1] === cur ? hot : rest).push(e3[k], e3[k + 1], e3[k + 2]);
        drawEdges(rest, pH2, pOut, 1, fade, false);
        for (let k = 0; k < hot.length; k += 3) {
          const a = hot[k];
          addLine(pH2.sx[a], pH2.sy[a], pOut.sx[cur], pOut.sy[cur], (0.12 + 0.5 * hot[k + 2]) * fade);
        }
        flushLines(C.hot);
      } else {
        drawEdges(e3, pH2, pOut, p3, fade, !reduced);
      }

      // ---- Input plane: dot-matrix word ----
      ctx.strokeStyle = C.ink;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const tick = 10 * fit;
      for (let i = 0; i < 4; i++) {
        const prev = (i + 3) % 4;
        const next = (i + 1) % 4;
        const x = pFrame.sx[i];
        const y = pFrame.sy[i];
        for (const o of [prev, next]) {
          const dx = pFrame.sx[o] - x;
          const dy = pFrame.sy[o] - y;
          const len = Math.hypot(dx, dy) || 1;
          ctx.moveTo(x, y);
          ctx.lineTo(x + (dx / len) * tick, y + (dy / len) * tick);
        }
      }
      ctx.stroke();
      ctx.globalAlpha = 1;

      const reveal = pScan * cols;
      ctx.fillStyle = C.faint;
      ctx.beginPath();
      for (let i = 0; i < nIn; i++) {
        const on = s.x[i] && i % cols < reveal;
        if (on && fade >= 1) continue;
        const sz = 0.2 * sIn * pIn.ss[i];
        ctx.rect(pIn.sx[i] - sz / 2, pIn.sy[i] - sz / 2, sz, sz);
      }
      ctx.fill();
      ctx.fillStyle = C.ink;
      ctx.globalAlpha = fade;
      ctx.beginPath();
      for (let i = 0; i < nIn; i++) {
        if (!s.x[i] || i % cols >= reveal) continue;
        const sz = 0.68 * sIn * pIn.ss[i];
        ctx.rect(pIn.sx[i] - sz / 2, pIn.sy[i] - sz / 2, sz, sz);
      }
      ctx.fill();
      ctx.globalAlpha = 1;
      if (pScan > 0 && pScan < 1) {
        const col = Math.min(cols - 1, Math.floor(reveal));
        const top = col;
        const bottom = (ROWS - 1) * cols + col;
        ctx.strokeStyle = C.signal;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pIn.sx[top], pIn.sy[top] - 9 * fit);
        ctx.lineTo(pIn.sx[bottom], pIn.sy[bottom] + 9 * fit);
        ctx.stroke();
      }

      // ---- Hidden floors ----
      drawFloor(pH1, H1_N, s.h1, easeOut(p1) * fade, 8);
      drawFloor(pH2, H2_N, s.h2, easeOut(p2) * fade, 9);

      // ---- Output nodes ----
      for (let j = 0; j < n; j++) {
        const sz = 15 * pOut.ss[j];
        const x = pOut.sx[j] - sz / 2;
        const y = pOut.sy[j] - sz / 2;
        ctx.fillStyle = C.bg;
        ctx.fillRect(x, y, sz, sz);
        const win = isResolved && j === cur;
        ctx.fillStyle = win ? C.hot : C.signal;
        ctx.globalAlpha = win ? fade : s.probs[j] * easeOut(p3) * fade;
        ctx.fillRect(x, y, sz, sz);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = win ? C.hot : C.ink;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, y, sz, sz);
        if (win || hov === j) {
          const ring = sz + 10 * fit;
          ctx.strokeStyle = win ? C.hot : C.ink;
          ctx.lineWidth = 1;
          ctx.globalAlpha = win ? fade : 0.5;
          ctx.strokeRect(pOut.sx[j] - ring / 2, pOut.sy[j] - ring / 2, ring, ring);
          ctx.globalAlpha = 1;
        }
      }

      // ---- HTML overlays ----
      // Each output link starts with a transparent hit box (.nn-out-node)
      // sized and placed over its node square, so the square is clickable too.
      const stagger = !horizontal && OUT_S * fit < 72;
      for (let j = 0; j < n; j++) {
        const el = outRefs.current[j];
        if (!el) continue;
        const node = 15 * pOut.ss[j] + 8;
        el.style.setProperty("--node", `${node.toFixed(1)}px`);
        el.style.setProperty("--stagger", stagger && j % 2 ? "1.4rem" : "0px");
        const x = pOut.sx[j];
        const y = pOut.sy[j];
        el.style.transform = horizontal
          ? `translate(${(x - node / 2 - padX).toFixed(1)}px, ${y.toFixed(1)}px) translate(0, -50%)`
          : `translate(${x.toFixed(1)}px, ${(y - node / 2 - padY).toFixed(1)}px) translate(-50%, 0)`;
      }

      const bounds = (p: Pts) => {
        const b = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity, cx: 0, cy: 0 };
        for (let i = 0; i < p.sx.length; i++) {
          b.minX = Math.min(b.minX, p.sx[i]);
          b.maxX = Math.max(b.maxX, p.sx[i]);
          b.minY = Math.min(b.minY, p.sy[i]);
          b.maxY = Math.max(b.maxY, p.sy[i]);
          b.cx += p.sx[i] / p.sx.length;
          b.cy += p.sy[i] / p.sy.length;
        }
        return b;
      };
      const place = (i: number, x: number, y: number, anchor: string) => {
        const el = layerRefs.current[i];
        if (el) el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) ${anchor}`;
      };
      const bf = bounds(pFrame);
      const b1 = bounds(pH1);
      const b2 = bounds(pH2);
      const bo = bounds(pOut);
      place(0, bf.minX, bf.minY - 8, "translate(0, -100%)");
      if (horizontal) {
        place(1, b1.cx, b1.maxY + 14, "translate(-50%, 0)");
        place(2, b2.cx, b2.maxY + 14, "translate(-50%, 0)");
        place(3, bo.cx, bo.minY - 12 * fit - 10, "translate(-50%, -100%)");
      } else {
        place(1, b1.minX - 16, b1.cy, "translate(-100%, -50%)");
        place(2, b2.minX - 16, b2.cy, "translate(-100%, -50%)");
        place(3, bo.maxX + 24 * fit, pOut.sy[n - 1], "translate(0, -50%)");
      }

      if (first) {
        first = false;
        setReady(true);
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(wrap);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    // Reduced motion comes from the OS setting or the site's accessibility panel.
    const onMq = () => {
      const next = mq.matches || document.documentElement.dataset.motion === "reduce";
      if (next !== reduced) {
        reduced = next;
        t = 0;
      }
    };
    mq.addEventListener("change", onMq);

    const mo = new MutationObserver(() => {
      readColors();
      onMq();
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-motion"],
    });

    // ---- Drag to rotate ----
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      lastMove = performance.now();
      yawVel = 0;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      yawOff += dx * 0.006;
      tiltOff = Math.max(-0.6, Math.min(0.6, tiltOff + dy * 0.003));
      yawVel = (dx * 0.006) / Math.max(8, now - lastMove);
      lastMove = now;
    };
    const onUp = () => {
      dragging = false;
      if (performance.now() - lastMove > 80) yawVel = 0;
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      mq.removeEventListener("change", onMq);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, [model]);

  const sample = model.samples[active];
  const layerNames = [
    `L0 · input ${model.cols}×${ROWS}`,
    `L1 · ${H1_N * H1_N} relu`,
    `L2 · ${H2_N * H2_N} relu`,
    `L3 · softmax`,
  ];

  const hold = (i: number | null) => () => {
    hoverRef.current = i;
  };

  return (
    <div ref={wrapRef} className={`nn${className ? ` ${className}` : ""}`}>
      <canvas ref={canvasRef} className="nn-canvas" aria-hidden="true" />
      <p className="nn-hint label" aria-hidden="true">
        Drag to rotate · Hover an output
      </p>
      <div className="nn-layers" aria-hidden="true" style={{ opacity: ready ? 1 : 0 }}>
        {layerNames.map((name, i) => (
          <span
            key={name}
            className="nn-layer"
            ref={(el) => {
              layerRefs.current[i] = el;
            }}
          >
            {name}
          </span>
        ))}
      </div>
      <nav className="nn-outputs" aria-label="Network outputs" style={{ opacity: ready ? 1 : 0 }}>
        {tabs.map((tab, i) => (
          <a
            key={tab.to}
            href={tab.to}
            ref={(el) => {
              outRefs.current[i] = el;
            }}
            className={`nn-out${resolved && i === active ? " is-active" : ""}`}
            onPointerEnter={hold(i)}
            onPointerLeave={() => {
              if (hoverRef.current === i) hoverRef.current = null;
            }}
            onFocus={hold(i)}
            onBlur={hold(null)}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onSelect(tab.to);
            }}
          >
            <span className="nn-out-node" aria-hidden="true" />
            <span className="nn-out-text">
              <span className="nn-out-label">{tab.label}</span>
              <span className="nn-out-p">
                p=<Prob value={sample?.probs[i] ?? 0} on={resolved && !!sample} />
              </span>
            </span>
          </a>
        ))}
      </nav>
      <p className="nn-readout code" aria-hidden="true">
        <span className="k">predict</span>(<span className="s">&quot;{sample?.word}&quot;</span>) →{" "}
        {resolved && sample ? (
          <>
            {tabs[active]?.to}{" "}
            <span className="c">
              p=<Prob value={sample.probs[active]} on />
            </span>
          </>
        ) : (
          <span className="c">…</span>
        )}
      </p>
    </div>
  );
}
