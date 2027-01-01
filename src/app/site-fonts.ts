import localFont from "next/font/local";

/**
 * Archivo, one variable file (weight 100–900, width 62–125), self-hosted. SIL OFL 1.1, licence in
 * src/app/fonts/OFL-Archivo.txt. Headlines run wide and heavy, body runs at normal width, so one
 * family carries the whole site.
 */
export const archivo = localFont({
  src: "./fonts/Archivo-variable-latin.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
  fallback: ["Arial", "sans-serif"],
});
