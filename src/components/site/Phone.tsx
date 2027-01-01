"use client";

import { ChevronLeft, PhoneMissed } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { UI } from "@/content/site/common";
import type { PhoneLine, PhoneScene } from "@/content/site/types";
import type { Locale } from "@/i18n/types";
import { useOnScreen, useReduced } from "./useMotion";

/** The handset itself. Everything shown inside is an example. */
export function PhoneFrame({
  time,
  children,
  className = "",
  label,
}: {
  time: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <div className={`phone ${className}`} role="group" aria-label={label}>
      <div className="phone-screen">
        <div className="phone-status" aria-hidden="true">
          <span>{time}</span>
          <span className="phone-island" />
          <svg width="46" height="12" viewBox="0 0 46 12" fill="currentColor">
            <rect x="0" y="7" width="3" height="5" rx=".8" />
            <rect x="4.5" y="5" width="3" height="7" rx=".8" />
            <rect x="9" y="2.5" width="3" height="9.5" rx=".8" />
            <rect x="13.500" y="0" width="3" height="12" rx=".8" />
            <rect x="23.500" y="1" width="19" height="10" rx="3" fill="none" stroke="currentColor" strokeOpacity=".45" />
            <rect x="25" y="2.500" width="13" height="7" rx="1.600" />
            <rect x="43.500" y="4" width="1.500" height="4" rx=".7" opacity=".5" />
          </svg>
        </div>
        {children}
      </div>
    </div>
  );
}

const initials = (s: string) =>
  s
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

function ThreadHead({ business, locale }: { business: string; locale: Locale }) {
  return (
    <div className="thread-head">
      <ChevronLeft aria-hidden="true" size={22} strokeWidth={2} />
      <span className="thread-id">
        <span className="thread-av" aria-hidden="true">
          {initials(business)}
        </span>
        <span className="thread-name">{business}</span>
        <span className="thread-kind">{UI.textMessage[locale]}</span>
      </span>
      <span aria-hidden="true" />
    </div>
  );
}

function Line({ line: l, locale, className = "", style }: { line: PhoneLine; locale: Locale; className?: string; style?: CSSProperties }) {
  if (l.kind === "missed")
    return (
      <p className={`t-missed${className}`} style={style}>
        <PhoneMissed aria-hidden="true" size={14} strokeWidth={2} />
        {l.text[locale]}
      </p>
    );
  return (
    <div className={`t-line ${l.kind}${className}`} style={style}>
      <p>{l.text[locale]}</p>
      {l.kind === "in" && l.auto ? <span className="t-auto">{UI.auto[locale]}</span> : null}
    </div>
  );
}

/** A conversation without a clock of its own: CSS staggers the lines when its screen turns on. */
export function StillThread({ business, lines, locale }: { business: string; lines: PhoneLine[]; locale: Locale }) {
  return (
    <div className="thread">
      <ThreadHead business={business} locale={locale} />
      <div className="thread-body">
        {lines.map((l, i) => (
          <Line key={i} line={l} locale={locale} className=" still" style={{ "--i": i } as CSSProperties} />
        ))}
      </div>
    </div>
  );
}

/** Time each line waits before it lands, in milliseconds. */
const BEAT = { missed: 700, in: 1500, out: 1300 } as const;

/** How long a whole conversation takes to play, result included. */
export const sceneMs = (scene: PhoneScene) => scene.lines.reduce((t, l) => t + BEAT[l.kind], 900);

/**
 * A text conversation that plays line by line while it is on screen. All lines are in the HTML from
 * the start, so the phone never changes size and readers without motion get the whole thread.
 */
export function PhoneThread({
  scene,
  locale,
  playKey = 0,
  running = true,
}: {
  scene: PhoneScene;
  locale: Locale;
  /** Change it to start again from the first line. */
  playKey?: string | number;
  running?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  const onScreen = useOnScreen(ref);
  // Starts empty; site.css only hides unplayed lines when scripts run and motion is welcome.
  const [shown, setShown] = useState(0);
  const total = scene.lines.length + 1;

  // A new scene (or playKey) starts from the first line again.
  useEffect(() => setShown(0), [playKey, scene]);

  useEffect(() => {
    if (reduced || !onScreen || !running || shown >= total) return;
    const line = scene.lines[shown];
    const id = window.setTimeout(() => setShown((n) => n + 1), line ? BEAT[line.kind] : 900);
    return () => window.clearTimeout(id);
  }, [reduced, onScreen, running, shown, total, scene]);

  const next = scene.lines[shown];
  return (
    <div ref={ref} className="thread">
      <ThreadHead business={scene.business} locale={locale} />
      <div className="thread-body">
        {scene.lines.map((l, i) => (
          <Line key={i} line={l} locale={locale} className={i < shown ? " on" : ""} />
        ))}
        <span className={`t-typing${!reduced && onScreen && next?.kind === "in" ? " on" : ""}`} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>
      <p className={`t-result${shown >= total ? " on" : ""}`}>{scene.result[locale]}</p>
    </div>
  );
}
