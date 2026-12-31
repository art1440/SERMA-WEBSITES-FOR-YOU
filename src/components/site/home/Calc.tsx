"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { HOME } from "@/content/site/home";
import type { Locale } from "@/i18n/types";
import { to } from "@/lib/site/routes";
import { Digits } from "../Digits";

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
/** Sale slider steps: fine at the bottom, coarse at the top, so $28 and $4,000 are both easy to hit. */
const SALES = [10, 15, 20, 28, 35, 45, 60, 80, 100, 150, 200, 275, 350, 500, 750, 1000, 1400, 1800, 2500, 3500, 5000];

/** What missed calls cost, with the visitor's own numbers. The figure rolls as the sliders move. */
export function Calc({ locale }: { locale: Locale }) {
  const c = HOME.calc;
  const id = useId();
  const [calls, setCalls] = useState(5);
  const [share, setShare] = useState(3);
  const [sale, setSale] = useState<number>(c.trades[0].sale);
  const month = Math.round((calls * 52 * (share / 10) * sale) / 12);

  const slider = (key: string, label: string, value: number, shown: string, min: number, max: number, set: (n: number) => void) => (
    <div className="calc-row">
      <label htmlFor={`${id}${key}`}>{label}</label>
      <output htmlFor={`${id}${key}`} className="num">
        {shown}
      </output>
      <input
        id={`${id}${key}`}
        type="range"
        min={min}
        max={max}
        value={value}
        aria-valuetext={shown}
        onChange={(e) => set(Number(e.target.value))}
        style={{ "--p": (value - min) / (max - min) } as React.CSSProperties}
      />
    </div>
  );

  return (
    <section className="calc on-cobalt sec" aria-labelledby={`${id}t`} id="calculator">
      <div className="wrap calc-head">
        <h2 id={`${id}t`} className="d2" data-reveal="rise">
          {c.title[locale]}
        </h2>
        <p className="lead">{c.lead[locale]}</p>
      </div>
      <div className="wrap calc-grid">
        <div className="calc-in">
          <div className="calc-trades" role="group" aria-label={c.tradesLabel[locale]}>
            <p>{c.tradesLabel[locale]}</p>
            <div>
              {c.trades.map((t) => (
                <button key={t.id} type="button" aria-pressed={sale === t.sale} onClick={() => setSale(t.sale)}>
                  {t.label[locale]}
                  <span className="num">{usd(t.sale)}</span>
                </button>
              ))}
            </div>
          </div>
          {slider("a", c.calls[locale], calls, String(calls), 1, 30, setCalls)}
          {slider("b", c.share[locale], share, String(share), 1, 10, setShare)}
          {slider("c", c.sale[locale], SALES.indexOf(sale), usd(sale), 0, SALES.length - 1, (i) => setSale(SALES[i]))}
        </div>
        <div className="calc-out">
          <p className="calc-label">{c.out[locale]}</p>
          <p className="calc-num">
            <Digits value={month} />
          </p>
          <p className="calc-year num">
            {usd(month * 12)} {c.year[locale]}
          </p>
          <p className="calc-note">{c.note[locale]}</p>
          <Link className="link" href={to(locale, "/solutions/missed-call-text-back")}>
            {c.cta[locale]}
          </Link>
        </div>
      </div>
    </section>
  );
}
