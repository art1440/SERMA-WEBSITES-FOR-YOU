// The picture a text, WhatsApp or social post shows for sermawebdesign.com, in English and Spanish.
// Run: npm run capture:share  (writes public/media/site/share-<lang>-<version>.jpg)
// /media is cached for a year, so never overwrite a deployed file: raise VERSION here and in
// src/lib/site/meta.ts, src/app/root-meta.ts and netlify.toml.
import { createRequire } from "node:module";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { HOME } from "../src/content/site/home.ts";
import { LOGO_LETTERS, LOGO_SWOOSH, LOGO_VIEWBOX } from "../src/components/ui/logo-paths.ts";

const VERSION = "v2";
// Playwright is installed globally in this environment, not in package.json.
const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const file = (p) => pathToFileURL(join(ROOT, p)).href;

/** Colours are --ink, --on-ink and the footer swoosh from src/styles/site.css. */
const html = (lang) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url("${file("src/app/fonts/Archivo-variable-latin.woff2")}");font-weight:100 900;font-stretch:62% 125%}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#11151a;color:#f2f5f8;font-family:Archivo}
.pic{position:absolute;inset:0;background:url("${file("public/media/site/corner-shop-v2-2400.webp")}") 60% 45%/cover}
.shade{position:absolute;inset:0;background:linear-gradient(90deg,rgb(17 21 26/.95) 0%,rgb(17 21 26/.88) 40%,rgb(17 21 26/0) 74%)}
.copy{position:absolute;inset:64px auto 60px 72px;width:${lang === "es" ? 640 : 600}px;display:flex;flex-direction:column;justify-content:space-between}
svg{width:272px;display:block}
h1{font-size:${lang === "es" ? 56 : 64}px;font-weight:620;font-stretch:112%;line-height:1;letter-spacing:-.034em;text-wrap:balance}
h1 span{display:block}
p{margin-top:26px;font-size:27px;line-height:1.35;font-weight:450;max-width:560px;text-wrap:pretty}
</style></head><body><div class="pic"></div><div class="shade"></div><div class="copy">
<svg viewBox="${LOGO_VIEWBOX}"><path d="${LOGO_LETTERS}" fill="#f2f5f8"/><path d="${LOGO_SWOOSH}" fill="#6e9bf0"/></svg>
<div><h1><span>${HOME.hero.line1[lang]}</span><span>${HOME.hero.line2[lang].replace("&", "&amp;")}</span></h1><p>${HOME.hero.sub[lang]}</p></div>
</div></body></html>`;

const tmp = mkdtempSync(join(tmpdir(), "serma-share-"));
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const lang of ["en", "es"]) {
    const src = join(tmp, `${lang}.html`);
    writeFileSync(src, html(lang));
    await page.goto(pathToFileURL(src).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const path = join(ROOT, `public/media/site/share-${lang}-${VERSION}.jpg`);
    await page.screenshot({ path, type: "jpeg", quality: 84 });
    console.log(path);
  }
} finally {
  await browser.close();
  rmSync(tmp, { recursive: true, force: true });
}
