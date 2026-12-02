"use client";

import { useLayoutEffect } from "react";
import { BOOT_READY_EVENT } from "@/lib/bootLoader";

/**
 * If hydration rewrites `<html class>` and drops the pre-paint skip class,
 * put it back before the browser paints. The flag is set only by the head
 * script on a later load, never while this visit's overlay is still playing.
 */
export function BootLoaderGuard() {
  useLayoutEffect(() => {
    const skipped = (window as unknown as { __sermaBootSkip?: number }).__sermaBootSkip;
    if (skipped) document.documentElement.classList.add("boot-skip");
  }, []);
  return null;
}

/** Signals that this page's main content has mounted, so the overlay can finish. */
export function BootLoaderReady() {
  useLayoutEffect(() => {
    window.dispatchEvent(new Event(BOOT_READY_EVENT));
  }, []);
  return null;
}
