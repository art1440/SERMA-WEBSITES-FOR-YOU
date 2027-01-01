// Verification harness: node scripts/verify-work.mjs <check...>
// Requires a prior `npm run build` (non-static). Starts `next start` on PORT,
// runs the named checks, prints PASS/FAIL, always kills the server.
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import net from "node:net";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
// Playwright is installed globally in this environment, not in package.json.
const { chromium } = require("playwright");

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.VERIFY_PORT ?? 3123);
const BASE = `http://localhost:${PORT}`;
const CSP_PREFIX = "[CSP-VIOLATION]";

// Per-check registry of every context opened by openPage and its collected errors.
// The runner asserts on it and closes all contexts after each check, pass or fail.
let registry = [];

/**
 * opts: { width=1280, height=800, reducedMotion=false, device }
 * `device` is a Playwright device descriptor;
 * it is spread into newContext, then width/height (if given explicitly) override the viewport.
 */
async function openPage(browser, url, opts = {}) {
  const { width, height, reducedMotion = false, device, colorScheme = "light" } = opts;
  const ctxOpts = { ...(device || {}) };
  if (width || height || !device) {
    ctxOpts.viewport = { width: width ?? 1280, height: height ?? 800 };
  }
  ctxOpts.colorScheme = colorScheme;
  ctxOpts.reducedMotion = reducedMotion ? "reduce" : "no-preference";
  const context = await browser.newContext(ctxOpts);
  const page = await context.newPage();
  const errors = [];
  registry.push({ context, errors, url });
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  await page.addInitScript((prefix) => {
    document.addEventListener("securitypolicyviolation", (e) => {
      console.error(`${prefix} ${e.violatedDirective} blocked ${e.blockedURI}`);
    });
  }, CSP_PREFIX);
  await page.goto(url, { waitUntil: "networkidle" });
  return { page, errors };
}

/**
 * Injects axe-core and throws if any violation is found. `opts.disableRules` is an array of rule ids;
 * `opts.include` (CSS selectors) scopes the run to those subtrees instead of the whole document.
 */
async function runAxe(page, opts = {}) {
  await page.addScriptTag({ path: path.join(ROOT, "node_modules/axe-core/axe.min.js") });
  const config = opts.disableRules?.length
    ? { rules: Object.fromEntries(opts.disableRules.map((id) => [id, { enabled: false }])) }
    : {};
  const context = opts.include?.length ? { include: opts.include.map((sel) => [sel]) } : null;
  const results = await page.evaluate(([ctx, c]) => window.axe.run(ctx ?? document, c), [context, config]);
  if (results.violations.length) {
    const msg = results.violations
      .map((v) => `${v.id} (${v.nodes.length}): ${v.nodes.slice(0, 3).map((n) => `${n.target.join(" ")}${v.id === "color-contrast" ? ` ${n.any[0]?.message ?? ""}` : ""}`).join(", ")}`)
      .join("; ");
    throw new Error(`axe violations: ${msg}`);
  }
}

function assertNoErrors(errors) {
  if (errors.length) throw new Error(`page errors: ${errors.join(" | ")}`);
}

/**
 * Shared per-demo check: at 1280 and 390, in light and dark OS schemes:
 * 200 status, one h1, >= 2 [data-book], the signature marker, every image
 * decoded after a full scroll, axe clean. Then with reduced motion at 1280,
 * no scrolling: the signature is at rest and every text node in main is opaque.
 */
async function demoCheck(browser, base, id, { restCheck } = {}) {
  const url = `${base}/work/${id}/`;
  for (const colorScheme of ["light", "dark"]) {
    for (const width of [1280, 390]) {
      const where = `${width}px ${colorScheme}`;
      const { page, errors } = await openPage(browser, url, { width, height: width > 600 ? 800 : 844, colorScheme });
      const status = (await page.request.get(url)).status();
      if (status !== 200) throw new Error(`${where}: ${url} returned ${status}`);
      const h1 = await page.locator("h1").count();
      if (h1 !== 1) throw new Error(`${where}: expected exactly one h1, found ${h1}`);
      const books = await page.locator("[data-book]").count();
      if (books < 2) throw new Error(`${where}: expected >= 2 [data-book], found ${books}`);
      if (!(await page.locator(`[data-signature="${id}"]`).count())) throw new Error(`${where}: no [data-signature="${id}"]`);
      const ov = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
      if (ov.sw > ov.iw) throw new Error(`${where}: page overflows horizontally (scrollWidth ${ov.sw} > ${ov.iw})`);
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y <= total; y += 400) {
        await page.evaluate((v) => window.scrollTo(0, v), y);
        await page.waitForTimeout(150);
      }
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.waitForTimeout(600);
      const broken = await page.evaluate(async () => {
        const imgs = [...document.querySelectorAll("img")];
        await Promise.all(imgs.map((i) => (i.complete ? null : i.decode().catch(() => null))));
        return imgs.filter((i) => !(i.naturalWidth > 0)).map((i) => i.currentSrc || i.src);
      });
      if (broken.length) throw new Error(`${where}: images not loaded: ${broken.join(", ")}`);
      try {
        await runAxe(page);
      } catch (e) {
        throw new Error(`${where}: ${e.message}`);
      }
      assertNoErrors(errors);
    }
  }
  const { page, errors } = await openPage(browser, url, { width: 1280, height: 800, reducedMotion: true });
  await page.waitForTimeout(400);
  const state = await page.locator("[data-signature]").first().getAttribute("data-state");
  if (state !== "rest") throw new Error(`reduced motion: [data-signature] data-state is ${JSON.stringify(state)}, expected "rest"`);
  const faded = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll("main *:not(:empty)")) {
      const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (!hasText) continue;
      let node = el;
      let opacity = 1;
      while (node && node !== document.documentElement) {
        opacity *= parseFloat(getComputedStyle(node).opacity);
        node = node.parentElement;
      }
      if (opacity < 1) out.push(`${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 30)}" (${opacity.toFixed(2)})`);
    }
    return out;
  });
  if (faded.length) throw new Error(`reduced motion: text not fully opaque: ${faded.slice(0, 5).join("; ")}`);
  // Demo-specific assertions on the same reduced-motion page (may scroll).
  if (restCheck) await restCheck(page);
  assertNoErrors(errors);
}

/**
 * Maison Lumière, with motion: scroll until the ribbon has swapped the accent
 * away from plum, switch EN -> ES with the demo ribbon toggle, and assert the
 * accent (and its ink) did not change: a re-render must not reset it.
 */
async function salonAccentSurvivesLanguageSwitch(browser, base) {
  const { page, errors } = await openPage(browser, `${base}/work/salon/`, { width: 1280, height: 800 });
  const read = () =>
    page.evaluate(() => {
      const cs = getComputedStyle(document.querySelector("[data-demo]"));
      return `${cs.getPropertyValue("--salon-accent").trim().toUpperCase()} ${cs.getPropertyValue("--salon-ink").trim().toUpperCase()}`;
    });
  const top = await page.evaluate(() => document.querySelector("#shades").getBoundingClientRect().top + window.scrollY);
  let before = "";
  for (let off = 0; off <= 900; off += 75) {
    await page.evaluate((v) => window.scrollTo(0, v), top - 100 + off);
    await page.waitForTimeout(200);
    before = await read();
    if (!before.startsWith("#9B4A6B")) break;
  }
  if (before.startsWith("#9B4A6B")) throw new Error(`language switch: ribbon never swapped the accent away from plum (${before})`);
  await page.locator('[data-lang="es"]').click();
  await page.waitForFunction(() => document.documentElement.lang === "es" || document.querySelector('[data-lang="es"]')?.getAttribute("aria-pressed") === "true");
  await page.waitForTimeout(600);
  const after = await read();
  if (after !== before) throw new Error(`language switch: accent changed from ${before} to ${after}`);
  assertNoErrors(errors);
}

/** Maison Lumière: with reduced motion the ribbon never swaps the accent, even scrolled through. */
async function salonAccentStaysPlum(page) {
  const read = () =>
    page.evaluate(() => getComputedStyle(document.querySelector("[data-demo]")).getPropertyValue("--salon-accent").trim().toUpperCase());
  const before = await read();
  if (before !== "#9B4A6B") throw new Error(`reduced motion: --salon-accent is ${JSON.stringify(before)}, expected #9B4A6B`);
  await page.locator('[data-signature="salon"]').scrollIntoViewIfNeeded();
  for (let i = 0; i < 6; i++) {
    await page.mouse.wheel(0, 200);
    await page.waitForTimeout(120);
  }
  const after = await read();
  if (after !== "#9B4A6B") throw new Error(`reduced motion: --salon-accent changed to ${after} while scrolling the ribbon`);
  const state = await page.locator('[data-signature="salon"]').getAttribute("data-state");
  if (state !== "rest") throw new Error(`reduced motion: ribbon data-state is ${JSON.stringify(state)} after scrolling`);
}

/**
 * Velvet Room: with reduced motion every treatment window is fully open (no
 * clip, image at scale 1) without scrolling to it.
 */
async function beautyWindowsOpen(page) {
  const windows = await page.evaluate(() =>
    [...document.querySelectorAll('[data-signature="beauty"] [data-window]')].map((w) => {
      const clip = getComputedStyle(w).clipPath;
      const img = w.querySelector("img");
      const t = img ? getComputedStyle(img).transform : "none";
      return { clip, t };
    }),
  );
  if (windows.length !== 3) throw new Error(`reduced motion: expected 3 [data-window], found ${windows.length}`);
  for (const { clip, t } of windows) {
    if (clip !== "none" && !/^inset\(0(px|%)?[ )]/.test(clip)) throw new Error(`reduced motion: window still clipped (${clip})`);
    if (t !== "none" && t !== "matrix(1, 0, 0, 1, 0, 0)") throw new Error(`reduced motion: window image transformed (${t})`);
  }
}

/**
 * Ember & Oak: with reduced motion every menu row ([data-plate]) is plated
 * without scrolling to it: opacity 1 and no transform, on the row itself.
 */
async function restaurantMenuPlated(page) {
  const rows = await page.evaluate(() =>
    [...document.querySelectorAll('[data-signature="restaurant"] [data-plate]')].map((el) => {
      const cs = getComputedStyle(el);
      return { text: el.textContent.trim().slice(0, 30), opacity: cs.opacity, transform: cs.transform };
    }),
  );
  if (rows.length < 6) throw new Error(`reduced motion: expected >= 6 [data-plate] menu rows, found ${rows.length}`);
  for (const r of rows) {
    if (r.opacity !== "1") throw new Error(`reduced motion: menu row "${r.text}" has opacity ${r.opacity}`);
    if (r.transform !== "none" && r.transform !== "matrix(1, 0, 0, 1, 0, 0)") {
      throw new Error(`reduced motion: menu row "${r.text}" is transformed (${r.transform})`);
    }
  }
}

/**
 * Ember & Oak, with motion: scroll through the menu card in steps and expect
 * every course to have plated, i.e. [data-signature] reaches data-state="rest".
 */
async function restaurantMenuPlatesLive(browser, base) {
  const { page, errors } = await openPage(browser, `${base}/work/restaurant/`, { width: 1280, height: 800 });
  const { top, bottom } = await page.evaluate(() => {
    const r = document.querySelector('[data-signature="restaurant"]').getBoundingClientRect();
    return { top: r.top + window.scrollY, bottom: r.bottom + window.scrollY };
  });
  for (let y = top - 400; y <= bottom; y += 300) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(200);
  }
  try {
    await page.waitForFunction(() => document.querySelector('[data-signature="restaurant"]').dataset.state === "rest", null, { timeout: 4000 });
  } catch {
    const state = await page.locator('[data-signature="restaurant"]').getAttribute("data-state");
    throw new Error(`motion: after scrolling the menu, data-state is ${JSON.stringify(state)}, expected "rest"`);
  }
  assertNoErrors(errors);
}

/**
 * Ember & Oak: a header nav link lands its section right below the sticky header (the site-wide
 * scroll-padding-top must not add to the section's own scroll-margin-top). Ribbon shown and hidden.
 */
async function restaurantAnchorLands(browser, base) {
  for (const query of ["", "?capture=1"]) {
    const { page, errors } = await openPage(browser, `${base}/work/restaurant/${query}`, { width: 1280, height: 800, reducedMotion: true });
    const links = page.locator('header nav a[href^="#"]');
    const n = await links.count();
    if (n < 2) throw new Error(`anchor${query}: expected header nav links, found ${n}`);
    for (let i = 0; i < n; i++) {
      const link = links.nth(i);
      const hash = await link.getAttribute("href");
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(150);
      await link.click();
      await page.waitForFunction((h) => location.hash === h, hash, { timeout: 3000 });
      // Wait for the scroll (smooth or not) to settle.
      await page.evaluate(async () => {
        let last = -1;
        let still = 0;
        while (still < 6) {
          await new Promise((r) => requestAnimationFrame(r));
          still = scrollY === last ? still + 1 : 0;
          last = scrollY;
        }
      });
      const m = await page.evaluate((h) => {
        const header = document.querySelector("[data-demo] header");
        const target = document.querySelector(h);
        return { headerBottom: header.getBoundingClientRect().bottom, top: target.getBoundingClientRect().top, y: scrollY, max: document.documentElement.scrollHeight - innerHeight };
      }, hash);
      // A section near the end of the page may be unable to reach the top: then the page is at its end.
      if (m.y >= m.max - 1 && m.top > m.headerBottom) continue;
      if (Math.abs(m.top - m.headerBottom) > 8)
        throw new Error(`anchor${query} ${hash}: section top ${m.top.toFixed(1)} vs header bottom ${m.headerBottom.toFixed(1)}`);
    }
    assertNoErrors(errors);
  }
}

/**
 * Trueframe: with reduced motion the hero kitchen photo is fully shown (no
 * clip) and the elevation linework is hidden behind it.
 */
async function contractorPhotoShown(page) {
  const r = await page.evaluate(() => {
    const sig = document.querySelector('[data-signature="contractor"]');
    const photo = sig?.querySelector("[data-photo]");
    const lines = sig?.querySelector("[data-linework]");
    if (!photo || !lines) return { missing: true };
    const pr = photo.getBoundingClientRect();
    const lr = lines.getBoundingClientRect();
    return {
      clip: getComputedStyle(photo).clipPath,
      photoOpacity: getComputedStyle(photo).opacity,
      covers: pr.left <= lr.left + 1 && pr.top <= lr.top + 1 && pr.right >= lr.right - 1 && pr.bottom >= lr.bottom - 1,
      linesVisibility: getComputedStyle(lines).visibility,
    };
  });
  if (r.missing) throw new Error("reduced motion: hero has no [data-photo] or [data-linework]");
  if (r.clip !== "none" && !/^inset\(0(px|%)?\)$/.test(r.clip)) throw new Error(`reduced motion: kitchen photo still clipped (${r.clip})`);
  if (r.photoOpacity !== "1") throw new Error(`reduced motion: kitchen photo opacity ${r.photoOpacity}`);
  if (!r.covers) throw new Error("reduced motion: the photo does not cover the linework");
  if (r.linesVisibility !== "hidden") throw new Error(`reduced motion: linework visibility is ${r.linesVisibility}, expected hidden`);
}

/** Trueframe, with motion: the hero sequence (draw, wipe, edge fade) lands at data-state="rest" with the photo unclipped. */
async function contractorHeroSettlesLive(browser, base) {
  const { page, errors } = await openPage(browser, `${base}/work/contractor/`, { width: 1280, height: 800 });
  const early = await page.locator('[data-signature="contractor"]').getAttribute("data-state");
  try {
    await page.waitForFunction(() => document.querySelector('[data-signature="contractor"]').dataset.state === "rest", null, { timeout: 6000 });
  } catch {
    const state = await page.locator('[data-signature="contractor"]').getAttribute("data-state");
    throw new Error(`motion: hero data-state is ${JSON.stringify(state)} after 6 s, expected "rest" (at load: ${JSON.stringify(early)})`);
  }
  await contractorPhotoShown(page);
  assertNoErrors(errors);
}

/**
 * Brightline: the before/after slider ([role="slider"] inside the signature).
 * Mouse drag from 50% to 80% lands at 78-82; the wheel over the slider still
 * scrolls the page (touch-action: pan-y, no wheel handler); keyboard: ArrowRight
 * +5, Home 0, End 100. Run with motion on, after the one-time hint sweep.
 */
async function serviceSliderWorks(browser, base) {
  const { page, errors } = await openPage(browser, `${base}/work/service/`, { width: 1280, height: 800 });
  const sig = page.locator('[data-signature="service"]');
  await sig.scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const el = document.querySelector('[data-signature="service"]');
    window.scrollBy(0, el.getBoundingClientRect().top - 120);
  });
  try {
    await page.waitForFunction(() => document.querySelector('[data-signature="service"]').dataset.state === "rest", null, { timeout: 4000 });
  } catch {
    throw new Error("motion: slider never reached data-state=rest after its hint sweep");
  }
  const slider = page.locator('[data-signature="service"] [role="slider"]');
  const now = async () => Number(await slider.getAttribute("aria-valuenow"));
  for (const attr of ["aria-valuemin", "aria-valuemax", "aria-valuetext"]) {
    if ((await slider.getAttribute(attr)) == null) throw new Error(`slider: missing ${attr}`);
  }
  if ((await now()) !== 50) throw new Error(`slider: expected to start at 50, got ${await now()}`);
  const frame = await page.evaluate(() => {
    const r = document.querySelector('[data-signature="service"] [data-frame]').getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height };
  });
  const y = frame.y + frame.h / 2;
  await page.mouse.move(frame.x + frame.w * 0.5, y);
  await page.mouse.down();
  for (let i = 1; i <= 10; i++) await page.mouse.move(frame.x + frame.w * (0.5 + 0.03 * i), y);
  await page.mouse.up();
  const dragged = await now();
  if (dragged < 78 || dragged > 82) throw new Error(`slider: drag 50% -> 80% gave aria-valuenow ${dragged}`);
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.move(frame.x + frame.w * 0.3, y);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(500);
  const after = await page.evaluate(() => window.scrollY);
  if (after - before < 200) throw new Error(`slider: wheel over the slider scrolled ${after - before}px, expected ~400`);
  await slider.focus();
  await page.keyboard.press("Home");
  if ((await now()) !== 0) throw new Error(`slider: Home gave ${await now()}`);
  await page.keyboard.press("ArrowRight");
  if ((await now()) !== 5) throw new Error(`slider: ArrowRight from 0 gave ${await now()}`);
  await page.keyboard.press("End");
  if ((await now()) !== 100) throw new Error(`slider: End gave ${await now()}`);
  await page.keyboard.press("ArrowLeft");
  if ((await now()) !== 95) throw new Error(`slider: ArrowLeft from 100 gave ${await now()}`);
  const clip = await page.evaluate(() => getComputedStyle(document.querySelector('[data-signature="service"] [data-after]')).clipPath);
  if (!/inset\(0(px|%)? 5%/.test(clip)) throw new Error(`slider: after-image clip is ${clip} at 95`);
  assertNoErrors(errors);
}

/** Brightline, reduced motion: the slider rests at 50 with the after image half revealed. */
async function serviceSliderAtRest(page) {
  const r = await page.evaluate(() => {
    const s = document.querySelector('[data-signature="service"] [role="slider"]');
    const a = document.querySelector('[data-signature="service"] [data-after]');
    return { now: s?.getAttribute("aria-valuenow"), clip: a ? getComputedStyle(a).clipPath : null };
  });
  if (r.now !== "50") throw new Error(`reduced motion: slider aria-valuenow ${r.now}, expected 50`);
  if (!/inset\(0(px|%)? 50%/.test(r.clip ?? "")) throw new Error(`reduced motion: after-image clip is ${r.clip}`);
}

/* ---- The main site ---- */

/** Every public page, from the sitemap, as paths on the local server. */
async function sitePaths(base) {
  const xml = await (await fetch(`${base}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

/** Runs `job` over `items`, `size` at a time, and reports every failure instead of only the first. */
async function pool(items, size, job) {
  const queue = [...items];
  const failures = [];
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (queue.length) {
        const item = queue.shift();
        await job(item).catch((e) => failures.push(e.message));
      }
    }),
  );
  if (failures.length) throw new Error(failures.join("\n  "));
}

/** Scrolls to the end so everything that appears on scroll has appeared, then lets it settle. */
async function readThrough(page) {
  await page.evaluate(async () => {
    for (let y = 0; y <= document.documentElement.scrollHeight; y += innerHeight * 0.6) {
      scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 60));
    }
  });
  await page.waitForTimeout(1100);
}

/** Text a visitor could never read: still hidden after the page has settled. */
const hiddenText = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll("main h1, main h2, main h3, main p, main li, main a, main dd, main td")]
      .filter((el) => el.textContent.trim() && el.getClientRects().length && !el.closest("[inert],[hidden],[aria-hidden='true'],dialog"))
      .filter((el) => {
        for (let n = el; n && n !== document.body; n = n.parentElement) {
          const c = getComputedStyle(n);
          if (Number(c.opacity) < 0.5 || c.visibility === "hidden") return true;
        }
        return false;
      })
      .map((el) => el.textContent.trim().slice(0, 40)),
  );

const CHECKS = {
  // ---- The main site ----
  // Every page in both languages, on a laptop and a small phone.
  "site-pages": async ({ browser, base }) => {
    const paths = await sitePaths(base);
    if (paths.length < 40) throw new Error(`only ${paths.length} pages in the sitemap`);
    const jobs = paths.flatMap((path) => [1280, 360].map((width) => ({ path, width })));
    const titles = new Map();
    await pool(jobs, 4, async ({ path, width }) => {
      const where = `${path} at ${width}px`;
      const { page } = await openPage(browser, base + path, { width, height: width > 600 ? 800 : 740 });
      const got = await page.evaluate(() => ({
        lang: document.documentElement.lang,
        h1: document.querySelectorAll("h1").length,
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.content ?? "",
        canonical: new URL(document.querySelector('link[rel="canonical"]').href).pathname,
        alternates: document.querySelectorAll('link[rel="alternate"][hreflang]').length,
        wide: document.documentElement.scrollWidth - innerWidth,
      }));
      const lang = path.startsWith("/es/") ? "es" : "en";
      if (got.lang !== lang) throw new Error(`${where}: html lang is ${got.lang}`);
      if (got.h1 !== 1) throw new Error(`${where}: ${got.h1} h1 headings`);
      if (got.canonical !== path) throw new Error(`${where}: canonical is ${got.canonical}`);
      if (got.alternates !== 3) throw new Error(`${where}: ${got.alternates} hreflang links, expected en, es and x-default`);
      if (got.description.length < 50 || got.description.length > 175) throw new Error(`${where}: description is ${got.description.length} characters`);
      if (got.wide > 0) throw new Error(`${where}: page is ${got.wide}px wider than the screen`);
      if ((titles.get(got.title) ?? path) !== path) throw new Error(`${where}: same title as ${titles.get(got.title)}`);
      titles.set(got.title, path);
      await page.context().close();
    });
  },
  // Every page scrolled to the end, no axe rule disabled.
  "site-axe": async ({ browser, base }) => {
    const paths = await sitePaths(base);
    await pool(paths, 4, async (path) => {
      // Alternate the two sizes so both layouts are covered without running every page twice.
      const phone = paths.indexOf(path) % 4 > 1;
      const { page } = await openPage(browser, base + path, phone ? { width: 390, height: 844 } : { width: 1280, height: 800 });
      await readThrough(page);
      await runAxe(page).catch((e) => {
        throw new Error(`${path} (${phone ? "phone" : "laptop"}): ${e.message}`);
      });
      await page.context().close();
    });
  },
  // Reduced motion, then no scripts at all: nothing on the page may stay hidden.
  "site-still": async ({ browser, base }) => {
    const paths = (await sitePaths(base)).filter((p) => !p.startsWith("/es/solutions/") && !p.startsWith("/es/who-we-serve/"));
    await pool(paths, 4, async (path) => {
      const { page } = await openPage(browser, base + path, { reducedMotion: true });
      const still = await hiddenText(page);
      if (still.length) throw new Error(`${path}, reduced motion: hidden text: ${still.slice(0, 4).join(" / ")}`);
      const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.timeline === document.timeline).length);
      if (running) throw new Error(`${path}, reduced motion: ${running} animations running`);
      await page.context().close();
      const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });
      const bare = await context.newPage();
      await bare.goto(base + path, { waitUntil: "load" });
      const gone = await bare.locator("main [data-reveal]").evaluateAll((els) => els.filter((el) => Number(getComputedStyle(el).opacity) < 1).length).catch(() => 0);
      await context.close();
      if (gone) throw new Error(`${path}, no scripts: ${gone} hidden blocks`);
    });
  },
  // Every internal link leads to a page that exists, and every #anchor to a place on it.
  "site-links": async ({ base }) => {
    const paths = await sitePaths(base);
    const targets = new Map();
    const ids = new Map();
    await pool(paths, 6, async (path) => {
      const html = await (await fetch(base + path)).text();
      ids.set(path, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
      for (const [, href] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
        const u = new URL(href.replaceAll("&amp;", "&"), base + path);
        if (u.origin === base) targets.set(u.pathname + u.search + u.hash, path);
      }
    });
    await pool([...targets], 6, async ([href, from]) => {
      const u = new URL(href, base);
      const r = await fetch(u, { redirect: "follow" });
      if (r.status !== 200) throw new Error(`${from} links to ${href}: ${r.status}`);
      const known = ids.get(u.pathname) ?? ids.get(`${u.pathname}/`);
      if (u.hash && known && !known.has(u.hash.slice(1))) throw new Error(`${from} links to ${href}: no such place on that page`);
    });
  },
  // Addresses already out in texts, on the demo and in the example sites keep working.
  "site-old-links": async ({ browser, base }) => {
    const cases = [
      ["/#work", "/", "work"],
      ["/es/#pricing", "/es/", "pricing"],
      ["/#enquire", "/", "enquire"],
      ["/#compare", "/", "compare"],
      ["/?fee=1500#build", "/pricing/", "build"],
      ["/es/#build", "/es/pricing/", "build"],
      ["/?lang=es", "/es/", null],
      ["/privacy/?lang=es", "/es/privacy/", null],
    ];
    await pool(cases, 4, async ([from, path, id]) => {
      const { page } = await openPage(browser, base + from);
      await page.waitForTimeout(900);
      const at = await page.evaluate((i) => ({ path: location.pathname.replace(/\/?$/, "/"), top: i ? document.getElementById(i)?.getBoundingClientRect().top : 0 }), id);
      if (at.path !== path) throw new Error(`${from} ends at ${at.path}, expected ${path}`);
      if (at.top === undefined) throw new Error(`${from}: no #${id} on ${path}`);
      if (id && Math.abs(at.top) > 400) throw new Error(`${from}: #${id} is ${Math.round(at.top)}px from the top of the screen`);
    });
  },
  // Main menu with a keyboard on a laptop, and the full-screen menu on a phone.
  "site-menu": async ({ browser, base }) => {
    const { page } = await openPage(browser, `${base}/`, { width: 1366, height: 768 });
    const trigger = page.locator('[data-menu="solutions"]');
    await trigger.focus();
    await page.keyboard.press("Enter");
    if ((await trigger.getAttribute("aria-expanded")) !== "true") throw new Error("Enter does not open the Solutions menu");
    await page.keyboard.press("Escape");
    if ((await trigger.getAttribute("aria-expanded")) !== "false") throw new Error("Esc does not close the menu");
    if (!(await trigger.evaluate((el) => el === document.activeElement))) throw new Error("Esc does not return focus to the button");
    await page.keyboard.press("ArrowDown");
    await page.waitForTimeout(100);
    if (!(await page.evaluate(() => !!document.activeElement.closest('[data-pane="solutions"]')))) throw new Error("Arrow down does not move into the menu");
    await runAxe(page);
    await page.keyboard.press("Enter");
    await page.waitForURL(/\/solutions\/website\/?$/);

    const { page: phone } = await openPage(browser, `${base}/es/`, { width: 360, height: 740 });
    const burger = phone.locator("header .head-burger");
    await burger.click();
    const menu = phone.locator("#mobile-menu");
    await menu.waitFor({ state: "visible" });
    await menu.locator("summary").first().click();
    await runAxe(phone);
    for (let i = 0; i < 25; i++) {
      await phone.keyboard.press("Tab");
      const inside = await phone.evaluate(() => document.activeElement === document.body || !!document.activeElement.closest("#mobile-menu"));
      if (!inside) throw new Error(`phone menu: focus left it after ${i + 1} tabs`);
    }
    await phone.keyboard.press("Escape");
    await menu.waitFor({ state: "hidden" });
    if (!(await burger.evaluate((el) => el === document.activeElement))) throw new Error("phone menu: focus did not return to the button");
  },
  // The form: kind errors, links that fill it in, and exactly what Netlify receives (the post is stopped here, never sent).
  "site-form": async ({ browser, base }) => {
    const { page } = await openPage(browser, `${base}/contact/?plan=partner&trade=auto-shops`);
    const form = page.locator("#enquiry-form");
    const sent = [];
    await page.route("**/__forms.html", (r) => {
      sent.push(new URLSearchParams(r.request().postData()));
      return r.fulfill({ status: 200, body: "" });
    });
    await form.locator('button[type="submit"]').click();
    if ((await form.locator('[aria-invalid="true"]').count()) !== 4) throw new Error("an empty form does not flag its four required boxes");
    if ((await page.evaluate(() => document.activeElement.getAttribute("name"))) !== "name") throw new Error("focus is not on the first box to fix");
    await runAxe(page);
    await form.locator('[name="name"]').fill("Test Person");
    await form.locator('[name="business"]').fill("Test Shop");
    await form.locator('[name="phone"]').fill("(312) 555-0142");
    await form.locator("#enquiry-consent").check();
    await page.waitForTimeout(3100); // anything faster than three seconds is treated as a bot
    await form.locator('button[type="submit"]').click();
    await form.locator(".form-done").waitFor({ state: "visible", timeout: 5000 });
    if (sent.length !== 1) throw new Error(`${sent.length} submissions, expected 1`);
    const html = await (await fetch(`${base}/__forms.html`)).text();
    const known = new Set([...html.matchAll(/name="([^"]+)"/g)].map((m) => m[1]));
    const extra = [...sent[0].keys()].filter((k) => !known.has(k));
    if (extra.length) throw new Error(`Netlify's form has no field called ${extra.join(", ")}`);
    if (!sent[0].get("package") || !sent[0].get("industry") || !sent[0].get("need")) throw new Error("the plan and trade in the link did not reach the form");

    // The longest plan the builder can make (Spanish, every extra, six sites, two years paid yearly, a quoted fee) arrives whole.
    const { page: big } = await openPage(browser, `${base}/es/pricing/?fee=50000#build`);
    let got = null;
    await big.route("**/__forms.html", (r) => {
      got = new URLSearchParams(r.request().postData());
      return r.fulfill({ status: 200, body: "" });
    });
    const build = big.locator("#build");
    for (const box of await build.locator(".picks input:not(:disabled)").all()) await box.check({ force: true });
    const add = build.getByRole("button", { name: "Agregar un sitio" });
    while (await add.isEnabled()) await add.click();
    for (const site of await build.locator('.build-sites ~ .seg input[value="partner"]').all()) await site.check({ force: true });
    await build.locator('input[value="24"]').check({ force: true });
    await build.locator('.pick:not(.picks .pick) input').check({ force: true });
    await build.locator('a[href="#enquiry-form"]').click();
    const f = big.locator("#enquiry-form");
    const typed = await f.locator('[name="need"]').inputValue();
    if (typed.length < 1040 || !/Total del primer año: [^ ]+\.$/.test(typed)) throw new Error(`the builder wrote an unexpected summary: ${typed.slice(-80)}`);
    await f.locator('[name="name"]').fill("Persona Prueba");
    await f.locator('[name="business"]').fill("Taller Prueba");
    await f.locator('[name="phone"]').fill("(312) 555-0142");
    await f.locator("#enquiry-consent").check();
    await big.waitForTimeout(3100);
    await f.locator('button[type="submit"]').click();
    await f.locator(".form-done").waitFor({ state: "visible", timeout: 5000 });
    if (got?.get("need") !== typed) throw new Error(`the plan summary was cut from ${typed.length} to ${got?.get("need")?.length} characters`);
  },
  // The opening picture stays put until the next trade's turn, then the change wipes once. And on a phone with
  // its browser bars showing, the first-visit language bar leaves the main button uncovered.
  "site-opening": async ({ browser, base }) => {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    const page = await ctx.newPage();
    await page.addInitScript(() => {
      window.__wipes = 0;
      document.addEventListener("animationstart", (e) => {
        if (e.animationName === "wipe") window.__wipes++;
      }, true);
    });
    await page.goto(`${base}/`, { waitUntil: "load" });
    await page.locator(".stage-layer").nth(3).waitFor({ state: "attached", timeout: 8000 });
    await page.waitForTimeout(400);
    const early = await page.evaluate(() => window.__wipes);
    if (early) throw new Error("the first picture wipes in again once the others have loaded");
    await page.locator(".stage-tabs li button").nth(2).click();
    await page.waitForTimeout(400);
    const after = await page.evaluate(() => window.__wipes);
    if (after !== 1) throw new Error(`picking a trade ran ${after} wipes, expected 1`);
    await ctx.close();

    for (const path of ["/", "/es/"]) {
      const { page: phone } = await openPage(browser, `${base}${path}`, { width: 390, height: 664 });
      await phone.locator(".dock-lang").waitFor({ state: "visible", timeout: 5000 });
      await phone.waitForTimeout(600);
      const gap = await phone.evaluate(() => document.querySelector(".dock-lang").getBoundingClientRect().top - document.querySelector("main .btn-solid").getBoundingClientRect().bottom);
      if (gap < 0) throw new Error(`${path}: the language bar covers the main button by ${Math.round(-gap)}px on a phone`);
    }
  },
  // First visit: the language choice appears, works, and never comes back.
  "site-language": async ({ browser, base }) => {
    const { page } = await openPage(browser, `${base}/`);
    const dock = page.locator(".dock-lang");
    await dock.waitFor({ state: "visible", timeout: 5000 });
    await runAxe(page);
    await dock.getByRole("button", { name: "Español" }).click();
    await page.waitForURL(/\/es\/?$/);
    await page.goto(`${base}/`, { waitUntil: "load" });
    await page.waitForURL(/\/es\/?$/, { timeout: 5000 });
    await page.waitForTimeout(2000);
    if (await dock.count()) throw new Error("the language choice came back after an answer");

    // Switching keeps what the link carried: a quoted fee, a plan, a section.
    const at = (p) => p.evaluate(() => location.pathname.replace(/\/$/, "") + location.search + location.hash);
    const { page: quoted } = await openPage(browser, `${base}/pricing/?fee=1500#build`);
    await quoted.locator("header .head-side a[hreflang]").click();
    await quoted.waitForURL(/\/es\/pricing/);
    if ((await at(quoted)) !== "/es/pricing?fee=1500#build") throw new Error(`the language link opened ${await at(quoted)}`);

    const { page: planned } = await openPage(browser, `${base}/contact/?plan=partner&trade=auto-shops`);
    await planned.locator(".dock-lang").getByRole("button", { name: "Español" }).click();
    await planned.waitForURL(/\/es\/contact/);
    if ((await at(planned)) !== "/es/contact?plan=partner&trade=auto-shops") throw new Error(`the first-visit choice opened ${await at(planned)}`);

    // The same in a new tab, and the home page does not send that tab back to the old language.
    for (const [from, want] of [["/pricing/?fee=1500#build", "/es/pricing?fee=1500#build"], ["/?lang=en", "/es"]]) {
      const { page: tabbed } = await openPage(browser, `${base}${from}`);
      const [tab] = await Promise.all([tabbed.context().waitForEvent("page"), tabbed.locator("header .head-side a[hreflang]").click({ button: "middle" })]);
      await tab.waitForLoadState("load");
      if ((await at(tab)) !== want) throw new Error(`the language link opened ${await at(tab)} in a new tab, expected ${want}`);
    }

    // A crafted address must not turn the language change into a way off this site. Next's own server tidies
    // double slashes, so the not-found page is served here the way a static host would serve it.
    const lost = await (await fetch(`${base}/es/nope/`)).text();
    const ctx = await browser.newContext();
    const trap = await ctx.newPage();
    const left = [];
    await trap.route("**/*", (r) => {
      const u = new URL(r.request().url());
      if (u.origin !== new URL(base).origin) {
        left.push(u.href);
        return r.abort();
      }
      return u.pathname.startsWith("/es//") ? r.fulfill({ status: 404, contentType: "text/html", body: lost }) : r.continue();
    });
    await trap.goto(`${base}/es//example.com/?lang=en`, { waitUntil: "load" }).catch(() => {});
    await trap.waitForTimeout(500);
    if (left.length) throw new Error(`a crafted link leaves the site for ${left[0]}`);
    await trap.goto(`${base}/es//example.com/`, { waitUntil: "load" });
    const link = trap.locator("header .head-side a[hreflang]");
    if (await link.count()) {
      const host = await link.evaluate((a) => a.host);
      if (host !== new URL(base).host) throw new Error(`the language link on a crafted address points at ${host}`);
    }
    await ctx.close();
  },
  "sitemap-clean": async ({ base }) => {
    const r = await fetch(`${base}/sitemap.xml`);
    if (r.status !== 200) throw new Error(`/sitemap.xml returned ${r.status}`);
    const xml = await r.text();
    if (!xml.includes("<urlset")) throw new Error("/sitemap.xml is not a urlset");
    if (/\/work\/[a-z]/.test(xml)) throw new Error("/sitemap.xml lists an example site");
  },
  "demo:barbershop": ({ browser, base }) => demoCheck(browser, base, "barbershop"),
  "demo:beauty": ({ browser, base }) => demoCheck(browser, base, "beauty", { restCheck: beautyWindowsOpen }),
  "demo:restaurant": async ({ browser, base }) => {
    await demoCheck(browser, base, "restaurant", { restCheck: restaurantMenuPlated });
    await restaurantMenuPlatesLive(browser, base);
    await restaurantAnchorLands(browser, base);
  },
  "demo:contractor": async ({ browser, base }) => {
    await demoCheck(browser, base, "contractor", { restCheck: contractorPhotoShown });
    await contractorHeroSettlesLive(browser, base);
  },
  "demo:service": async ({ browser, base }) => {
    await demoCheck(browser, base, "service", { restCheck: serviceSliderAtRest });
    await serviceSliderWorks(browser, base);
  },
  "demo:salon": async ({ browser, base }) => {
    await demoCheck(browser, base, "salon", { restCheck: salonAccentStaysPlum });
    await salonAccentSurvivesLanguageSwitch(browser, base);
  },
  // ---- DemoShell checks (need a demo route; they 404 until Task 5) ----
  "shell-lang": async ({ browser, base }) => {
    const { page, errors } = await openPage(browser, `${base}/work/barbershop/?lang=es`);
    const ribbon = page.getByRole("region", { name: "Sitio de demostración por Serma" });
    await ribbon.waitFor({ state: "visible", timeout: 5000 });
    const lang = await page.evaluate(() => document.documentElement.lang);
    if (lang !== "es") throw new Error(`html lang is "${lang}", expected "es"`);
    // Next renders the credit's href without the trailing slash; either form is the Spanish home page.
    const creditHrefs = () => page.locator("[data-demo] footer a").evaluateAll((as) => as.map((a) => a.getAttribute("href")).filter((h) => /^\/(es\/?)?$/.test(h)));
    const credit = await creditHrefs();
    if (credit.length !== 1 || !/^\/es\/?$/.test(credit[0])) throw new Error(`es: footer credit links to ${JSON.stringify(credit)}, expected the Spanish home page`);
    await ribbon.locator('button[data-lang="en"]').click();
    await page.waitForFunction(() => location.search.includes("lang=en"), null, { timeout: 5000 });
    await page.getByRole("region", { name: "Demo site by Serma" }).waitFor({ state: "visible", timeout: 5000 });
    const creditEn = await creditHrefs();
    if (creditEn.length !== 1 || creditEn[0] !== "/") throw new Error(`en: footer credit links to ${JSON.stringify(creditEn)}, expected ["/"]`);
    // Dismissing the ribbon moves focus to <main> without scrolling the page.
    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(200);
    const yDismiss = await page.evaluate(() => scrollY);
    await page.getByRole("region", { name: "Demo site by Serma" }).getByRole("button", { name: /dismiss|close|hide/i }).click();
    await page.waitForTimeout(300);
    if (!(await page.evaluate(() => document.activeElement?.id === "main"))) throw new Error("ribbon dismiss: focus is not on <main>");
    const yAfterDismiss = await page.evaluate(() => scrollY);
    if (Math.abs(yAfterDismiss - yDismiss) > 1) throw new Error(`ribbon dismiss scrolled the page (${yDismiss} -> ${yAfterDismiss})`);
    assertNoErrors(errors);
  },
  "shell-booking": async ({ browser, base }) => {
    const { page, errors } = await openPage(browser, `${base}/work/barbershop/`);
    const book = page.locator("[data-book]").first();
    await book.scrollIntoViewIfNeeded();
    await book.click();
    const dialog = page.getByRole("dialog", { name: "Book a chair" });
    await dialog.waitFor({ state: "visible", timeout: 5000 });
    const inside = () => dialog.evaluate((el) => el.contains(document.activeElement));
    if (!(await inside())) throw new Error("focus is not inside the dialog on open");
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press("Tab");
      if (!(await inside())) throw new Error(`focus left the dialog after Tab ${i + 1}`);
    }
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden", timeout: 5000 });
    const back = await book.evaluate((el) => el === document.activeElement);
    if (!back) throw new Error("focus did not return to the [data-book] button");
    assertNoErrors(errors);
    // axe with the sheet open, in both colour schemes
    for (const colorScheme of ["light", "dark"]) {
      const { page: p } = await openPage(browser, `${base}/work/barbershop/`, { colorScheme });
      await p.locator("[data-book]").first().click();
      await p.getByRole("dialog", { name: "Book a chair" }).waitFor({ state: "visible", timeout: 5000 });
      await p.waitForTimeout(400);
      await runAxe(p, { disableRules: ["region"] });
    }
  },
  "shell-capture": async ({ browser, base }) => {
    const { page, errors } = await openPage(browser, `${base}/work/barbershop/?capture=1`);
    const visible = await page.getByRole("region", { name: /Demo site by Serma|Sitio de demostración por Serma/ }).isVisible();
    if (visible) throw new Error("ribbon is visible with ?capture=1");
    assertNoErrors(errors);
  },
  "shell-noindex": async ({ browser, base }) => {
    const { page } = await openPage(browser, `${base}/work/barbershop/`);
    const content = await page.locator('meta[name="robots"]').first().getAttribute("content");
    if (content !== "noindex, nofollow") throw new Error(`robots meta is ${JSON.stringify(content)}`);
  },
};

function portInUse(port) {
  return new Promise((resolve) => {
    const s = net.createServer();
    s.once("error", () => resolve(true));
    s.once("listening", () => s.close(() => resolve(false)));
    s.listen(port);
  });
}

async function waitForOk(url, server, timeoutMs = 60000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (server.exitCode !== null) throw new Error(`next start exited early (code ${server.exitCode})`);
    try {
      const r = await fetch(url);
      if (r.status === 200) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`timed out waiting for ${url}`);
}

async function main() {
  const names = process.argv.slice(2);
  if (!names.length) {
    console.error(`Usage: node scripts/verify-work.mjs <check...>\nChecks: ${Object.keys(CHECKS).join(", ")}`);
    return 2;
  }
  const unknown = names.filter((n) => !CHECKS[n]);
  if (unknown.length) {
    console.error(`Unknown check(s): ${unknown.join(", ")}. Available: ${Object.keys(CHECKS).join(", ")}`);
    return 2;
  }
  if (!fs.existsSync(path.join(ROOT, ".next/BUILD_ID"))) {
    console.error("No .next build found. Run `npm run build` first.");
    return 2;
  }
  if (await portInUse(PORT)) {
    console.error(`Port ${PORT} is already in use. Stop whatever is listening on it and retry.`);
    return 2;
  }

  const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    cwd: ROOT,
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
  });
  let serverLog = "";
  server.stdout.on("data", (d) => (serverLog += d));
  server.stderr.on("data", (d) => (serverLog += d));
  const killServer = () => {
    try {
      process.kill(-server.pid, "SIGTERM");
    } catch {}
  };
  process.on("exit", killServer);
  for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => process.exit(130));

  let browser;
  let failed = false;
  try {
    await waitForOk(`${BASE}/`, server);
    browser = await chromium.launch();
    for (const name of names) {
      registry = [];
      let failure = null;
      try {
        await CHECKS[name]({ browser, base: BASE });
      } catch (e) {
        failure = e.message;
      }
      const collected = registry.flatMap((r) => r.errors.map((m) => `${r.url} ${m}`));
      for (const r of registry) await r.context.close().catch(() => {});
      registry = [];
      if (!failure && collected.length) failure = `page errors: ${collected.join(" | ")}`;
      if (failure) {
        failed = true;
        console.log(`FAIL ${name}: ${failure}`);
      } else console.log(`PASS ${name}`);
    }
  } catch (e) {
    failed = true;
    console.error(`Harness error: ${e.message}\n${serverLog}`);
  } finally {
    if (browser) await browser.close().catch(() => {});
    killServer();
  }
  return failed ? 1 : 0;
}

main().then(
  (code) => process.exit(code),
  (e) => {
    console.error(e);
    process.exit(1);
  },
);
