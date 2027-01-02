import Link from "next/link";
import { UI } from "@/content/site/common";
import { INDUSTRIES } from "@/content/site/industries";
import { SERVE_PAGE as P } from "@/content/site/pages";
import type { Locale } from "@/i18n/types";
import { to } from "@/lib/site/routes";
import { CtaBand } from "../CtaBand";
import { JsonLd } from "../JsonLd";
import { NAV } from "@/content/site/common";
import { breadcrumbList } from "@/lib/site/jsonld";
import { PageHead, TradeCards } from "./parts";

export function ServePage({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd
        data={breadcrumbList(locale, [
          { name: locale === "es" ? "Inicio" : "Home", path: "/" },
          { name: NAV.serve.label[locale], path: "/who-we-serve" },
        ])}
      />
      <PageHead title={P.title[locale]} lead={P.lead[locale]} />
      <section className="wrap sec-b">
        <h2 className="sr">{P.metaTitle[locale]}</h2>
        <TradeCards items={INDUSTRIES} locale={locale} />
        <div className="other">
          <h2 className="d3">{P.other.title[locale]}</h2>
          <p className="muted">{P.other.body[locale]}</p>
          <Link href={to(locale, "/contact")} className="btn btn-line">
            {UI.preview[locale]}
          </Link>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
