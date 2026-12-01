import type { CSSProperties } from "react";

/**
 * Every demo pins its header under the "Demo site by Serma" ribbon.
 * The ribbon height is the CSS variable `--demo-ribbon`; the nav height comes from the demo's theme.
 */

/** Top edge of a sticky header, and the line pinned stages sit under. */
export function stickyTop(navHeight: number) {
  return `calc(var(--demo-ribbon) + ${navHeight}px)`;
}

/** Keeps in-page anchors from hiding under that header. */
export function scrollMargin(navHeight: number): CSSProperties {
  return { scrollMarginTop: stickyTop(navHeight) };
}

/**
 * Hero fills the first screen under the ribbon and the sticky header,
 * and stops growing on very tall monitors.
 */
export function heroMinHeight(navHeight: number, capPx = 960) {
  return `min(${capPx}px, calc(100svh - var(--demo-ribbon) - ${navHeight}px))`;
}
