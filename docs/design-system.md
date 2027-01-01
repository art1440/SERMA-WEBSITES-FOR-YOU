# Serma design system

The main site (`src/app/(site-en)`, `src/app/(site-es)`). Source of truth: `src/styles/site.css`.

**The idea.** An owner with both hands full, and the phone answered anyway. The page is built like a well-run company's paperwork: concrete grey, ink rules, one blue. The pictures and the working phone carry the warmth.

**Colour.** Ink `#11151A`, ground `#E9EDF1`, panel `#F7F9FB`, cobalt `#0A4BCB`. Cobalt means "Serma has it handled": the main button, the sections where a system is doing its job, the shirt or awning in each photo. Vermilion `#E8471C` appears only where a call is missed. No purple, no gradients on text, no gold, no pure white page.

**Type.** Archivo in one variable file. Headlines run wide (112%) at weight 600 to 620 with tight tracking, never past -0.04em; body is 17px at normal width. Prices and counts use tabular figures. No label above headings, no capitals for style, no single italic word.

**Layout.** 90rem container, ruled lists instead of icon cards, one column rhythm (`--sec`, `--gap`, `--gut`). Corners are 5px.

**Motion.** Every movement explains something.

| Moment | What it says |
| --- | --- |
| Hero stage | Four trades take turns; the bar above each is the clock; the phone answers while the owner works |
| Opening statement | Words darken as they are read |
| Missed-call calculator | The number rolls as the sliders move |
| One customer, seven systems | The phone and the time of day change as each step passes |
| Shop shutter (About) | Opens as it scrolls in |
| Price comparison | Two invoices print line by line |

Rules: `--out` for arrivals, `--inout` for movement on screen; controls answer in under 300ms; only transform, opacity and clip-path move; nothing animates from the keyboard; hover effects need a real pointer; loops pause off screen; reduced motion keeps the state and drops the travel; hidden start states exist only under `.js`.

**Copy.** Results, not technology. Short sentences. Spanish is written, not translated: formal *usted* for the owner, *tú* in example texts to customers. Examples are labelled "Example". No invented numbers, reviews or clients.

---

# Older system: `/admin` and the archived home page

Everything below describes the earlier "Liquid Glass" look. It still applies to `/admin` and to the archived components in `src/components/legacy`, `sections` and `chapters`. Do not use it on the main site.

The site's visual language: warm brand colours (ink · bone · signal orange) seen through
translucent, light-catching **glass** surfaces that float over soft **ambient light fields**
and the 3D engine. Modern, calm, tactile. Motion stays on the GPU (transform/opacity only).

Source of truth: `src/app/globals.css` (materials, buttons, chips, fallbacks),
`tailwind.config.ts` (tokens), `src/components/ui/AmbientField.tsx`, `src/components/ui/GlassSheen.tsx`,
`src/lib/motion.ts` (motion tokens).

---

## 0. Theme: dark-first, aqua accent

- The whole site is dark (ink `#0D0D0B`). There are no light surfaces: use `glass-dark`, `chip-dark`, `btn-line-dark`, and bone / ash text. Never use `muted` on dark.
- **Accent = aqua** (`aqua` #3DDBC9, `aqua-deep` #12A594, `aqua-glow` #7FF2E3), used for primary CTAs, focus rings, active states, fills, rails, rings and glows.
  - aqua on ink is 11.3:1, ink on aqua is 11.3:1, and aqua-deep on ink is 6.3:1.
  - **Signal orange** is a small secondary accent, for alert or problem states only: missed call, the "New" badge, and the "website that waits" side of the comparison.
- Buttons come in two sizes only: `.btn` (50px, in-page CTAs) and `.btn btn-sm` (44px, for nav, footer, legal and utility use). The primary button is `btn-aqua`.
- Section labels: always `<SectionHeader>` or `<SectionChip index label />` (number · aqua dot · label).
- **Backdrop:** `<Stage>` = ink base → `<LightThreads>` (a page-wide aqua strand bundle, a single shader at reduced resolution, dimmed over the reading column, stopped by Pause) → films → 3D engine. `AmbientField` is a translucent ink wash, so the threads glow faintly through opaque sections.
- The hero shows the product working via `HeroFlowCard`, captioned as an illustration (FTC).

## 1. Materials

| Class | Use | Notes |
|---|---|---|
| `glass` | Light frosted glass (real backdrop blur) | Nav, chips, small/medium panels over *detailed* backdrops (3D, video, photos) |
| `glass-dark` | Dark frosted glass (real backdrop blur) | Same, on dark sections |
| `+ glass-flat` | Same look, **no blur** (cheap) | Large surfaces; anything inside a 3D transform; surfaces over soft gradients |
| `+ glass-solid` | Denser tint | Any panel that holds body text or small text |

Rules
- **Shape is separate:** add `rounded-glass-sm` (14px) · `rounded-glass` (22px) · `rounded-glass-lg` (30px) · `rounded-full` (capsules).
- **Never put real blur (`backdrop-filter`) inside a `preserve-3d` chain** or on a 3D root — it flattens the 3D. Use `glass-flat` there.
- **Never put `overflow-hidden` on a `preserve-3d` element** — same flattening. Round corners with radius on the element and its corner children instead.
- **Never put `glass`/`glass-dark` (even with `glass-flat`) on an element that itself has `preserve-3d`.** The material sets `isolation: isolate`, a grouping property that forces `transform-style: flat`. Use the material only on leaf layers inside the 3D chain.
- **Responsive blur removal:** `max-lg:glass-flat` works (the flat rules are one selector each); `max-lg:[backdrop-filter:none] max-lg:[-webkit-backdrop-filter:none]` also works and keeps the current tint.
- `glass-solid` + `glass-flat` together keep the dense tint (for text-heavy panels without blur).
- **Blur budget:** at most ~4 real-blur surfaces visible at once, and avoid real blur on surfaces larger than ~40% of the viewport. Prefer `glass-flat` for big panels.
- `--glass-blur` (default 22px) can be lowered per element, e.g. `[--glass-blur:14px]`.
- The `::before` (specular rim) and `::after` (pointer sheen) pseudo-elements belong to the material. Don't add your own `::before/::after` to a glass element.
- Fallbacks are automatic: no backdrop-filter support, `prefers-reduced-transparency`, and `prefers-contrast: more` all switch to solid panels.

## 2. Ambient light fields

Glass needs depth behind it. Every **opaque** section is `relative isolate overflow-hidden` (use `overflow-clip` when it contains a sticky/pinned stage: `overflow-hidden` makes the section the sticky element's scroll container and the pin stops working) and
renders `<AmbientField tone="light|dark" variant={0|1|2} />` as its first child, *instead of*
`bg-bone`/`bg-ink` on the section. Vary `variant` between neighbouring sections.
Transparent chapters (hero, system, finale) sit over the 3D stage and don't need one.
Fields are static by design (moving light under blurred glass is expensive).

## 3. Shape & layout
- Cards/panels: `rounded-glass` or `rounded-glass-lg`, comfortable padding (`p-5 sm:p-7`).
- Buttons, tabs, toggles, chips, pagination dots: **capsules** (`rounded-full`).
- Hairline grids/dividers from the old Swiss style: replace with spacing + glass panels, or soften to `border-white/40` (light) / `border-white/10` (dark). No sharp black 1px boxes.
- Gaps between glass cards: `gap-3`–`gap-4`.

## 4. Buttons & chips
| Class | Use |
|---|---|
| `btn-ink` | Primary on light backgrounds |
| `btn-bone` | Primary on dark backgrounds |
| `btn-line` / `btn-line-dark` | Secondary — glass capsule |
| `btn-signal` | Accent CTA (max one per view) |
| `chip` / `chip-dark` | Small glass capsule for labels, status, indices |

All are capsules with a soft top-light hover. Text is sentence case, sans, medium — **no
uppercase mono on buttons**. Minimum 44×44px touch target.

## 5. Typography
- `font-display` = Geist at weight ~580 with tight tracking (headlines, big numbers).
- `font-serif italic` (Instrument Serif) = **only** for 1–3 accent words inside a headline.
- Body: `font-sans` (Geist). Eyebrows: `.eyebrow` (sentence case, 13px, medium) — often inside a `chip`.
- `font-mono` only for genuinely tabular/technical bits (timestamps, codes, phone numbers, small KPI deltas). No more all-caps mono labels as decoration.
- Section index style: `chip` containing e.g. `02 · Built for` instead of `(02) —— BUILT FOR`.

## 6. Colour & contrast
- Palette: ink `#0D0D0B`, bone `#F1EDE4`, muted `#5C584F` (light text secondary), ash `#A8A296` (dark text secondary), signal `#E5582A`, signal-deep `#B23F14`.
  Ambient tints (`sand`, `amber`, `ember`) are decorative only — never text.
- **No neon gradients.**
- WCAG 2.1 AA: body text ≥ 4.5:1, large text ≥ 3:1 **against the worst-case backdrop**.
  Body/small text on glass → use `glass-solid`. Signal orange text on light → use `text-signal-deep`.

## 7. Motion
- Tokens in `src/lib/motion.ts`: `snappy` (controls), `smooth` (panels/cards), `cinematic` (scroll/3D).
- Animate only `transform` and `opacity`. No animating blur, width/height/top/left, or colour.
- Respect `prefers-reduced-motion` (already global) and the "Pause animations" control. While paused, `html[data-motion-paused="true"]` freezes CSS keyframe loops (`animate-live-pulse`, `animate-scroll-cue`, …) automatically; JS/WebGL/video loops must read `useMotionPause()`.
- `MagneticButton` drives `transform` with a spring, so it opts out of the `.btn` CSS transform transition (`transition-none`).

## 8. Don'ts
- Don't change copy, ids, aria attributes, data, or behaviour when restyling.
- Don't stack glass on glass on glass (max 2 levels).
- Don't use glass for long-form reading areas (legal pages): use `glass-solid` or plain bone.
