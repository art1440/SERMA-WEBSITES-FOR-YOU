import Link from "next/link";
import { UI } from "@/content/site/common";
import { HOME } from "@/content/site/home";
import type { Locale } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { demoHref, to } from "@/lib/site/routes";
import { Faq } from "../Faq";
import { Finale } from "../Finale";
import { AboutTeaser } from "./AboutTeaser";
import { Calc } from "./Calc";
import { Compare } from "./Compare";
import { Plans } from "./Plans";
import { Serve } from "./Serve";
import { Stage } from "./Stage";
import { Statement } from "./Statement";
import { Story } from "./Story";
import { Work } from "./Work";

export function HomePage({ locale }: { locale: Locale }) {
  const h = HOME.hero;
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <h1 className="d1">
            <span className="hero-line">
              <span>{h.line1[locale]}</span>
            </span>{" "}
            <span className="hero-line">
              <span>{h.line2[locale]}</span>
            </span>
          </h1>
          <div className="hero-side">
            <p className="lead">{h.sub[locale]}</p>
            <p className="row">
              <Link href={to(locale, "/contact")} className="btn btn-solid btn-lg">
                {UI.preview[locale]}
              </Link>
              <a href={asset(demoHref(locale))} className="link">
                {UI.demo[locale]}
              </a>
            </p>
          </div>
        </div>
      </section>
      <Stage locale={locale} />
      <Statement locale={locale} />
      <Calc locale={locale} />
      <Story locale={locale} />
      <Serve locale={locale} />
      <Compare locale={locale} />
      <Work locale={locale} />
      <Plans locale={locale} />
      <AboutTeaser locale={locale} />
      <section className="sec sec-panel">
        <div className="wrap">
          <Faq items={HOME.faq} locale={locale} />
        </div>
      </section>
      <Finale locale={locale} />
    </>
  );
}
