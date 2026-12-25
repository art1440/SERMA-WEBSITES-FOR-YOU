import { ImageResponse } from "next/og";
import {
  LOGO_LETTERS,
  LOGO_SWOOSH,
  LOGO_SWOOSH_FROM,
  LOGO_SWOOSH_STOPS,
  LOGO_SWOOSH_TO,
  LOGO_VIEWBOX,
} from "@/components/ui/logo-paths";

/** Rendered once at build time; works with `output: "export"`. */
export const dynamic = "force-static";
export const alt = "SERMA — You manage the business. We manage the systems.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand values from tailwind.config.ts / globals.css (light scheme). Allowed here: the image renders outside the page.
const BRAND = {
  skyTop: "#F8F7F4",
  skyMid: "#F8F7F4",
  skyLow: "#E7E5E0",
  text: "#0F172A",
  textSoft: "#334155",
  accent: "#1E3A5F",
  accentGlow: "#B4832C",
};

export default function Image() {
  const lines = [0, 1, 2, 3, 4, 5];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          position: "relative",
          background: `linear-gradient(160deg, ${BRAND.skyTop} 0%, ${BRAND.skyMid} 55%, ${BRAND.skyLow} 100%)`,
        }}
      >
        {/* Subtle line motif: soft diagonal hairlines in the lower right. */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          {lines.map((i) => (
            <path
              key={i}
              d={`M ${520 + i * 60} 700 C ${760 + i * 40} 460, ${900 + i * 30} 300, 1260 ${180 + i * 44}`}
              fill="none"
              stroke={BRAND.accentGlow}
              strokeOpacity={0.14 + i * 0.03}
              strokeWidth={1.5}
            />
          ))}
        </svg>

        {/* The SERMA logo (Cinzel letters + swoosh), same artwork as the site header. */}
        <svg width="372" height="60" viewBox={LOGO_VIEWBOX} style={{ display: "flex" }}>
          <defs>
            <linearGradient
              id="swoosh"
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
          <path d={LOGO_LETTERS} fill={BRAND.text} />
          <path d={LOGO_SWOOSH} fill="url(#swoosh)" />
        </svg>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: -3,
              color: BRAND.text,
              maxWidth: 900,
            }}
          >
            <span>You manage the business.</span>
            <span style={{ color: BRAND.accent }}>We manage the systems.</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: BRAND.textSoft, maxWidth: 920 }}>
            Websites, booking, reviews, and follow-up — all handled for you.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
