import Link from "next/link";
import { siteConfig, smsPreviewHref } from "@/config/site";
import { FOOTER, NAV, UI } from "@/content/site/common";
import { INDUSTRIES } from "@/content/site/industries";
import { SOLUTIONS } from "@/content/site/solutions";
import type { Locale } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { demoHref, to } from "@/lib/site/routes";
import { Logo } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  const phone = siteConfig.contactPhone;
  const sms = smsPreviewHref(locale);
  return (
    <footer className="foot">
      <div className="wrap foot-top">
        <p className="foot-line">{FOOTER.line[locale]}</p>
        <nav className="foot-nav" aria-label={UI.footerNav[locale]}>
          <div>
            <h2>{NAV.solutions.label[locale]}</h2>
            <ul>
              {SOLUTIONS.map((s) => (
                <li key={s.slug}>
                  <Link href={to(locale, `/solutions/${s.slug}`)}>{s.name[locale]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{NAV.serve.label[locale]}</h2>
            <ul>
              {INDUSTRIES.map((n) => (
                <li key={n.slug}>
                  <Link href={to(locale, `/who-we-serve/${n.slug}`)}>{n.name[locale]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{FOOTER.company[locale]}</h2>
            <ul>
              <li><Link href={to(locale, "/why-serma")}>{NAV.why.label[locale]}</Link></li>
              <li><Link href={to(locale, "/about")}>{NAV.about[locale]}</Link></li>
              <li><Link href={to(locale, "/work")}>{NAV.work[locale]}</Link></li>
              <li><Link href={to(locale, "/pricing")}>{NAV.pricing[locale]}</Link></li>
              <li><a href={asset(demoHref(locale))}>{UI.demo[locale]}</a></li>
            </ul>
          </div>
          <div>
            <h2>{FOOTER.reach[locale]}</h2>
            <ul>
              {phone ? <li><a href={`tel:${phone.e164}`}>{phone.display}</a></li> : null}
              {sms ? <li><a href={sms}>{UI.text[locale]}</a></li> : null}
              <li><a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a></li>
              <li><Link href={to(locale, "/contact")}>{UI.preview[locale]}</Link></li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="foot-mark wrap" aria-hidden="true" data-reveal="swoosh">
        <Logo />
      </div>
      <div className="wrap foot-end">
        <p>{`© ${new Date().getFullYear()} ${siteConfig.legalEntity}. ${FOOTER.rights[locale]}`}</p>
        <ul>
          <li><Link href={to(locale, "/privacy")}>{FOOTER.privacy[locale]}</Link></li>
          <li><Link href={to(locale, "/terms")}>{FOOTER.terms[locale]}</Link></li>
          <li><Link href={to(locale, "/disclaimer")}>{FOOTER.disclaimer[locale]}</Link></li>
        </ul>
        <p className="foot-note">{FOOTER.note[locale]}</p>
      </div>
    </footer>
  );
}
