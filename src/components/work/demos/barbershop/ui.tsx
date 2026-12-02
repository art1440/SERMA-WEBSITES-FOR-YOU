"use client";

import { createDemoKit } from "@/components/work/kit/createDemoKit";

/*
 * Ironside Barber Co. shared bits. Palette is hard-coded (the site's theme
 * tokens flip under html.dark): black #0E0E0E, bone #EFE6D6, brass #C9A45C,
 * secondary grey #A8A091. Contrast on #0E0E0E: bone 15.6:1, grey 7.4:1,
 * brass 8.2:1; black on brass 8.2:1.
 *
 * Nav height, sticky offset and the fade-and-rise come from the shared demo kit
 * (src/data/demos/chrome.ts). Travel defaults to 18px; a call can pass a smaller y.
 */

const kit = createDemoKit("barbershop");

/** Display type uses the shared `.demo-display` hook (globals.css). */
export const DISPLAY = "demo-display font-normal";
export const NAV_H = kit.NAV_H;
export const STICKY_TOP = kit.STICKY_TOP;
export const SCROLL_MARGIN = kit.SCROLL_MARGIN;
export const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A45C]";
export const EDITORIAL = kit.EDITORIAL;
export const Rise = kit.Rise;
export const usd = (n: number) => `$${n}`;
