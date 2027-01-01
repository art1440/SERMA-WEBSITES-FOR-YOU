"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { DemoCredit } from "@/components/work/DemoCredit";
import { RevealImage, waveDelay } from "@/components/work/motion";
import { foodtruck as c, stopFor } from "@/data/demos/foodtruck";
import type { L10n } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { BookButton } from "../DemoShell";
import { useDemoStill } from "../useDemoStill";
import { useCart } from "./foodtruck/cart";
import { Stepper } from "./foodtruck/Stepper";

const HEAD = { scrollMarginTop: "calc(var(--demo-ribbon) + 64px)" };
type Say = { L: (v: L10n) => string };

/** The cut-out truck with its own wheels and a shutter over the serving window. */
function Truck({ alt, sizes, eager }: { alt: string; sizes: string; eager?: boolean }) {
  const t = c.hero.truck;
  return (
    <div className="ej-truck">
      <i className="ej-wheel ej-wheel-2" aria-hidden="true" />
      <img
        src={t.src}
        srcSet={`${t.small} 640w, ${t.mid} 1200w, ${t.src} 2200w`}
        sizes={sizes}
        width={t.width}
        height={t.height}
        alt={alt}
        decoding="async"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
      />
      <i className="ej-wheel ej-wheel-1" aria-hidden="true" />
      <div className="ej-window" aria-hidden="true">
        <div className="ej-shutter" />
      </div>
    </div>
  );
}

function useTodayStop() {
  const [stop, setStop] = useState<{ index: number; today: boolean } | null>(null);
  useEffect(() => setStop(stopFor(new Date().getDay())), []);
  return stop;
}

/** El Jefe opens for the night: the truck drives in, settles, and the window rolls up. */
function Hero({ L }: Say) {
  const still = useDemoStill();
  const today = useTodayStop();
  const [parked, setParked] = useState(false);
  const stop = today ? c.where.stops[today.index] : null;
  return (
    <section className="ej-hero" data-still={still} aria-labelledby="ej-title">
      <div className="ej-wrap ej-hero-type">
        <h1 id="ej-title" className="ej-d">
          <span>{L(c.hero.lines[0])}</span> <span>{L(c.hero.lines[1])}</span>
        </h1>
        <div className="ej-hero-side">
          <p>{L(c.hero.intro)}</p>
          <div className="ej-row">
            <BookButton className="ej-btn">{L(c.hero.cta)}</BookButton>
            <a href="#where" className="ej-text">
              {L(c.hero.find)}
            </a>
          </div>
          <p className="ej-today">
            {stop ? (
              <>
                <strong>{`${L(today?.today ? c.hero.today : c.hero.next)}: ${stop.place}`}</strong>
                {`${today?.today ? "" : `${L(stop.day)}, `}${L(stop.time)}`}
              </>
            ) : (
              L(c.footer.tagline)
            )}
          </p>
        </div>
      </div>
      <div className="ej-street" data-signature="foodtruck" data-state={still || parked ? "rest" : "driving"} data-still={still}>
        <div className="ej-away">
          <div className="ej-in" onAnimationEnd={(e) => e.animationName === "ej-roll-up" && setParked(true)}>
            <Truck alt={L(c.hero.alt)} sizes="(min-width: 900px) 72vw, 180vw" eager />
          </div>
        </div>
      </div>
    </section>
  );
}

function Ticket({ L }: Say) {
  const { lines, total } = useCart();
  return (
    <div className="ej-ticket">
      <h3 className="ej-d">{L(c.ticket.title)}</h3>
      {lines.length ? (
        <>
          <ul>
            {lines.map(({ dish, count }) => (
              <li key={dish.id}>
                <span>{`${count} × ${L(dish.name)}`}</span>
                <span>{`$${dish.price * count}`}</span>
              </li>
            ))}
          </ul>
          <p className="ej-total">
            <span>{L(c.ticket.total)}</span>
            <strong key={total} className="ej-d">{`$${total}`}</strong>
          </p>
          <BookButton className="ej-btn">{L(c.ticket.send)}</BookButton>
          <p className="ej-small">{L(c.ticket.ready)}</p>
        </>
      ) : (
        <p className="ej-empty">{L(c.ticket.empty)}</p>
      )}
    </div>
  );
}

function Menu({ L }: Say) {
  const { cart } = useCart();
  return (
    <section id="menu" className="ej-menu" style={HEAD} aria-labelledby="menu-title">
      <div className="ej-wrap">
        <div className="ej-head">
          <h2 id="menu-title" className="ej-d ej-h2">
            {L(c.menu.title)}
          </h2>
          <p className="ej-lead">{L(c.menu.lead)}</p>
        </div>
        <div className="ej-counter">
          <ul className="ej-dishes">
            {c.menu.items.map((d, i) => (
              <li key={d.id} className="group">
                <RevealImage image={d.image} alt={L(d.image.alt)} sizes="(min-width: 1100px) 30vw, (min-width: 640px) 45vw, 92vw" fill from="bottom" parallax={0} zoom={1.1} delay={waveDelay(i, 2, 0.15)} className="ej-dish-pic" imgClassName="demo-zoom" />
                <div className="ej-dish-top">
                  <h3 className="ej-d">{L(d.name)}</h3>
                  <p className="ej-d">{`$${d.price}`}</p>
                </div>
                <div className="ej-dish-foot">
                  <p>{L(d.detail)}</p>
                  <Stepper dish={d} count={cart[d.id] ?? 0} L={L} />
                </div>
              </li>
            ))}
          </ul>
          <Ticket L={L} />
        </div>
      </div>
    </section>
  );
}

/** Pick a day and the truck drives to that night's stop. */
function Where({ L }: Say) {
  const still = useDemoStill();
  const today = useTodayStop();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (still ? 3 : today?.index) ?? 3;
  const stop = c.where.stops[at];
  return (
    <section id="where" className="ej-where" style={HEAD} aria-labelledby="where-title">
      <div className="ej-wrap">
        <div className="ej-head">
          <h2 id="where-title" className="ej-d ej-h2">
            {L(c.where.title)}
          </h2>
          <p className="ej-lead">{L(c.where.lead)}</p>
        </div>
      </div>
      <div className="ej-route" data-still={still} style={{ "--at": at } as CSSProperties}>
        <div className="ej-runner" aria-hidden="true">
          <Truck alt="" sizes="(min-width: 900px) 30vw, 60vw" />
        </div>
        <div className="ej-line" aria-hidden="true" />
        <div className="ej-days" role="group" aria-label={L(c.where.days)}>
          {c.where.stops.map((s, i) => (
            <button key={s.place} type="button" aria-pressed={i === at} onClick={() => setPicked(i)}>
              <span aria-hidden="true" className="lg:hidden">
                {L(s.short)}
              </span>
              <span className="sr-only lg:not-sr-only">{L(s.day)}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="ej-wrap ej-stop" aria-live="polite">
        <div key={at}>
          <p className="ej-d">{stop.place}</p>
          <p>{`${L(stop.day)}, ${L(stop.time)}. ${L(stop.near)}.`}</p>
        </div>
        <BookButton className="ej-btn">{L(c.where.here)}</BookButton>
      </div>
    </section>
  );
}

export function FoodTruckDemo() {
  const { locale } = useLanguage();
  const still = useDemoStill();
  const L = (v: L10n) => v[locale];
  const links = [
    ["#menu", c.nav.menu],
    ["#where", c.nav.where],
    ["#pastor", c.nav.pastor],
    ["#catering", c.nav.catering],
  ] as const;

  return (
    <div id="top" className="ej" style={{ "--wheel": `url("${asset("/media/work/foodtruck/wheel-v1.webp")}")` } as CSSProperties}>
      <header className="ej-nav">
        <div className="ej-wrap">
          <a href="#top" className="ej-mark ej-d" aria-label={L(c.nav.home)}>
            El Jefe
          </a>
          <nav aria-label={L(c.nav.primary)}>
            <ul>
              {links.map(([href, label]) => (
                <li key={href}>
                  <a href={href}>{L(label)}</a>
                </li>
              ))}
            </ul>
          </nav>
          <BookButton className="ej-btn">{L(c.nav.order)}</BookButton>
        </div>
      </header>

      <Hero L={L} />
      <Menu L={L} />
      <Where L={L} />

      <section id="pastor" className="ej-pastor" style={HEAD} aria-labelledby="pastor-title">
        <div className="ej-wrap">
          <RevealImage image={c.pastor.trompo} alt={L(c.pastor.trompo.alt)} sizes="(min-width: 900px) 46vw, 92vw" fill from="top" parallax={5} className="ej-trompo" />
          <div className="ej-pastor-text">
            <h2 id="pastor-title" className="ej-d ej-h2">
              {L(c.pastor.title)}
            </h2>
            <p>{L(c.pastor.body)}</p>
            <RevealImage image={c.pastor.window} alt={L(c.pastor.window.alt)} sizes="(min-width: 900px) 26vw, 60vw" fill from="bottom" parallax={4} className="ej-handoff" />
          </div>
        </div>
      </section>

      <section className="ej-rail-sec" aria-labelledby="said-title">
        <div className="ej-wrap">
          <h2 id="said-title" className="ej-d ej-h2">
            {L(c.reviewsTitle)}
          </h2>
        </div>
        <div className="ej-rail" data-still={still}>
          <ul>
            {c.reviews.map((r) => (
              <li key={r.name}>
                <blockquote>{`“${L(r.quote)}”`}</blockquote>
                <p>{r.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="catering" className="ej-catering" style={HEAD} aria-labelledby="catering-title">
        <div className="ej-wrap">
          <div>
            <h2 id="catering-title" className="ej-d ej-h2">
              {L(c.catering.title)}
            </h2>
            <p className="ej-lead">{L(c.catering.body)}</p>
            <dl>
              {c.catering.facts.map((f) => (
                <div key={f.k.en}>
                  <dt>{L(f.k)}</dt>
                  <dd>{L(f.v)}</dd>
                </div>
              ))}
            </dl>
            <BookButton intent="catering" className="ej-btn">
              {L(c.catering.cta)}
            </BookButton>
          </div>
          <RevealImage image={c.catering.image} alt={L(c.catering.image.alt)} sizes="(min-width: 900px) 54vw, 92vw" fill from="left" parallax={4} className="ej-friends" />
        </div>
      </section>

      <footer className="ej-foot">
        <div className="ej-wrap">
          <p className="ej-d" aria-hidden="true">
            El Jefe
          </p>
          <div>
            <p>{`${c.business}. ${L(c.footer.tagline)} ${c.phone}`}</p>
            <DemoCredit>{L(c.footer.credit)}</DemoCredit>
          </div>
        </div>
      </footer>
    </div>
  );
}
