// Static export names the generated share image with a suffix when it lives in a
// route group. Copy it to /opengraph-image, and point the pages at that stable URL.
import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "out");
if (!existsSync(out)) process.exit(0);
const generated = readdirSync(out).find((name) => name.startsWith("opengraph-image-"));
if (!generated) process.exit(0);
copyFileSync(join(out, generated), join(out, "opengraph-image"));

// Don't let the optional query swallow the backslash that escapes a quote in the
// React flight payload (`.../opengraph-image-hash?...\""`). Eating it makes the
// inline script invalid and the page never hydrates.
const hashed = new RegExp(`/${generated}(\\?[^"'\\\\\\s]*)?`, "g");
let pages = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      walk(full);
      continue;
    }
    if (!name.endsWith(".html")) continue;
    const html = readFileSync(full, "utf8");
    if (!hashed.test(html)) {
      hashed.lastIndex = 0;
      continue;
    }
    hashed.lastIndex = 0;
    writeFileSync(full, html.replace(hashed, "/opengraph-image"));
    pages += 1;
  }
}
walk(out);
console.log(`copied out/${generated} -> out/opengraph-image and rewrote ${pages} page(s)`);
