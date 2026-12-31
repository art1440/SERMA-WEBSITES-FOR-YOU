"use client";

import { useEffect, useState, type RefObject } from "react";

/** False on the server and first paint, then follows the visitor's reduced-motion setting. */
export function useReduced(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** True while the element is on screen and the tab is visible: loops pause everywhere else. */
export function useOnScreen(ref: RefObject<Element | null>, margin = "0px", threshold = 0.25): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let seen = false;
    const sync = () => setOn(seen && !document.hidden);
    const io = new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting;
        sync();
      },
      { rootMargin: margin, threshold },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [ref, margin, threshold]);
  return on;
}
