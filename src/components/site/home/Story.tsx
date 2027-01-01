"use client";

import { MapPin, Scissors, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { UI } from "@/content/site/common";
import { HOME } from "@/content/site/home";
import { industry } from "@/content/site/industries";
import { PICTURE_VERSION } from "@/content/site/pictures";
import { solution } from "@/content/site/solutions";
import type { PhoneLine } from "@/content/site/types";
import { SHOT_VERSION } from "@/data/demos";
import type { L10n, Locale } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { to } from "@/lib/site/routes";
import { SystemIcon } from "../icons";
import { PhoneFrame, StillThread } from "../Phone";

const SHOP = "Ironside Barber Co.";
const S = {
  query: { en: "barbershop near me", es: "barbería cerca de mí" },
  kind: { en: "Barbershop", es: "Barbería" },
  open: { en: "Open now, closes 7 PM", es: "Abierto, cierra a las 7 PM" },
  acts: { en: ["Call", "Directions", "Website"], es: ["Llamar", "Cómo llegar", "Sitio web"] },
  card: { en: "Punch card", es: "Tarjeta de sellos" },
  punch: { en: "1 of 10. The tenth cut is on us.", es: "1 de 10. El décimo corte va por nuestra cuenta." },
  scan: { en: "Added with one scan at the counter", es: "Agregada con un escaneo en el mostrador" },
} satisfies Record<string, L10n | { en: string[]; es: string[] }>;

const REMIND: PhoneLine[] = [
  { kind: "in", auto: true, text: { en: "Hi Marcus, it's been two weeks. Want your Saturday at 11 again? Reply YES to book.", es: "Hola Marcos, ya pasaron dos semanas. ¿Te apartamos otra vez el sábado a las 11? Responde SÍ." } },
  { kind: "out", text: { en: "YES", es: "SÍ" } },
  { kind: "in", text: { en: "Done. See you Saturday at 11.", es: "Listo. Nos vemos el sábado a las 11." } },
];
const PROMO: PhoneLine[] = [
  { kind: "in", auto: true, text: { en: "Tuesday at Ironside: a free beard trim with any cut, noon to 4. Reply TUE to grab a spot.", es: "Martes en Ironside: arreglo de barba gratis con cualquier corte, de 12 a 4. Responde MAR para apartar." } },
  { kind: "out", text: { en: "TUE", es: "MAR" } },
  { kind: "in", text: { en: "You're in. Tuesday at 1:30.", es: "Apartado. Martes a la 1:30." } },
];

/** What the phone shows at each step. Everything in it is an example. */
function screens(locale: Locale): { time: string; body: ReactNode }[] {
  return [
    {
      time: "2:09",
      body: (
        <div className="scr-map">
          <p className="scr-search">
            <Search aria-hidden="true" size={16} strokeWidth={2} />
            {S.query[locale]}
          </p>
          <svg viewBox="0 0 280 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
            <path className="map-road" d="M-10 70 290 38M-10 168 290 138M-10 262 290 236M52 -10 78 310M150 -10 176 310M236 -10 258 310" />
            <path className="map-main" d="M-10 214 120 192 200 92 290 78" />
            <circle className="map-dot" cx="64" cy="52" r="6" />
            <circle className="map-dot" cx="246" cy="196" r="6" />
            <circle className="map-dot" cx="108" cy="250" r="6" />
          </svg>
          <span className="map-pin" aria-hidden="true">
            <MapPin size={44} strokeWidth={1.5} />
          </span>
          <div className="scr-card">
            <img src={asset(`/media/site/barbershop-${PICTURE_VERSION}-640.webp`)} alt="" width={64} height={64} loading="lazy" />
            <p>
              <strong>{SHOP}</strong>
              <span>{S.kind[locale]}</span>
              <span>{S.open[locale]}</span>
            </p>
            <ul>
              {S.acts[locale].map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
    {
      time: "2:11",
      body: (
        <img className="scr-site" src={asset(`/media/work/barbershop/phone-${locale}-${SHOT_VERSION}.webp`)} alt="" width={600} height={1300} loading="lazy" />
      ),
    },
    { time: "2:14", body: <StillThread business={SHOP} lines={industry("barbershops-salons").scene.lines} locale={locale} /> },
    { time: "11:42", body: <StillThread business={SHOP} lines={solution("google-reviews").scene.lines.slice(0, 2)} locale={locale} /> },
    {
      time: "11:45",
      body: (
        <div className="scr-punch">
          <div className="punch">
            <p>
              <strong>{SHOP}</strong>
              <span>{S.card[locale]}</span>
            </p>
            <ul aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => (
                <li key={i}>{i === 0 ? <Scissors size={20} strokeWidth={2} /> : i + 1}</li>
              ))}
            </ul>
            <p className="num">{S.punch[locale]}</p>
          </div>
          <p className="t-auto">{S.scan[locale]}</p>
        </div>
      ),
    },
    { time: "10:00", body: <StillThread business={SHOP} lines={REMIND} locale={locale} /> },
    { time: "11:15", body: <StillThread business={SHOP} lines={PROMO} locale={locale} /> },
  ];
}

/**
 * One customer, seven systems. On wide screens the phone stays put and changes as the steps pass; the
 * line beside them draws itself with the scroll. On phones it is a row of cards to swipe.
 */
export function Story({ locale }: { locale: Locale }) {
  const c = HOME.story;
  const list = useRef<HTMLOListElement>(null);
  const [at, setAt] = useState(0);
  const shots = screens(locale);

  useEffect(() => {
    const items = list.current?.querySelectorAll<HTMLElement>(":scope > li");
    if (!items) return;
    // The step crossing the middle of the screen owns the phone.
    const wide = window.matchMedia("(min-width: 900px)");
    let io: IntersectionObserver | null = null;
    const start = () => {
      io?.disconnect();
      const opts = wide.matches ? { rootMargin: "-50% 0px -50% 0px" } : { root: list.current, threshold: 0.6 };
      io = new IntersectionObserver((es) => {
        for (const e of es) if (e.isIntersecting) setAt(Number((e.target as HTMLElement).dataset.i));
      }, opts);
      items.forEach((el) => io?.observe(el));
    };
    start();
    wide.addEventListener("change", start);
    return () => {
      wide.removeEventListener("change", start);
      io?.disconnect();
    };
  }, []);

  return (
    <section className="story sec-panel" aria-labelledby="story-title">
      <div className="wrap story-head">
        <h2 id="story-title" className="d2" data-reveal="rise">
          {c.title[locale]}
        </h2>
        <p className="lead">{c.lead[locale]}</p>
      </div>
      <div className="wrap story-grid">
        <ol className="story-steps" ref={list}>
          {c.steps.map((s, i) => {
            const sys = solution(s.system);
            return (
              <li key={s.system} data-i={i} className={i === at ? "is-now" : i < at ? "is-past" : undefined}>
                <div className="story-own">
                  <PhoneFrame time={shots[i].time} className={i === at ? "is-on" : ""}>
                    {shots[i].body}
                  </PhoneFrame>
                </div>
                <div className="story-text">
                  <p className="story-when">{s.when[locale]}</p>
                  <Link className="story-sys" href={to(locale, `/solutions/${s.system}`)}>
                    <SystemIcon slug={s.system} size={20} />
                    {sys.name[locale]}
                  </Link>
                  <h3 className="d3">{s.title[locale]}</h3>
                  <p>{s.body[locale]}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="story-pin" aria-hidden="true">
          <div className="story-stick">
            <div className="story-phone">
              <p className="phone-tag">{UI.example[locale]}</p>
              <PhoneFrame time={shots[at].time}>
                <div className="story-screens">
                  {shots.map((s, i) => (
                    <div key={i} className={`story-screen${i === at ? " is-on" : i < at ? " is-past" : ""}`}>
                      {s.body}
                    </div>
                  ))}
                </div>
              </PhoneFrame>
            </div>
            <div className="story-clock">
              {c.steps.map((s, i) => (
                <p key={s.system} className={i === at ? "is-on" : i < at ? "is-past" : undefined}>
                  <span>{s.when[locale]}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
