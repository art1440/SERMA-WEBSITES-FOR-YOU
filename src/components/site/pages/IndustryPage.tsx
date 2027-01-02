import Link from "next/link";
import { NAV, UI } from "@/content/site/common";
import { industry } from "@/content/site/industries";
import { INDUSTRY_PAGE as P } from "@/content/site/pages";
import { solution } from "@/content/site/solutions";
import type { DemoId } from "@/data/demos";
import type { Locale } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { breadcrumbList } from "@/lib/site/jsonld";
import { demoHref, to } from "@/lib/site/routes";
import { CtaBand } from "../CtaBand";
import { Faq } from "../Faq";
import { WorkCard } from "../home/Work";
import { SystemIcon } from "../icons";
import { JsonLd } from "../JsonLd";
import { PhoneFrame, PhoneThread } from "../Phone";
import { Picture } from "../Picture";

export function IndustryPage({ slug, locale }: { slug: string; locale: Locale }) {
  const n = industry(slug);
  return (
    <>
      <JsonLd
        data={breadcrumbList(locale, [
          { name: locale === "es" ? "Inicio" : "Home", path: "/" },
          { name: NAV.serve.label[locale], path: "/who-we-serve" },
          { name: n.name[locale], path: `/who-we-serve/${n.slug}` },
        ])}
      />
      <section className="ind on-ink">
        <Picture pic={n.picture} locale={locale} sizes="100vw" eager className="ind-pic" />
        <div className="wrap ind-in">
          <h1 className="d1">
            <span className="hero-line">
              <span>{n.title[locale]}</span>
            </span>
          </h1>
          <div className="ph-side">
            <p className="lead">{n.lead[locale]}</p>
            <p className="row">
              <Link href={to(locale, `/contact?trade=${n.slug}`)} className="btn btn-solid btn-lg">
                {UI.preview[locale]}
              </Link>
              <a href={asset(demoHref(locale, n.demo))} className="link">
                {P.tryDemo[locale]}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="sec-b">
        <div className="wrap">
          <p className="lead">{n.answer[locale]}</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2 className="d2 mb" data-reveal="rise">
            {P.leaks[locale]}
          </h2>
          <ul className="leaks">
            {n.leaks.map((l, i) => (
              <li key={l.title.en} data-reveal="" style={{ "--i": i } as React.CSSProperties}>
                <h3 className="d3">{l.title[locale]}</h3>
                <p className="muted">{l.body[locale]}</p>
                <Link href={to(locale, `/solutions/${l.system}`)}>
                  <SystemIcon slug={l.system} size={24} />
                  <span>
                    {P.covers[locale]}
                    <strong>{solution(l.system).name[locale]}</strong>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ind-scene on-cobalt">
        <div className="wrap ind-scene-in">
          <div className="ind-phone">
            <PhoneFrame time={n.scene.time} label={`${UI.example[locale]}: ${UI.textMessage[locale]}, ${n.scene.business}`}>
              <PhoneThread scene={n.scene} locale={locale} />
            </PhoneFrame>
          </div>
          <div className="ind-pay">
            <h2 className="h3">{P.payback[locale]}</h2>
            <p className="d2">{n.payback[locale]}</p>
            <p className="muted">{P.sceneBody[locale]}</p>
            <Link className="link" href={to(locale, "/#calculator")}>
              {P.calc[locale]}
            </Link>
          </div>
        </div>
      </section>

      {n.examples.length ? (
        <section className="sec">
          <div className="wrap">
            <h2 className="d2 mb" data-reveal="rise">
              {P.sites[locale]}
            </h2>
            <ul className={`works works-${n.examples.length}`}>
              {n.examples.map((id) => (
                <li key={id}>
                  <WorkCard id={id as DemoId} locale={locale} sizes="(min-width: 900px) 44rem, 92vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <section className="sec sec-panel">
        <div className="wrap">
          <Faq items={n.faq} locale={locale} />
        </div>
      </section>
      <CtaBand locale={locale} query={`?trade=${n.slug}`} />
    </>
  );
}
