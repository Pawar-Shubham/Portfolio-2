import { useCallback, useEffect, useRef, useState } from "react";

/**
 * A horizontal scroll-snap rail: tracks which item is first in view and
 * scrolls one item at a time with prev()/next().
 */
export function useRail<T extends HTMLElement>(count: number) {
  const ref = useRef<T>(null);
  const [index, setIndex] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  const step = useCallback(() => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return first.getBoundingClientRect().width + gap;
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const s = step();
      setIndex(s ? Math.round(el.scrollLeft / s) : 0);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [step, count]);

  const go = useCallback(
    (dir: 1 | -1) => {
      const el = ref.current;
      if (!el) return;
      const reduced =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.dataset.motion === "reduce";
      el.scrollBy({ left: dir * step(), behavior: reduced ? "instant" : "smooth" });
    },
    [step],
  );

  return {
    ref,
    index,
    atStart: index <= 0,
    atEnd,
    prev: () => go(-1),
    next: () => go(1),
    reset: () => {
      // Newer browsers return a Promise from scrollTo; never hand it back to React.
      ref.current?.scrollTo({ left: 0, behavior: "instant" });
    },
  };
}
