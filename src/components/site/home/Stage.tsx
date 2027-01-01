"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { UI } from "@/content/site/common";
import { HOME } from "@/content/site/home";
import { industry } from "@/content/site/industries";
import { PICTURE_VERSION } from "@/content/site/pictures";
import type { IndustrySlug } from "@/content/site/types";
import type { L10n, Locale } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { PhoneFrame, PhoneThread, sceneMs } from "../Phone";
import { Picture } from "../Picture";
import { useOnScreen, useReduced } from "../useMotion";

const TRADES: { slug: IndustrySlug; clip: string; label: L10n; busy: L10n }[] = [
  { slug: "barbershops-salons", clip: "barbershop", label: { en: "Barbershop", es: "Barbería" }, busy: { en: "Mid-cut", es: "A mitad de un corte" } },
  { slug: "restaurants-food-trucks", clip: "food-truck", label: { en: "Food truck", es: "Food truck" }, busy: { en: "In the lunch rush", es: "En plena hora de comida" } },
  { slug: "contractors-construction", clip: "contractor", label: { en: "Contractor", es: "Contratista" }, busy: { en: "On the saw", es: "Con la sierra en la mano" } },
  { slug: "auto-shops", clip: "auto-shop", label: { en: "Auto shop", es: "Taller mecánico" }, busy: { en: "Under the hood", es: "Bajo el cofre" } },
];
/** Time the finished conversation stays up before the next trade. */
const HOLD = 3400;

/**
 * The signature: an owner with both hands full, and the phone answering anyway. Four trades play in
 * turn. The bar over each trade is the clock: when it fills, the next picture wipes across. Picking a
 * trade stops the rotation, the button pauses everything, and it all rests while off screen.
 */
export function Stage({ locale }: { locale: Locale }) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReduced();
  const onScreen = useOnScreen(root, "0px", 0.3);
  const [at, setAt] = useState(0);
  const [prev, setPrev] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [rest, setRest] = useState(false);
  const [rolling, setRolling] = useState(-1);

  // The other three pictures wait until the first screen has settled.
  useEffect(() => {
    const id = window.setTimeout(() => setRest(true), 2500);
    return () => window.clearTimeout(id);
  }, []);

  const go = (i: number) => {
    if (i === at) return;
    setRest(true);
    setPrev(at);
    setAt(i);
  };
  const run = onScreen && !paused && !reduced;

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (run) void v.play().catch(() => undefined);
    else v.pause();
  }, [run, at]);

  const [clipOk, setClipOk] = useState(false);
  useEffect(() => {
    const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    setClipOk(!reduced && !c?.saveData);
  }, [reduced]);

  const now = industry(TRADES[at].slug);

  return (
    <section ref={root} className={`stage${run ? " is-running" : ""}`} aria-labelledby="stage-title">
      <h2 id="stage-title" className="sr">
        {HOME.hero.stage[locale]}
      </h2>
      <div className="stage-frame">
        <div className="stage-media">
          {TRADES.map((t, i) =>
            i === 0 || rest ? (
              <div key={t.slug} className={`stage-layer${i !== at ? (i === prev ? " is-prev" : "") : at === prev ? " is-now" : " is-now is-in"}`} aria-hidden={i !== at}>
                <Picture pic={industry(t.slug).picture} locale={locale} sizes="100vw" eager={i === 0} />
                {i === at && clipOk && (onScreen || rolling === i) ? (
                  <video
                    ref={video}
                    className={rolling === i ? "is-on" : ""}
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-hidden="true"
                    tabIndex={-1}
                    // "playing" can fire before there is a picture to show, so the photo stays up until a frame has painted.
                    onPlaying={(e) => (e.currentTarget.requestVideoFrameCallback ? e.currentTarget.requestVideoFrameCallback(() => setRolling(i)) : setRolling(i))}
                    style={{ objectPosition: industry(t.slug).picture.focus }}
                  >
                    <source src={asset(`/media/site/hero-${t.clip}-${PICTURE_VERSION}.webm`)} type="video/webm" />
                    <source src={asset(`/media/site/hero-${t.clip}-${PICTURE_VERSION}.mp4`)} type="video/mp4" />
                  </video>
                ) : null}
              </div>
            ) : null,
          )}
        </div>
      </div>
      <div className="wrap stage-over">
        <div className="stage-phone">
          <PhoneFrame time={now.scene.time} label={`${UI.example[locale]}: ${UI.textMessage[locale]}, ${now.scene.business}`}>
            <PhoneThread key={at} scene={now.scene} locale={locale} running={!paused} />
          </PhoneFrame>
          <p className="phone-tag">{UI.example[locale]}</p>
        </div>
      </div>
      <div className="wrap stage-tabs">
        <button type="button" className="stage-play" onClick={() => { setPaused((p) => !p); setAuto(true); }} aria-label={paused ? UI.play[locale] : UI.pause[locale]}>
          {paused ? <Play aria-hidden="true" size={18} strokeWidth={1.75} /> : <Pause aria-hidden="true" size={18} strokeWidth={1.75} />}
        </button>
        <ul>
          {TRADES.map((t, i) => (
            <li key={t.slug}>
              <button
                type="button"
                aria-pressed={i === at}
                onClick={() => {
                  setAuto(false);
                  go(i);
                }}
              >
                <span className="stage-clock" aria-hidden="true">
                  {i === at ? (
                    <i
                      key={at}
                      style={{ animationDuration: `${sceneMs(industry(t.slug).scene) + HOLD}ms` }}
                      onAnimationEnd={() => {
                        if (auto) go((at + 1) % TRADES.length);
                      }}
                    />
                  ) : null}
                </span>
                <strong>{t.label[locale]}</strong>
                <span>{t.busy[locale]}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
