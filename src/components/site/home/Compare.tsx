import { Check } from "lucide-react";
import Link from "next/link";
import { UI } from "@/content/site/common";
import { HOME } from "@/content/site/home";
import { TIERS, usd } from "@/data/pricing";
import type { Locale } from "@/i18n/types";
import { to } from "@/lib/site/routes";

/** Two invoices for the same seven systems, printed line by line as they scroll in. */
export function Compare({ locale, link = true, level = "h2" }: { locale: Locale; link?: boolean; level?: "h2" }) {
  const c = HOME.compare;
  const H = level;
  const partner = TIERS.find((t) => t.id === "partner")!;
  return (
    <section className="comp sec sec-panel" id="compare" aria-labelledby="comp-title">
      <div className="wrap">
        <div className="sec-head split">
          <H id="comp-title" className="d2" data-reveal="rise">
            {c.title[locale]}
          </H>
          <p className="lead">{c.lead[locale]}</p>
        </div>
        <div className="comp-grid">
          <div className="inv">
            <h3 className="h3">{c.separate[locale]}</h3>
            <ul>
              {c.items.map((it, i) => (
                <li key={it.name.en} data-reveal="" style={{ "--i": i } as React.CSSProperties}>
                  <span>{it.name[locale]}</span>
                  <span className="num">{usd(it.price)}</span>
                </li>
              ))}
            </ul>
            <p className="inv-total">
              <span>{c.total[locale]}</span>
              <strong className="num">{c.separateTotal[locale]}</strong>
            </p>
            <p className="inv-note">{c.separateNote[locale]}</p>
          </div>
          <div className="inv inv-us on-cobalt">
            <h3 className="h3">
              {c.serma[locale]}, {partner.name[locale]}
            </h3>
            <ul>
              {c.items.map((it, i) => (
                <li key={it.name.en} data-reveal="" style={{ "--i": i + 2 } as React.CSSProperties}>
                  <span>{it.name[locale]}</span>
                  <span>
                    <Check aria-hidden="true" size={18} strokeWidth={2} />
                    {UI.included[locale]}
                  </span>
                </li>
              ))}
            </ul>
            <p className="inv-total">
              <span>{c.total[locale]}</span>
              <strong className="num">{usd(partner.price.amount)}</strong>
            </p>
            <p className="inv-note">{c.sermaNote[locale]}</p>
          </div>
        </div>
        <div className="comp-foot">
          <p className="small muted">{c.footnote[locale]}</p>
          {link ? (
            <Link className="link" href={to(locale, "/why-serma")}>
              {c.link[locale]}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
