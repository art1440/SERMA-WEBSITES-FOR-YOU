import {
  LOGO_LETTERS,
  LOGO_SWOOSH,
  LOGO_SWOOSH_FROM,
  LOGO_SWOOSH_STOPS,
  LOGO_SWOOSH_TO,
  LOGO_VIEWBOX,
} from "@/components/ui/logo-paths";

const COPY = {
  en: { tagline: "Building your vision", loading: "Loading" },
  es: { tagline: "Construyendo tu visión", loading: "Cargando" },
} as const;

/**
 * Full-screen branded loader, in the server HTML so it covers the blank paint
 * before the gallery hydrates. The inline boot script moves the percentage and
 * the bar; those two nodes opt out of hydration checks because the script
 * writes them before React loads. The logo SVG is not touched, so it hydrates
 * as rendered.
 */
export function BootLoader({ lang }: { lang: "en" | "es" }) {
  const copy = COPY[lang];
  return (
    <div id="boot-loader" className="boot-loader">
      <div className="boot-stack">
        <div className="boot-mark">
          <svg
            className="boot-wordmark"
            width="210"
            viewBox={LOGO_VIEWBOX}
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <linearGradient
                id="boot-swoosh"
                gradientUnits="userSpaceOnUse"
                x1={LOGO_SWOOSH_FROM.x}
                y1={LOGO_SWOOSH_FROM.y}
                x2={LOGO_SWOOSH_TO.x}
                y2={LOGO_SWOOSH_TO.y}
              >
                <stop offset="0" stopColor={LOGO_SWOOSH_STOPS[0]} />
                <stop offset="1" stopColor={LOGO_SWOOSH_STOPS[1]} />
              </linearGradient>
            </defs>
            <path fill="currentColor" d={LOGO_LETTERS} />
            <path fill="url(#boot-swoosh)" d={LOGO_SWOOSH} />
          </svg>
        </div>
        <p className="boot-tagline">{copy.tagline}</p>
        <div className="boot-track-wrap">
          <div
            className="boot-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
            aria-label={copy.loading}
            suppressHydrationWarning
          >
            <div className="boot-fill" />
          </div>
          <div className="boot-meta">
            <span>SermaWebDesign</span>
            <span className="boot-pct" suppressHydrationWarning>
              0%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
