// Writes public/_headers from src/config/csp.ts so Netlify and the server build
// cannot drift. Run by `npm run build` before `next build` (static export copies public/ into out/).
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { netlifyHeadersDocument } from "../src/config/csp.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const target = join(root, "public", "_headers");
writeFileSync(target, netlifyHeadersDocument());
console.log(`wrote ${target}`);
