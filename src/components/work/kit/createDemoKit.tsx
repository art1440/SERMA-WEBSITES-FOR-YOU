"use client";

import { EASE_EDITORIAL } from "@/lib/motion";
import { demoChrome, type DemoChromeId } from "@/data/demos/chrome";
import { scrollMargin, stickyTop } from "./chrome";
import { Rise, type RiseProps } from "./Rise";

/**
 * One demo's shared chrome, driven by `demoChrome`.
 * Call it once at module scope so the Rise component identity stays stable.
 */
export function createDemoKit(id: DemoChromeId) {
  const theme = demoChrome[id];
  const riseY = "riseY" in theme ? theme.riseY : 18;
  const riseDuration = "riseDuration" in theme ? theme.riseDuration : 0.9;

  function ThemedRise(props: RiseProps) {
    return <Rise y={riseY} duration={riseDuration} {...props} />;
  }

  return {
    NAV_H: theme.navHeight,
    STICKY_TOP: stickyTop(theme.navHeight),
    SCROLL_MARGIN: scrollMargin(theme.navHeight),
    Rise: ThemedRise,
    /** Same curve the rest of the site uses. Kept under the old name for the barbershop price list. */
    EDITORIAL: EASE_EDITORIAL,
  };
}
