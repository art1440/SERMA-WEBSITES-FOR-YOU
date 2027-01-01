import type { NicheId } from "@/data/niches";
import type { L10n, Locale } from "@/i18n/types";

/**
 * Shared types for the fictional demo websites at /work/<niche>/ and the
 * gallery cards that link to them. Every business here is fictional.
 */

/** The six niches the dashboard preview knows, plus two sites that only exist as websites. */
export type DemoId = NicheId | "foodtruck" | "auto";

/**
 * A photo record. `src` is the 1600 px file, `small` the 640 px copy; hero photos
 * (heroImage) also carry `large`, a 2560 px file for full-width heroes on wide / 2x screens.
 * `width` / `height` are the `src` file's pixels.
 */
export type DemoImage = { src: string; small: string; large?: string; alt: L10n; width: number; height: number };

export type DemoCard = {
  id: DemoId;
  business: string;
  pitchDomain: string;
  tag: L10n;
  href: `/work/${DemoId}/`;
  /**
   * /media/work/<id>/shot-<locale>-v<n>(.webp|-640.webp). `width`/`height` are the full
   * (1280 w) file's pixels; `small` is the same shot at 640 w (same aspect ratio).
   */
  shots: Record<
    Locale,
    {
      full: string;
      small: string;
      width: number;
      height: number;
      /** The same page captured at a phone viewport (390 CSS px, 2×: 780 px wide), for the phone preview. */
      mobile: { src: string; width: number; height: number };
    }
  >;
  /** Hex colour used for the card's hover glow. */
  accent: string;
};

export type DemoContent = {
  id: DemoId;
  business: string;
  phone: string;
  address: string;
  hours: { days: L10n; time: L10n }[];
  reviews: { quote: L10n; name: string }[];
  /** Unsplash photographers whose photos this demo uses (credited in its footer). */
  photoCredits?: string[];
};
