import localFont from "next/font/local";

/**
 * All fonts are self-hosted from /src/app/fonts (SIL Open Font License — see OFL-*.txt).
 * next/font serves them from our own domain: zero requests to Google or any CDN,
 * so no visitor IP address ever leaks to a third party.
 *
 * Brand pairing (Paper and Navy):
 *  - Headings: Source Serif 4 (variable, covered by OFL-SourceSerif4.txt)
 *  - Body:     Work Sans (variable, covered by OFL-WorkSans.txt)
 *
 * Latin only. The latin files already contain English, Spanish (accents, ñ, ¿, ¡)
 * and the punctuation this site uses. The old latin-ext files were a second copy
 * of Eastern-European glyphs with no unicode-range, so the browser preloaded both.
 */

export const displaySerif = localFont({
  src: [
    { path: "./fonts/SourceSerif4-latin.woff2", weight: "200 900", style: "normal" },
    { path: "./fonts/SourceSerif4-Italic-latin.woff2", weight: "200 900", style: "italic" },
  ],
  variable: "--font-display",
  display: "block",
  preload: true,
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const workSans = localFont({
  src: [{ path: "./fonts/WorkSans-latin.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "Helvetica Neue", "Arial", "sans-serif"],
});

/**
 * Used for a step number inside the mockup dialog, not on first paint.
 * preload is off so the home page does not download it up front; it loads when that dialog opens.
 */
export const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  weight: "100 900",
  variable: "--font-mono",
  display: "swap",
  preload: false,
  fallback: ["ui-monospace", "Menlo", "monospace"],
});

/** Brand / logo face: Cinzel (variable 400–900, OFL-Cinzel.txt). Used for the hero headline. */
export const cinzel = localFont({
  src: [{ path: "./fonts/Cinzel-latin.woff2", weight: "400 900", style: "normal" }],
  variable: "--font-brand",
  display: "block",
  preload: true,
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

/** Geist: the gallery redesign's one family (headlines and body). */
export const geist = localFont({
  src: "./fonts/Geist-Variable.woff2",
  weight: "100 900",
  variable: "--font-geist",
  display: "block",
  preload: true,
  fallback: ["system-ui", "-apple-system", "Helvetica Neue", "Arial", "sans-serif"],
});
