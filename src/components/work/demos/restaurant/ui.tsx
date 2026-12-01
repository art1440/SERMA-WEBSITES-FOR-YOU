"use client";

import { createDemoKit } from "@/components/work/kit/createDemoKit";

/*
 * Shared tokens for Ember & Oak. Palette is hard-coded (the site's theme tokens
 * flip under html.dark) and the root sets color-scheme: dark, so the page is
 * identical in either OS theme.
 *   ember  #2A0F0C  page               hearth #1E0907  reservations band
 *   cream  #F7E4CF  text / menu card   ochre  #E0902F  accent, CTA fill
 *   ash    #D4B49A  secondary text     burnt  #9A3B12  accent on the cream card
 * Contrast: cream on ember 14.5:1, on hearth 15.5:1; ochre on ember 7.0:1, on
 * hearth 7.5:1; ash on ember 9.2:1, on hearth 9.8:1; ember on ochre 7.0:1.
 */
const kit = createDemoKit("restaurant");

export const NAV_H = kit.NAV_H;
/** Where pinned stages sit: under the demo ribbon and the sticky header. */
export const STICKY_TOP = kit.STICKY_TOP;
export const SCROLL_MARGIN = kit.SCROLL_MARGIN;
export const Rise = kit.Rise;
export const WRAP = "mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12";
export const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0902F]";
export const SMALL_CAPS = "text-[0.75rem] font-semibold uppercase tracking-[0.24em]";
const BTN = `group inline-flex items-center justify-center whitespace-nowrap rounded-[3px] font-semibold tracking-[0.01em] transition-colors duration-300 ${FOCUS}`;
export const BTN_SOLID = `${BTN} bg-[#E0902F] text-[#2A0F0C] hover:bg-[#F7E4CF]`;
export const BTN_LINE = `${BTN} border border-[#F7E4CF]/60 text-[#F7E4CF] hover:border-[#F7E4CF] hover:bg-[#F7E4CF] hover:text-[#2A0F0C]`;

