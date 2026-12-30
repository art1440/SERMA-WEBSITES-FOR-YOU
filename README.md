# SermaWebDesign

Bilingual (English and Spanish) marketing site for local businesses. The live site is [sermawebdesign.com](https://sermawebdesign.com). English is `/`. Spanish is `/es/`, and that page is its own address so search engines can index it.

The home page (`/` and `/es/`) is the navy-and-beige gallery, in English and Spanish. `/preview` is the same page, left unindexed. Legal pages are `/privacy`, `/terms` and `/disclaimer`. A private lead dashboard lives at `/admin`. The interactive 5-service demo is `/demo` (`?lang=es` and `?industry=` work as before).

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 3.4 · Framer Motion · Lenis on the demo pages · Geist for the gallery, and the older self-hosted serif and sans for the legal pages · Lucide.

## Hosting (Netlify)

`netlify.toml` is what Netlify reads: build command `npm run build`, publish folder `out/`, Node 22, and `STATIC_EXPORT=true` so the build is a static site. The build writes the security headers (CSP, HSTS, and the rest) from `src/config/csp.ts` into `public/_headers`, which is copied into `out/`. Caching rules for `/admin`, `/media` and the share image stay in `netlify.toml`. The CRM function is `netlify/functions/crm.ts`. The demo loyalty APIs (`/api/qr-checkin`, `/api/staff-api`) are proxied by `netlify/functions/rewards-proxy.ts` for `demo-barbershop` and `demo-tacos` only.

Every push to `main` redeploys. The custom domain is managed in Netlify, not in this repo.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Check types with `npm run typecheck`. Production server: `npm run build` then `npm start`. The Netlify build is `STATIC_EXPORT=true npm run build`, which writes `out/`. Local `next dev` rewrites `/demo` onto `public/demo.html`; the loyalty APIs still need `netlify dev`.

## Environment variables

Set these in Netlify → Site configuration → Environment variables. See `.env.example`. Nothing in that file is public (`NEXT_PUBLIC_` is not used for secrets).

| Variable | Required | Purpose |
| --- | --- | --- |
| `SITE_URL` | Recommended | Canonical URL for social previews, e.g. `https://sermawebdesign.com`. |
| `CRM_PASSWORD` | For `/admin` | The password typed on the lead dashboard. |
| `CRM_SESSION_SECRET` | For `/admin` | 32+ random characters. Signs the sign-in cookie. |
| `NETLIFY_API_TOKEN` | For `/admin` | Lets the dashboard read form submissions. |

`NEXT_PUBLIC_DEPLOY_CONTEXT` is set from Netlify's `CONTEXT` at build time (`production`, `deploy-preview`, `branch-deploy`). Draft legal sections marked for review stay off the production site.

## The enquiry form

The only form is on the pricing section. It posts to Netlify's form list **enquiries** (the static definition Netlify detects is `public/__forms.html`; the fields must match). Required: name, business name, phone, and a tick saying they have read the Privacy Policy and the Terms and agree to be contacted. Optional: what you need, package, industry, and monthly or one-time payment. The page adds the date and time. A hidden field is only there to catch bots.

Submissions are stored by Netlify. `/admin` reads them and keeps a follow-up stage and a private note in Netlify Blobs. The success message says we will text or call within one business day. There is no mailing list. The Privacy Policy in `src/i18n/legal.ts` describes this in English and Spanish; it is a draft for the owner and a lawyer to review, not a finished legal opinion. Do not embed a third-party policy script. The CSP would block it.

## Language, cookies, motion

- **Language:** English at `/` is served with `lang="en"`. Spanish at `/es/` is served with `lang="es"` in the HTML itself. The choice lives in memory for the visit (no cookie, no local storage). The first visit to `/` follows the browser's language. The EN/ES switch moves between `/` and `/es` without a reload. A link from the Spanish page to a legal page adds `?lang=es`, so that fresh page stays in Spanish.
- **Theme and the work row:** light/dark and "already looked at the work" are session storage only, on the device, until the tab closes. They are not sent to us.
- **Cookies:** public pages set none. `/admin` sets one sign-in cookie (12 hours, only after we sign in). Visitors never get it.
- **No third parties:** fonts, images and video are on our domain. No analytics and no advertising pixels.
- **Motion:** the gallery home does not use the old WebGL hero. On phones the pinned scroll scenes rest in their finished layout, chrome is solid (no backdrop blur), and a thumb bar keeps Preview and Call one tap away. `prefers-reduced-motion` still skips the desktop scroll scenes.

## Lead CRM (`/admin/`)

A private dashboard for everything people send through the pricing form and the free-mockup pop-up (both post to the Netlify form **enquiries**). It shows every lead with a pipeline stage (New → Contacted → Mockup sent → Won / Lost), private notes, call / text / copy buttons, search, filters and a CSV export. It refreshes itself every minute.

- Page: `src/app/admin/page.tsx` → `src/components/crm/` (same Liquid Glass components and motion tokens as the site). `noindex`, not in the sitemap, `no-store`.
- API: `netlify/functions/crm.ts` at `/api/crm/*`. It reads submissions from the Netlify API and keeps stage + notes in Netlify Blobs (store `crm`). Same origin, so the CSP is unchanged.
- Sign-in: one password. The session is an HttpOnly, Secure, SameSite=Strict cookie scoped to `/api/crm`, valid 12 hours (strictly necessary, admin only: visitors never get it). 10 wrong tries per IP lock sign-in for 15 minutes.

**One-time setup** (Netlify → Site configuration → Environment variables, scope must include **Functions**):

| Variable | Value |
| --- | --- |
| `CRM_PASSWORD` | The password you will type on `/admin/`. Use a long one. |
| `CRM_SESSION_SECRET` | 32+ random characters, e.g. the output of `openssl rand -base64 48`. Changing it signs everyone out. |
| `NETLIFY_API_TOKEN` | A personal access token: Netlify → User settings → Applications → New access token. |

Then redeploy and open `https://<your-domain>/admin/`.

**Local preview:** `npm run dev` and open http://localhost:3000/admin. Without the Netlify function running, any password opens fictional sample leads so the layout can be worked on. `netlify dev` runs the real function locally.

## Interactive 5-service demo

`/demo` is the phone demo linked from the homepage (English and Spanish). It is the same walkthrough that used to live on the Rewards hub, now served from this site:

- `/demo` and `/demo/` — the 5-service demo (`public/demo.html`)
- `/loyalty/demo-barbershop` and `/loyalty/demo-tacos` — live customer cards
- `/staff/demo-barbershop` and `/staff/demo-tacos` — owner dashboards
- `/rewards/privacy` and `/rewards/terms` — Rewards & SMS legal pages (this site's `/privacy` and `/terms` are unchanged)

The demo fonts (Source Serif 4 and Source Sans 3) are self-hosted under `public/fonts/demo/` so the existing first-party CSP still holds. QR images encode `sermawebdesign.com` URLs. Check-in and staff API calls stay on this origin and are forwarded to the existing hub backend. Real client loyalty slugs are not served here.

## Demo sites

Six fictional client websites live under `/work/`, shown in the home page's **Our work** section (`#work`, after How It Works) and linked from the nav:

| Route | Business | Signature move |
| --- | --- | --- |
| `/work/barbershop/` | Ironside Barber Co. | `RazorCutHero` |
| `/work/salon/` | Maison Lumière | `ColourRibbon` |
| `/work/beauty/` | Velvet Room | `MaskWindows` |
| `/work/restaurant/` | Ember & Oak | `MenuPlating` |
| `/work/contractor/` | Trueframe Builders | `BlueprintHero` |
| `/work/service/` | Brightline Home | `BeforeAfterSlider` |

Every demo is `noindex, nofollow` and is left out of `sitemap.xml`; `robots.txt` is unchanged. `?lang=es` opens a demo in Spanish.

**How they are built**

- `src/app/work/<id>/page.tsx` — the route: its fonts (`src/app/work/fonts.ts`, self-hosted, OFL licences beside the files), metadata (`demo-metadata.ts`) and the page wrapped in `DemoShell`.
- `src/components/work/DemoShell.tsx` — shared chrome: the "Demo site by Serma" ribbon with the EN/ES switch and the "Back to Serma" link (to `/#work` or `/es/#work`), plus the live booking, order and quote drawers every `[data-book]` button opens. `?capture=1` hides the ribbon for screenshots.
- `src/components/work/demos/<Name>Demo.tsx` — each page's layout. All user-facing copy (EN + formal-*usted* ES) and image records live in `src/data/demos/<id>.ts`; `src/data/demos/index.ts` holds the gallery records (business, tag, accent, shot paths and heights).
- `src/data/demos/chrome.ts` and `src/components/work/kit/` — the shared nav height, sticky offset and fade-and-rise. A new demo adds a row to `demoChrome` and keeps its own colours and sections. The motion devices below are the same kit every demo already uses.
- `src/components/work/signatures/` — one bespoke scroll/drag interaction per demo (table above). Each marks itself with `data-signature="<id>"` and `data-state` (`rest` when settled; reduced motion always shows the rest state).
- The gallery itself is `src/components/sections/work/` (`WorkGallery`, `WorkCard`, `WorkPreview`).

**Motion kit** (`src/components/work/motion/`, shared by all six demos)

| Device | What it does |
| --- | --- |
| `SmoothScroll` | Lenis wheel smoothing + anchor links that glide to their section and move focus there. Mounted by `DemoShell`; touch and keyboard stay native. |
| `RevealImage` | Clip-path wipe (from any edge or the centre) while the photo settles from a zoom, then drifts inside its frame. |
| `TextReveal` | Masked word or line entrance for headings; transform only, so text is never semi-transparent. |
| `Parallax` | A depth plane: content travels at its own rate (plus optional x / rotate / scale) for layered heroes and collages. |
| `StickyStory` | Desktop: the photo frame pins while steps scroll past and each step wipes its photo in. Phones: a plain stacked sequence. |
| `HorizontalGallery` | Desktop: the section pins and vertical scroll walks a row of cards sideways. Phones: a native, focusable snap scroller. |
| `ExpandImage` | A framed photo opens to full bleed while pinned, then short overlay copy rises in over a local scrim. |
| `ScrollMarquee` | A row that moves only while the page scrolls (no autoplay, so no pause control needed); optional speed skew for type. |
| `HoverPreview` | Cursor-following photo preview for price lists and menus (mouse / trackpad only, decorative). |
| `Magnetic`, `RollText`, `ScrollProgress` | Primary-button pull, rolling labels, and a hairline progress bar in the sticky header. CSS helpers `demo-zoom` and `demo-underline` live in `globals.css`. |

Rules the kit enforces: only `transform`, `opacity` and `clip-path` are animated; every device reads `useDemoStill()` and renders its final, unpinned state under reduced motion, the Pause switch, or `?capture=1` (so gallery screenshots show the whole page); pinned and hover devices are desktop / fine-pointer only, and only one layout variant is ever in the DOM, so no lazy image waits in a hidden branch.

**Re-capturing the gallery screenshots**

```bash
npm run build
npm run capture:work -- --version v5            # desktop WebP (1280×800, + 640 px copies) and mobile JPEG (390×844 @2x), EN + ES
npm run capture:work -- --version v5 --only mobile   # or --only desktop: one set
npm run capture:work -- --version v5 --overwrite     # only for a version that has never been deployed
```

Needs `python3` with Pillow (WebP and JPEG). Desktop shots are WebP. Phone shots are full-page and taller than WebP allows, so they stay JPEG. The gallery currently uses **v4**. `/media` is served immutable for a year, so **never overwrite a deployed version**: capture a new one (`--version v5`), then point the shot paths in `src/data/demos/index.ts` at the same version and update its `SHOT_HEIGHT` / `MOBILE_HEIGHT` tables from the new files.

Image provenance: see [Media provenance](#media-provenance) below.

**Verify suite** (`scripts/verify-work.mjs`; needs a prior `npm run build` and a global Playwright; it starts `next start` on port 3123, and every check also fails on any console error, page error or CSP violation):

```bash
npm run verify:work <check...>
```

Checks: `home-smoke`, `home-wiring` (nav link and tab, section order, Spanish label and shots), `sitemap-clean`, `home-axe-full` (whole home page scrolled through, EN + ES, light + dark, no axe rule disabled), `gallery-desktop`, `gallery-reduced`, `gallery-phone`, `gallery-phone-paused`, `demo:barbershop`, `demo:salon`, `demo:beauty`, `demo:restaurant`, `demo:contractor`, `demo:service`, `shell-lang`, `shell-booking`, `shell-capture`, `shell-noindex`. Full run:

```bash
npm run typecheck && npm run build && npm run verify:work home-smoke home-wiring sitemap-clean home-axe-full \
  shell-lang shell-booking shell-capture shell-noindex demo:barbershop demo:salon demo:beauty demo:restaurant \
  demo:contractor demo:service gallery-desktop gallery-reduced gallery-phone gallery-phone-paused
```

## Media provenance

All video loops in `public/media/` were generated with Higgsfield (Kling 3.0 Pro, silent, 1080p source) for this project, then re-encoded as seamless WebM + MP4 loops with posters (~7 MB total). They are illustrative renderings; they do not depict real client businesses (also stated on `/disclaimer`).

The original demo-site photos in `public/media/work/` are AI-generated (Higgsfield, GPT Image 2.6) for this project and depict no real businesses or clients: barbershop `fade`, `interior`, `razor`; salon `colour`, `hero`, `interior`; beauty `brows`, `facial`, `lashes`; restaurant `flatbread`, `hero`, `room`, `steak`; contractor `addition`, `deck`, `kitchen`; service `before`, `after`.

The additional demo photos come from [Unsplash](https://unsplash.com/) (Unsplash License: free to use, no permission needed), downloaded through the Unsplash connector, re-encoded to WebP and self-hosted (the CSP allows no third-party images). Each demo credits its photographers in its footer (`photoCredits` in `src/data/demos/<id>.ts`). They are stock photos of other places and people, used to illustrate fictional businesses; a few were cropped or retouched to remove visible brand names. Each demo's hero photo is a full-width landscape photo served at 640, 1600 and 2560 px (`heroImage`, `HeroBackdrop`).

To add another photo: download it into its own scratch folder, then

```bash
python3 -I scripts/import-photo.py path/to/photo.jpg public/media/work/<id> <name> --crop 4:5 --grade warm
```

which writes `<name>-v1.webp` (long edge 1600) and `<name>-v1-640.webp` and prints the width and height for `demoImage(...)`. `python3 -I scripts/import-photo.py contact sheet.jpg a.jpg b.jpg ...` builds a labelled contact sheet for choosing between candidates.
