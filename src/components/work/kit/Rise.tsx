"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_EDITORIAL, VIEWPORT_ONCE } from "@/lib/motion";
import { useDemoStill } from "../useDemoStill";

type RiseTag = "div" | "li" | "figure";

export type RiseProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: RiseTag;
  /** Travel in px. Each demo sets its own default; a call can override it. */
  y?: number;
  duration?: number;
  ease?: readonly [number, number, number, number];
  viewport?: { once: boolean; margin: string };
  /** Play on mount (heroes) instead of the first time it scrolls into view. */
  onLoad?: boolean;
  /** Skip the fade, so the content is opaque from the first paint. */
  yOnly?: boolean;
  /**
   * DOM attributes and handlers that are not Rise props
   * (HoverPreview's row binding on the salon and barbershop menus).
   */
  extra?: Record<string, unknown>;
};

/**
 * Fade-and-rise used by every demo. Plain markup (the final state) when the page is still:
 * reduced motion, the Pause switch, or a gallery capture.
 */
export function Rise({
  children,
  className,
  delay = 0,
  as = "div",
  y = 18,
  duration = 0.9,
  ease = EASE_EDITORIAL,
  viewport = VIEWPORT_ONCE,
  onLoad = false,
  yOnly = false,
  extra,
}: RiseProps) {
  const still = useDemoStill();
  const props = { className, ...extra };
  if (still) {
    const Tag = as;
    return <Tag {...props}>{children}</Tag>;
  }
  const M = as === "li" ? motion.li : as === "figure" ? motion.figure : motion.div;
  const hidden = yOnly ? { y } : { opacity: 0, y };
  const shown = yOnly ? { y: 0 } : { opacity: 1, y: 0 };
  return (
    <M
      {...props}
      initial={hidden}
      {...(onLoad ? { animate: shown } : { whileInView: shown, viewport })}
      transition={{ duration, ease, delay }}
    >
      {children}
    </M>
  );
}
