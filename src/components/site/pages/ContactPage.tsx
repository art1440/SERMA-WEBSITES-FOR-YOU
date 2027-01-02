import { siteConfig, smsPreviewHref } from "@/config/site";
import { CONTACT_PAGE as P } from "@/content/site/pages";
import type { Locale } from "@/i18n/types";
import { EnquiryForm } from "../EnquiryForm";
import { JsonLd } from "../JsonLd";
import { NAV } from "@/content/site/common";
import { breadcrumbList } from "@/lib/site/jsonld";
import { PageHead } from "./parts";

export function ContactPage({ locale }: { locale: Locale }) {
  const phone = siteConfig.contactPhone;
  const sms = smsPreviewHref(locale);
  return (
    <>
      <JsonLd
        data={breadcrumbList(locale, [
          { name: locale === "es" ? "Inicio" : "Home", path: "/" },
          { name: NAV.contact[locale], path: "/contact" },
        ])}
      />
      <PageHead
        title={P.title[locale]}
        lead={`${P.lead[locale]} ${locale === "es" ? `Atendemos negocios en ${siteConfig.serviceArea.es}.` : `We serve businesses in ${siteConfig.serviceArea.en}.`}`}
      />
      <section className="wrap contact" id="enquire">
        <div className="contact-form">
          <EnquiryForm locale={locale} />
        </div>
        <div className="contact-side">
          <dl className="reach">
            {phone ? (
              <div>
                <dt>{P.call[locale]}</dt>
                <dd>
                  <a className="num" href={`tel:${phone.e164}`}>
                    {phone.display}
                  </a>
                </dd>
              </div>
            ) : null}
            {sms && phone ? (
              <div>
                <dt>{P.text[locale]}</dt>
                <dd>
                  <a className="num" href={sms}>
                    {phone.display}
                  </a>
                </dd>
              </div>
            ) : null}
            <div>
              <dt>{P.email[locale]}</dt>
              <dd>
                <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
              </dd>
            </div>
          </dl>
          <h2 className="h3">{P.next.title[locale]}</h2>
          <ol className="after">
            {P.next.steps.map((s) => (
              <li key={s.en}>{s[locale]}</li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
