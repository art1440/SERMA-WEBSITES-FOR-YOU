import Link from "next/link";
import { siteConfig } from "@/config/site";
import { UI } from "@/content/site/common";
import { HOME } from "@/content/site/home";
import type { Locale } from "@/i18n/types";
import { to } from "@/lib/site/routes";

/** Closing band for inner pages: one question answered, one button, one phone number. */
export function CtaBand({ locale, query = "", title, lead }: { locale: Locale; query?: string; title?: string; lead?: string }) {
  const phone = siteConfig.contactPhone;
  return (
    <section className="cta on-ink">
      <div className="wrap cta-in">
        <div>
          <h2 className="d2" data-reveal="rise">
            {title ?? HOME.finale.title[locale]}
          </h2>
          <p className="lead">{lead ?? HOME.finale.lead[locale]}</p>
        </div>
        <p className="row">
          <Link href={to(locale, `/contact${query}`)} className="btn btn-solid btn-lg">
            {UI.preview[locale]}
          </Link>
          {phone ? (
            <a className="link num" href={`tel:${phone.e164}`}>
              {phone.display}
            </a>
          ) : null}
        </p>
      </div>
    </section>
  );
}
