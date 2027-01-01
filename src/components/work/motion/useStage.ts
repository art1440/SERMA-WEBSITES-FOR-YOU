"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * A pinned stage driven by the scroll. `ref` is the tall section; its first child is the sticky
 * stage. Writes --p (0 when the stage pins, 1 when it lets go) on the section, so the CSS does the
 * drawing, and calls onProgress for anything CSS cannot do (a clock, a canvas).
 *
 * still: --p is 1 and nothing listens. The page's CSS also drops the extra height in that state.
 */
export function useStage(ref: RefObject<HTMLElement | null>, still: boolean, onProgress?: (p: number) => void) {
  const report = useRef(onProgress);
  useEffect(() => {
    report.current = onProgress;
  });
  useEffect(() => {
    const el = ref.current;
    const pin = el?.firstElementChild as HTMLElement | null;
    if (!el || !pin) return;
    const set = (p: number) => {
      el.style.setProperty("--p", p.toFixed(4));
      report.current?.(p);
    };
    if (still) {
      set(1);
      return;
    }
    let frame = 0;
    const read = () => {
      frame = 0;
      const run = el.offsetHeight - pin.offsetHeight;
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      set(run > 0 ? Math.min(1, Math.max(0, (top - el.getBoundingClientRect().top) / run)) : 1);
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [ref, still]);
}
