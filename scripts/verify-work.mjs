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
  const pass = async (width, colorScheme) => {
    const where = `${width}px ${colorScheme}`;
    const { page, errors } = await openPage(browser, url, { width, height: width > 600 ? 800 : 844, colorScheme });
    const status = (await page.request.get(url)).status();
    if (status !== 200) throw new Error(`${where}: ${url} returned ${status}`);
    const h1 = await page.locator("h1").count();
    if (h1 !== 1) throw new Error(`${where}: expected exactly one h1, found ${h1}`);
    const books = await page.locator("[data-book]").count();
    if (books < 2) throw new Error(`${where}: expected >= 2 [data-book], found ${books}`);
    if (!(await page.locator(`[data-signature="${id}"]`).count())) throw new Error(`${where}: no [data-signature="${id}"]`);
    // Not only the width: can a thumb push the page sideways?
    const slid = await page.evaluate(() => {
      window.scrollTo({ left: 400, top: 0, behavior: "instant" });
      const x = window.scrollX;
      window.scrollTo({ left: 0, top: 0, behavior: "instant" });
      return { x, sw: document.documentElement.scrollWidth, iw: window.innerWidth };
    });
    if (slid.x > 0 || slid.sw > slid.iw) throw new Error(`${where}: the page slides sideways (${slid.x}px, width ${slid.sw} > ${slid.iw})`);
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= total; y += 400) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(150);
    }
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(600);
    // Every photo, also the ones behind a picker, must be loaded by now (decode() on one that never started would wait for ever).
    await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 8000 }).catch(() => {});
    const broken = await page.evaluate(() => [...document.images].filter((i) => !i.complete || !(i.naturalWidth > 0)).map((i) => i.currentSrc || i.src));
    if (broken.length) throw new Error(`${where}: images not loaded: ${broken.join(", ")}`);
    let read = page;
    // axe scrolls while it reads; the two scroll-driven openings replace a caption as it does, so read those at rest.
    if (await page.locator(`[data-signature="${id}"][data-state="building"], [data-signature="${id}"][data-state="cooking"]`).count()) {
      const still = await openPage(browser, url, { width, height: width > 600 ? 800 : 844, colorScheme, reducedMotion: true });
      await still.page.waitForFunction(() => document.querySelector("[data-signature]").dataset.state === "rest", null, { timeout: 4000 });
      await still.page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await still.page.waitForTimeout(600);
      read = still.page;
    }
    try {
      await runAxe(read);
    } catch (e) {
      throw new Error(`${where}: ${e.message}`);
    }
    assertNoErrors(errors);
  };
  await Promise.all([pass(1280, "light"), pass(390, "light"), pass(1280, "dark"), pass(390, "dark")]);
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

/* ---- What each example does when it is used (motion on), and how it rests when motion is off ---- */

const expect = (ok, message) => {
  if (!ok) throw new Error(message);
};
const progress = (page, sel) => page.evaluate((q) => Number(getComputedStyle(document.querySelector(q)).getPropertyValue("--p") || 0), sel);
async function scrollStage(page, sel, share) {
  await page.evaluate(
    ([q, s]) => {
      const el = document.querySelector(q);
      const r = el.getBoundingClientRect();
      window.scrollTo({ top: r.top + scrollY + (r.height - innerHeight) * s, behavior: "instant" });
    },
    [sel, share],
  );
  await page.waitForTimeout(400);
}

const USE = {
  /** Lights switch off and on again. */
  barbershop: async (page) => {
    const sw = page.locator('[data-signature="barbershop"] [role="switch"]');
    await page.waitForFunction(() => document.querySelector("[data-signature]").dataset.state === "rest", null, { timeout: 8000 });
    await sw.click();
    expect((await sw.getAttribute("aria-checked")) === "false", "the light switch does not turn the shop dark");
    await sw.click();
    expect((await sw.getAttribute("aria-checked")) === "true", "the light switch does not turn the lights back on");
  },
  /** Trying on a colour changes the photo and the button, and survives a language switch. */
  salon: async (page) => {
    await page.locator(".ml-shades button").nth(1).click();
    await page.waitForTimeout(1600);
    const read = () => page.evaluate(() => [...document.querySelectorAll(".ml-shades button")].findIndex((b) => b.getAttribute("aria-pressed") === "true"));
    expect((await read()) === 1, "pressing Copper does not wear Copper");
    await page.locator('[data-lang="es"]').click();
    await page.waitForFunction(() => document.documentElement.lang === "es");
    await page.waitForTimeout(4500); // longer than the automatic tour's first step
    expect((await read()) === 1, "the colour the visitor picked did not last");
    // A service with "&" in its name must arrive in the booking as itself.
    await page.locator(".ml-prices [data-book]").first().click();
    const drawer = page.getByRole("dialog");
    await drawer.getByRole("button", { name: "Atrás" }).click();
    expect((await drawer.locator('[aria-pressed="true"]').first().innerText()).includes("Corte y peinado"), "booking Cut & style opens another service");
  },
  beauty: async (page) => {
    await page.waitForTimeout(3400);
    const open = await page.evaluate(() => document.querySelector(".vr-hero .vr-curtain span").getBoundingClientRect().width / innerWidth);
    expect(open < 0.1, `the curtain is still drawn (${Math.round(open * 100)}% of the screen per side)`);
    await page.locator(".vr-levels button").nth(2).click();
    expect((await page.locator('.vr-eyes img[data-on="true"]').count()) === 3, "Soft volume does not show the full lash set");
  },
  /** Scrolling cooks the steak; the doneness picker changes what gets ordered. */
  restaurant: async (page) => {
    await scrollStage(page, '[data-signature="restaurant"]', 1);
    expect((await progress(page, '[data-signature="restaurant"]')) > 0.97, "scrolling through does not finish the steak");
    const well = page.locator('#cut [aria-pressed], [aria-pressed]').last();
    await well.click();
    expect((await well.getAttribute("aria-pressed")) === "true", "picking a doneness does nothing");
  },
  contractor: async (page) => {
    await scrollStage(page, '[data-signature="contractor"]', 1);
    expect((await progress(page, '[data-signature="contractor"]')) > 0.97, "scrolling through does not finish the kitchen");
  },
  /** The house lights up by itself, the switch works, and the slider answers mouse, wheel and keys. */
  service: async (page) => {
    await page.waitForFunction(() => document.querySelector(".bl").dataset.power === "true", null, { timeout: 8000 });
    const sw = page.locator('[data-signature="service"] [role="switch"]');
    await sw.click();
    expect((await page.locator(".bl").getAttribute("data-power")) === "false", "the switch does not cut the power");
    await sw.click();
    await sliderWorks(page, 50);
  },
  foodtruck: async (page) => {
    await page.waitForFunction(() => document.querySelector("[data-signature]").dataset.state === "rest", null, { timeout: 12000 });
  },
  auto: async (page) => {
    await page.waitForFunction(() => document.querySelector("[data-signature]").dataset.state === "rest", null, { timeout: 12000 });
    const part = page.locator('[data-signature="auto"] button[data-verdict]').first();
    await part.click();
    expect((await part.getAttribute("aria-pressed")) === "true", "a part on the car does not open");
  },
};

/**
 * The before/after slider: a mouse drag from 50% to 80% lands at 78-82, the wheel over it still scrolls the
 * page, and the keyboard works (ArrowRight +5, Home 0, End 100).
 */
async function sliderWorks(page, start) {
  const slider = page.locator('[role="slider"]').first();
  await slider.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector("figure[data-state]")?.dataset.state === "rest", null, { timeout: 6000 });
  const now = async () => Number(await slider.getAttribute("aria-valuenow"));
  for (const attr of ["aria-valuemin", "aria-valuemax", "aria-valuetext"]) expect((await slider.getAttribute(attr)) != null, `slider: missing ${attr}`);
  expect((await now()) === start, `slider: expected to start at ${start}, got ${await now()}`);
  const frame = await page.locator("[data-frame]").first().boundingBox();
  const y = frame.y + frame.height / 2;
  await page.mouse.move(frame.x + frame.width * 0.5, y);
  await page.mouse.down();
  for (let i = 1; i <= 10; i++) await page.mouse.move(frame.x + frame.width * (0.5 + 0.03 * i), y);
  await page.mouse.up();
  const dragged = await now();
  expect(dragged >= 78 && dragged <= 82, `slider: drag 50% -> 80% gave ${dragged}`);
  const before = await page.evaluate(() => scrollY);
  await page.mouse.move(frame.x + frame.width * 0.3, y);
  await page.mouse.wheel(0, 300);
  await page.waitForTimeout(500);
  expect((await page.evaluate(() => scrollY)) - before > 150, "slider: the wheel over it does not scroll the page");
  await slider.focus();
  for (const [key, want] of [["Home", 0], ["ArrowRight", 5], ["End", 100], ["ArrowLeft", 95]]) {
    await page.keyboard.press(key);
    expect((await now()) === want, `slider: ${key} gave ${await now()}, expected ${want}`);
  }
}

/** With motion off nothing waits for the visitor: the last frame of each opening is simply there. */
const REST = {
  beauty: async (page) => {
    const w = await page.evaluate(() => document.querySelector(".vr-hero .vr-curtain span").getBoundingClientRect().width / innerWidth);
    expect(w < 0.1, "reduced motion: the curtain hides the room");
  },
  service: async (page) => {
    expect((await page.locator(".bl").getAttribute("data-power")) === "true", "reduced motion: the house is dark");
    expect((await page.locator('[role="slider"]').getAttribute("aria-valuenow")) === "50", "reduced motion: the slider is not half way");
  },
  restaurant: (page) => stageIsShort(page, "restaurant"),
  contractor: (page) => stageIsShort(page, "contractor"),
};
async function stageIsShort(page, id) {
  const r = await page.evaluate((q) => document.querySelector(q).getBoundingClientRect().height / innerHeight, `[data-signature="${id}"]`);
  expect(r < 1.6, `reduced motion: the opening still takes ${r.toFixed(1)} screens of scrolling`);
}

async function fullDemo({ browser, base }, id) {
  await demoCheck(browser, base, id, { restCheck: REST[id] });
  const { page, errors } = await openPage(browser, `${base}/work/${id}/`, { width: 1280, height: 800 });
  await USE[id](page);
  assertNoErrors(errors);
  await anchorsLand(browser, base, id);
}

/**
 * A header nav link lands its section right below the sticky header (the site-wide
 * scroll-padding-top must not add to the section's own scroll-margin-top). Ribbon shown and hidden.
 */
async function anchorsLand(browser, base, id) {
  for (const query of ["", "?capture=1"]) {
    const { page, errors } = await openPage(browser, `${base}/work/${id}/${query}`, { width: 1280, height: 800, reducedMotion: true });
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
    if (!xml.includes("/work/") && !xml.includes("/work</loc>")) throw new Error("/sitemap.xml is missing /work/");
    if (!xml.includes("/demo")) throw new Error("/sitemap.xml is missing /demo");
    if (!xml.includes("hreflang=\"x-default\"") && !xml.includes("x-default")) throw new Error("/sitemap.xml is missing x-default");
  },
  "robots-llms": async ({ base }) => {
    const robots = await fetch(`${base}/robots.txt`);
    if (robots.status !== 200) throw new Error(`/robots.txt returned ${robots.status}`);
    const txt = await robots.text();
    for (const bot of ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Google-Extended", "Applebot-Extended"]) {
      if (!txt.includes(bot)) throw new Error(`/robots.txt does not name ${bot}`);
    }
    if (!txt.toLowerCase().includes("sitemap:")) throw new Error("/robots.txt does not point to the sitemap");
    for (const path of ["/llms.txt", "/llms-full.txt"]) {
      const r = await fetch(`${base}${path}`);
      if (r.status !== 200) throw new Error(`${path} returned ${r.status}`);
      const body = await r.text();
      if (!body.includes("Serma") || !body.includes("$149")) throw new Error(`${path} is missing core facts`);
    }
  },
  "jsonld-pages": async ({ browser, base }) => {
    const paths = ["/", "/es/", "/solutions/website/", "/es/who-we-serve/barbershops-salons/", "/pricing/", "/about/"];
    for (const path of paths) {
      const { page } = await openPage(browser, base + path);
      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      if (!blocks.length) throw new Error(`${path}: no JSON-LD`);
      const parsed = blocks.map((b) => JSON.parse(b));
      const flat = JSON.stringify(parsed);
      if (/aggregateRating|reviewCount|"@type":"Review"/.test(flat)) throw new Error(`${path}: JSON-LD has ratings or reviews`);
      if (!flat.includes("ProfessionalService") && !flat.includes("Organization")) throw new Error(`${path}: missing Organization/ProfessionalService`);
      if (path !== "/" && path !== "/es/" && !flat.includes("BreadcrumbList")) throw new Error(`${path}: missing BreadcrumbList`);
      if ((path.includes("solutions/website") || path.includes("barbershops") || path === "/" || path === "/pricing/") && !flat.includes("FAQPage"))
        throw new Error(`${path}: missing FAQPage`);
      if (path.includes("solutions/website") && !flat.includes('"Service"') && !flat.includes('"@type":"Service"'))
        throw new Error(`${path}: missing Service`);
      await page.context().close();
    }
  },
  ...Object.fromEntries(Object.keys(USE).map((id) => [`demo:${id}`, (ctx) => fullDemo(ctx, id)])),
  // ---- DemoShell checks ----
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
  // Choices from a booking that was closed never turn up in the next one.
  "shell-booking-fresh": async ({ browser, base }) => {
    const { page, errors } = await openPage(browser, `${base}/work/barbershop/`);
    const dialog = page.getByRole("dialog", { name: "Book a chair" });
    const shut = async () => {
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden", timeout: 5000 });
    };
    const chosen = () => dialog.locator('[aria-pressed="true"]').allInnerTexts();
    const next = () => dialog.getByRole("button", { name: "Continue" }).click();
    const walk = async () => {
      const seen = await chosen();
      await next();
      return [...seen, ...(await chosen())].join(" | ");
    };
    const cut = page.locator("#cuts li button").first();
    await cut.click();
    const first = await walk();
    await dialog.getByRole("button", { name: "Back" }).click();
    await dialog.locator("[aria-pressed]").last().click();
    await next();
    await dialog.locator("[aria-pressed]").nth(3).click();
    await dialog.locator("[aria-pressed]").last().click();
    const picked = (await chosen()).join(" | ");
    if (first.includes(picked)) throw new Error("the check did not change the day and time");
    await shut();
    await cut.click();
    const again = await walk();
    if (again !== first) throw new Error(`a cut booked after a closed booking starts on "${again}", not "${first}"`);
    await shut();
    await page.locator("[data-book]").first().click();
    const service = (await chosen()).join();
    const top = (await dialog.locator("[aria-pressed]").first().innerText()).trim();
    if (service.trim() !== top) throw new Error(`"Book a chair" starts on "${service}", not "${top}"`);
    assertNoErrors(errors);

    const quote = await openPage(browser, `${base}/work/contractor/`);
    const sheet = quote.page.getByRole("dialog").last();
    const open = quote.page.locator("[data-book]").first();
    await open.click();
    await sheet.locator("[aria-pressed]").last().click();
    await quote.page.keyboard.press("Escape");
    await sheet.waitFor({ state: "hidden", timeout: 5000 });
    await open.click();
    if ((await sheet.locator("[aria-pressed]").first().getAttribute("aria-pressed")) !== "true") throw new Error("the quote form kept the job from a closed request");
    assertNoErrors(quote.errors);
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
