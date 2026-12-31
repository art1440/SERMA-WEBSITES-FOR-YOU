"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    __serma?: boolean;
  }
}

/**
 * One observer for every scroll reveal on the site. An element with `data-reveal` starts hidden only
 * when scripts run and motion is allowed (see site.css), and gets `.in` the first time it is seen.
 */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    window.__serma = true;
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Also reveal anything already scrolled past (anchor jumps, back button).
          if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
