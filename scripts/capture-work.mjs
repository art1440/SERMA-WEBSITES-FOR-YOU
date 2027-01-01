// Captures full-page gallery screenshots of every demo.
//   npm run capture:work [-- --version v2] [-- --overwrite] [-- --only desktop|mobile|share|story] [-- --id barbershop]   (or SHOT_VERSION=v2)
// Two sets per demo and locale, and one link-preview picture per demo:
//   desktop: 1280×800 viewport, DPR 1 -> shot-<locale>-<v>.webp (+ a 640 px WebP copy, the gallery cards)
//   mobile:  390×844 viewport, DPR 2  -> shot-<locale>-mobile-<v>.jpg (780 px wide, the phone preview)
//   share:   1200×630 viewport, English -> share-<v>.jpg, the site's own opening screen (src/app/(en)/work/demo-metadata.ts)
// Desktop shots are WebP (they fit the format). Phone shots are full-page and taller than WebP allows
// (16383 px), so they stay JPEG, encoded smaller than the old v3 files.
//   story:   390×845 viewport -> barbershop/phone-<locale>-<v>.webp, 600×1300, the phone in the home page's story
// The overwrite guard is per set: `--only mobile` adds the mobile files while the desktop ones exist.
// Requires a prior `npm run build`, plus python3 with Pillow (WebP/JPEG encoding and the 640 px copies).
// Starts `next start` on PORT and always kills it.
//
// VERSIONING: /media is served immutable for a year. NEVER overwrite a deployed
// version. To change the images, bump the version (--version v2) and update the
// SHOT_VERSION in src/data/demos/index.ts to the same version. --overwrite is only
// for versions that have not been deployed yet.
import { createRequire } from "node:module";
import { spawn, execFileSync } from "node:child_process";
import net from "node:net";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = 3124;
const BASE = `http://localhost:${PORT}`;
const ALL = ["barbershop", "foodtruck", "auto", "restaurant", "contractor", "service", "salon", "beauty"];
const LOCALES = ["en", "es"];
const argv = process.argv.slice(2);
const OVERWRITE = argv.includes("--overwrite");
const oi = argv.indexOf("--only");
const ONLY = oi >= 0 ? argv[oi + 1] : null;
if (ONLY && !["desktop", "mobile", "share", "story"].includes(ONLY)) {
  console.error(`invalid --only "${ONLY}" (expected desktop, mobile, share or story)`);
  process.exit(1);
}
// --id limits the run, and the overwrite guard, to one demo.
const ii = argv.indexOf("--id");
const IDS = ii >= 0 ? ALL.filter((id) => id === argv[ii + 1]) : ALL;
if (!IDS.length) {
  console.error(`invalid --id "${argv[ii + 1]}" (expected one of ${ALL.join(", ")})`);
  process.exit(1);
}
const SETS = ONLY ? [ONLY] : ["desktop", "mobile", "share", "story"];
const idsFor = (set) => (set === "story" ? IDS.filter((id) => id === "barbershop") : IDS);
/** A Thursday in business hours for each, so no example is pictured with its doors closed. */
const EVENING = new Set(["foodtruck", "restaurant"]);
const clockFor = (id) => new Date(`2027-01-07T${EVENING.has(id) ? "18:15" : "14:11"}:00-06:00`);
const localesFor = (set) => (set === "share" ? ["en"] : LOCALES);
const vi = argv.indexOf("--version");
const VERSION = (vi >= 0 ? argv[vi + 1] : process.env.SHOT_VERSION) || "v1";
if (!/^v\d+$/.test(VERSION)) {
  console.error(`invalid version "${VERSION}" (expected e.g. v2)`);
  process.exit(1);
}
/** Output files of one capture set for one demo + locale. */
const filesFor = (set, l) =>
  set === "story" ? [`phone-${l}-${VERSION}.webp`] : set === "share" ? [`share-${VERSION}.jpg`] : set === "mobile" ? [`shot-${l}-mobile-${VERSION}.jpg`] : [`shot-${l}-${VERSION}.webp`, `shot-${l}-${VERSION}-640.webp`];
const targets = SETS.flatMap((set) =>
  idsFor(set).flatMap((id) => localesFor(set).flatMap((l) => filesFor(set, l).map((f) => path.join(ROOT, "public/media/work", id, f)))));
const existing = targets.filter((f) => fs.existsSync(f));
if (existing.length && !OVERWRITE) {
  console.error(
    `Refusing to run: ${existing.length} target file(s) for ${VERSION} already exist (e.g. ${path.relative(ROOT, existing[0])}).\n` +
      `/media is served immutable; never overwrite a deployed version. Use --version v<next> and update src/data/demos/index.ts,\n` +
      `or pass --overwrite only if ${VERSION} has NOT been deployed yet. (--only desktop|mobile limits the run, and this check, to one set.)`);
  process.exit(1);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function portOpen() {
  return new Promise((resolve) => {
    const s = net.connect(PORT, "127.0.0.1");
    s.on("connect", () => (s.destroy(), resolve(true)));
    s.on("error", () => resolve(false));
  });
}

let server = null;
function stop() {
  if (server && !server.killed) {
    try { process.kill(-server.pid, "SIGTERM"); } catch { try { server.kill("SIGTERM"); } catch {} }
  }
}
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => { stop(); process.exit(1); });
process.on("exit", stop);

async function startServer() {
  if (await portOpen()) throw new Error(`port ${PORT} already in use`);
  server = spawn("npx", ["next", "start", "-p", String(PORT)], { cwd: ROOT, stdio: "ignore", detached: true });
  for (let i = 0; i < 120; i++) {
    if (await portOpen()) return;
    await sleep(500);
  }
  throw new Error("server did not start");
}

function resize(src, dst) {
  execFileSync("python3", ["-c",
    "import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert('RGB')\nw=640\nh=round(im.height*w/im.width)\nim.resize((w,h),Image.LANCZOS).save(sys.argv[2],'WEBP',quality=80,method=6)",
    src, dst]);
}

/** python: <png> <out> <fmt> <q0> <qMin> <budget> -> "q bytes width height" (one encode, quality stepped down to fit). */
const ENCODE = [
  "import io, sys",
  "from PIL import Image",
  "src, dst, fmt, q, qmin, budget = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5]), int(sys.argv[6])",
  "im = Image.open(src).convert('RGB')",
  "while True:",
  "    buf = io.BytesIO()",
  "    if fmt == 'WEBP':",
  "        im.save(buf, 'WEBP', quality=q, method=6)",
  "    else:",
  "        im.save(buf, 'JPEG', quality=q, optimize=True, progressive=True)",
  "    if buf.tell() <= budget or q <= qmin: break",
  "    q -= 4",
  "open(dst, 'wb').write(buf.getvalue())",
  "print(q, buf.tell(), im.width, im.height)",
].join("\n");

/** Per set: viewport, pixel ratio, encode format, quality ladder and size budget. */
const SET_OPTS = {
  desktop: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, format: "WEBP", q0: 80, qMin: 68, budget: 750 * 1024 },
  // Phone shots are taller than WebP's 16383 px limit, so they stay JPEG. Budget is under the old ~1.2 MB files.
  share: { viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, format: "JPEG", q0: 86, qMin: 70, budget: 280 * 1024, firstScreen: true },
  story: { viewport: { width: 390, height: 845 }, deviceScaleFactor: 600 / 390, isMobile: true, hasTouch: true, format: "WEBP", q0: 82, qMin: 70, budget: 120 * 1024, firstScreen: true },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, format: "JPEG", q0: 74, qMin: 56, budget: 1000 * 1024 },
};

async function capture(browser, id, locale, set) {
  const o = SET_OPTS[set];
  const context = await browser.newContext({
    viewport: o.viewport, deviceScaleFactor: o.deviceScaleFactor, isMobile: o.isMobile, hasTouch: o.hasTouch,
    colorScheme: "light", reducedMotion: "no-preference", timezoneId: "America/Chicago",
  });
  await context.clock.setFixedTime(clockFor(id));
  const page = await context.newPage();
  try {
    await page.goto(`${BASE}/work/${id}/?capture=1&lang=${locale}`, { waitUntil: "networkidle" });
    await page.waitForFunction(
      (l) => document.querySelector('[data-demo][data-capture="true"]') && !document.querySelector('[data-demo-ribbon]') && document.documentElement.lang === l,
      locale, { timeout: 15000 });
    // No scrollbar (or its reserved gutter) in the shot: the gallery shows the page edge to edge.
    await page.addStyleTag({
      content: "html,body{scrollbar-width:none!important;scrollbar-gutter:auto!important}::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}",
    });
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= height + 400; y += 400) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await sleep(150);
    }
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await sleep(300);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 15000 });
    await page.waitForSelector('[data-signature][data-state="rest"]', { state: "attached", timeout: 8000 });
    await sleep(1500);
    const dir = path.join(ROOT, "public/media/work", id);
    fs.mkdirSync(dir, { recursive: true });
    const [name, smallName] = filesFor(set, locale);
    const full = path.join(dir, name);
    // Lossless capture first, then a single JPEG encode whose quality steps down until the
    // file fits the budget (re-screenshotting at each quality re-encoded every attempt).
    const png = `${full}.tmp.png`;
    await page.screenshot({ path: png, fullPage: !o.firstScreen, type: "png" });
    const out = execFileSync("python3", ["-c", ENCODE, png, full, o.format, String(o.q0), String(o.qMin), String(Math.round(o.budget))]).toString().trim();
    fs.rmSync(png, { force: true });
    const [q, size, w, h] = out.split(" ").map(Number);
    if (q !== o.q0) console.log(`NOTE ${id}/${locale}/${set}: quality lowered to ${q} (${Math.round(size / 1024)} KB)`);
    if (size > o.budget) console.log(`WARN ${id}/${locale}/${set}: ${Math.round(size / 1024)} KB is over budget at the minimum quality`);
    if (smallName) resize(full, path.join(dir, smallName));
    console.log(`ok ${id} ${locale} ${set} q${q} ${Math.round(size / 1024)}KB ${w} ${h}`);
    ((HEIGHTS[set] ??= {})[id] ??= {})[locale] = h;
  } finally {
    await context.close();
  }
}

/** Captured pixel heights, printed at the end as literals for SHOT_HEIGHT / MOBILE_HEIGHT in src/data/demos/index.ts. */
const HEIGHTS = {};
function printHeights() {
  const names = { desktop: "SHOT_HEIGHT", mobile: "MOBILE_HEIGHT" };
  for (const set of Object.keys(HEIGHTS)) {
    if (!names[set]) continue;
    console.log(`\n${names[set]} (paste into src/data/demos/index.ts):`);
    for (const id of IDS) {
      const h = HEIGHTS[set][id];
      console.log(`  ${id}: { en: ${h.en}, es: ${h.es} },`);
    }
  }
}

let browser;
try {
  await startServer();
  browser = await chromium.launch();
  // Four at a time: a page spends most of its capture waiting for its own scroll and photos.
  const jobs = SETS.flatMap((set) => idsFor(set).flatMap((id) => localesFor(set).map((locale) => [id, locale, set])));
  const worker = async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await capture(browser, ...job);
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  printHeights();
  console.log(`Done. Reminder: SHOT_VERSION in src/data/demos/index.ts must be ${VERSION}.`);
} catch (e) {
  console.error(e);
  process.exitCode = 1;
} finally {
  if (browser) await browser.close().catch(() => {});
  stop();
}
