"use client";

import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EASE_EDITORIAL } from "@/lib/motion";

/**
 * Odometer: a whole number whose digits roll vertically, like the wheels of a car's odometer.
 * `play` rolls it up from zero once (the pricing cards do this when their price scrolls into
 * view); changing `value` rolls from the old number to the new one.
 *
 * How it moves (transform and opacity only):
 *  - Every digit is a window onto a vertical strip of 0–9 (repeated, so a roll never runs out).
 *    Changing the value slides each strip to its new digit: ~400ms, ease-out, each digit starting
 *    a beat after the one to its left.
 *  - It rolls the way a real odometer counts: up when the number grows, down when it shrinks.
 *    The highest digit that changes takes the short way round; every digit to its right spins at
 *    least a full turn, so $99 → $999 reads as the number counting up, not one digit appearing.
 *  - A digit that only exists in one of the two numbers (the "1" in 1,299, the comma) fades in or
 *    out, and the digits beside it glide sideways to their new places (Framer layout = FLIP,
 *    which is transform again).
 *  - Fast toggling never jumps: a new roll starts from wherever the strip is mid-roll.
 *  - `still` (reduced motion or the site's Pause switch) shows the number at rest: plain spans at
 *    their final position (no motion values, no exits, no intro roll).
 *
 * Accessibility: the whole thing is decorative (aria-hidden). Give screen readers the price as
 * text next to it (PriceCard does).
 */
export const ROLL = { duration: 0.4, stagger: 0.035 } as const;
/** The one-time roll up from zero: slower and more spread out than a value change. */
const INTRO = { duration: 1.05, stagger: 0.08, delay: 0.3 } as const;

/** Digit d rests at strip index REST + d (the middle of five copies of 0–9). */
const REST = 20;
const STRIP = Array.from({ length: 50 }, (_, i) => i % 10);
/**
 * `transition-none` matters: globals.css gives every element a 0.01ms transition under reduced
 * motion, which would paint one frame of the old digit beside a new one ("$1,149").
 */
const STRIP_CLASS = "absolute inset-x-[0.06em] top-0 flex flex-col transition-none";

const mod = (n: number, m: number) => ((n % m) + m) % m;
const digitAt = (n: number, place: number) => Math.floor(n / 10 ** place) % 10;
const digitCount = (n: number) => String(Math.max(0, Math.floor(n))).length;

/** Soft top and bottom edge on each digit window, so digits fade as they roll past the edge. */
const WINDOW =
  "relative inline-block -mx-[0.06em] px-[0.06em] [mask-image:linear-gradient(to_bottom,transparent,#000_13%,#000_87%,transparent)]";

/**
 * Enter/exit for glyphs that exist in only one of the two numbers. Exit reads `custom` from
 * AnimatePresence, so a leaving digit drifts the way the CURRENT change rolls (its own props are
 * frozen from the render before it left).
 */
type Custom = { dir: 1 | -1; still: boolean };
const GLYPH = {
  hidden: { opacity: 0 },
  shown: ({ still }: Custom) => ({ opacity: 1, transition: still ? { duration: 0 } : { duration: 0.3, delay: 0.05 } }),
  gone: ({ dir, still }: Custom) =>
    still
      ? { opacity: 0, transition: { duration: 0 } }
      : { opacity: 0, y: `${-dir * 0.35}em`, transition: { duration: 0.22, ease: EASE_EDITORIAL } },
};

type Glyph = { key: string; char: string; digit: number | null; place: number };

/** "1,299" → glyphs keyed by place value (counted from the right), so the ones digit keeps its key. */
function glyphs(text: string): Glyph[] {
  const out: Glyph[] = [];
  let place = 0;
  for (let i = text.length - 1; i >= 0; i--) {
    const ch = text[i];
    if (ch >= "0" && ch <= "9") {
      out.unshift({ key: `d${place}`, char: ch, digit: Number(ch), place });
      place++;
    } else {
      out.unshift({ key: `s${place}${ch}`, char: ch, digit: null, place });
    }
  }
  return out;
}

type Props = {
  value: number;
  /** Instant swaps, no rolling (reduced motion, or the site's Pause switch). */
  still: boolean;
  /** Static text in front of the digits, e.g. "$". */
  prefix?: ReactNode;
  className?: string;
  /** Classes for every glyph (colour, gradient text). Applied to each digit cell. */
  glyphClass?: string;
  /** BCP-47 tag for the thousands separator. */
  locale?: string;
  /** Roll up from zero once, the first time this turns true (e.g. when the number scrolls into view). */
  play?: boolean;
};

export function Odometer({ value, still, prefix, className, glyphClass = "", locale = "en-US", play = false }: Props) {
  // Remember the previous value (React's "store info from previous renders" pattern) and count
  // changes: every change gets a new `run`, which is what each digit's roll effect listens to.
  const [shown, setShown] = useState(value);
  const [change, setChange] = useState({ from: value, run: 0 });
  if (value !== shown) {
    setShown(value);
    setChange((c) => ({ from: shown, run: c.run + 1 }));
  }
  const { from, run } = change;

  const dir = value >= from ? 1 : -1;
  // The highest place whose digit differs; everything to its right spins a full turn.
  let top = -1;
  for (let p = Math.max(digitCount(from), digitCount(value)) - 1; p >= 0; p--) {
    if (digitAt(from, p) !== digitAt(value, p)) {
      top = p;
      break;
    }
  }

  const list = glyphs(new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value));
  const fromDigits = digitCount(from);
  const digits = digitCount(value);
  let column = 0;
  const custom: Custom = { dir, still };
  // The sideways glide of digits making room for (or closing over) a digit that comes or goes.
  const glide = { layout: still ? { duration: 0 } : { duration: ROLL.duration, ease: EASE_EDITORIAL } };
  // Still: glyphs simply come and go. Moving: AnimatePresence keeps a leaving digit for its exit.
  const wrap = (children: ReactNode) =>
    still ? (
      children
    ) : (
      <AnimatePresence mode="popLayout" initial={false} custom={custom}>
        {children}
      </AnimatePresence>
    );

  return (
    <span
      aria-hidden="true"
      data-still={still ? "" : undefined}
      className={`relative inline-flex items-baseline whitespace-nowrap leading-none ${className ?? ""}`}
    >
      {prefix !== undefined ? <span className={glyphClass}>{prefix}</span> : null}
      {wrap(
        list.map((g) => {
          const shared = {
            layout: still ? false : ("position" as const),
            custom,
            variants: GLYPH,
            initial: still ? false : ("hidden" as const),
            animate: "shown",
            exit: "gone",
            transition: glide,
          };
          if (g.digit === null) {
            return (
              <motion.span key={g.key} {...shared} className={glyphClass}>
                {g.char}
              </motion.span>
            );
          }
          // Present in the new number only (a new leading digit): it rolls up from 0 as it fades in.
          const entering = run > 0 && g.place >= fromDigits;
          const index = column++;
          const delay = index * ROLL.stagger;
          return (
            <motion.span key={g.key} {...shared} className={WINDOW}>
              <DigitStrip
                digit={g.digit}
                start={entering && !still ? 0 : g.digit}
                dir={dir}
                spin={g.place < top}
                run={run}
                delay={delay}
                still={still}
                glyphClass={glyphClass}
                play={play}
                // The intro counts up like an odometer: the leading digit rolls 0 → d, every other
                // digit takes one extra full turn on the way.
                introSpin={g.place < digits - 1}
                introDelay={INTRO.delay + index * INTRO.stagger}
              />
            </motion.span>
          );
        }),
      )}
    </span>
  );
}

function DigitStrip({
  digit,
  start,
  dir,
  spin,
  run,
  delay,
  still,
  glyphClass,
  play,
  introSpin,
  introDelay,
}: {
  digit: number;
  /** Where the strip sits when this digit first mounts (0 for a digit that is rolling in). */
  start: number;
  dir: 1 | -1;
  /** Spin at least one full turn (a higher digit changed). */
  spin: boolean;
  run: number;
  delay: number;
  still: boolean;
  glyphClass: string;
  play: boolean;
  introSpin: boolean;
  introDelay: number;
}) {
  const pos = useMotionValue(REST + start);
  const y = useTransform(pos, (p) => `${-p}em`);
  // The last change this strip finished. Turning `still` off later must not replay an old roll.
  const settled = useRef(0);

  useEffect(() => {
    const rest = () => {
      pos.jump(REST + digit);
      settled.current = run;
    };
    if (still || run === settled.current) {
      rest();
      return;
    }
    // Carry on from wherever the strip is (it may be mid-roll), in the direction of the change.
    const current = REST + mod(pos.get() - REST, 10);
    const at = current - REST;
    let steps = dir > 0 ? mod(digit - at, 10) : mod(at - digit, 10);
    if (spin && steps < 1) steps += 10;
    if (steps < 0.001) {
      rest();
      return;
    }
    pos.jump(current);
    const controls = animate(pos, current + dir * steps, {
      duration: ROLL.duration,
      ease: EASE_EDITORIAL,
      delay,
      // Re-centre on the middle copy once settled (same digit, so nothing visibly moves).
      onComplete: rest,
    });
    return () => controls.stop();
  }, [run, digit, dir, spin, delay, still, pos]);

  // The one-time roll up from zero. A value change during it simply takes over from mid-roll.
  const introDone = useRef(false);
  useEffect(() => {
    if (!play || still || introDone.current) return;
    introDone.current = true;
    pos.jump(REST);
    const controls = animate(pos, REST + digit + (introSpin ? 10 : 0), {
      duration: INTRO.duration,
      ease: EASE_EDITORIAL,
      delay: introDelay,
      onComplete: () => pos.jump(REST + digit),
    });
    return () => {
      controls.stop();
      pos.jump(REST + digit);
    };
    // Only `play` starts it; the other values are read once, at that moment.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play]);

  const cells = STRIP.map((d, i) => (
    <span key={i} className={`block h-[1em] ${glyphClass}`}>
      {d}
    </span>
  ));

  return (
    <>
      {/* In-flow twin of the digit: sizes the window and gives it the text baseline. */}
      <span className="invisible">{digit}</span>
      {/* Still: a plain span holding the final position; no motion value is involved at all. */}
      {still ? (
        <span className={STRIP_CLASS} style={{ transform: `translateY(${-(REST + digit)}em)` }}>
          {cells}
        </span>
      ) : (
        <motion.span className={STRIP_CLASS} style={{ y }}>
          {cells}
        </motion.span>
      )}
    </>
  );
}
