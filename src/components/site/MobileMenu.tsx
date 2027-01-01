"use client";

import { ChevronDown, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { siteConfig, smsPreviewHref } from "@/config/site";
import { FOOTER, NAV, UI } from "@/content/site/common";
import { INDUSTRIES } from "@/content/site/industries";
import { SOLUTIONS } from "@/content/site/solutions";
import type { Locale } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { demoHref, to } from "@/lib/site/routes";
import { LanguageLink } from "./Language";
import { Logo } from "./Logo";

/** Full-screen menu for phones and small tablets. A native modal dialog, so focus and Esc just work. */
export function MobileMenu({
  locale,
  open,
  onClose,
  onLogin,
  langHref,
}: {
  locale: Locale;
  open: boolean;
  onClose: () => void;
  onLogin: () => void;
  langHref: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.classList.add("is-locked");
    }
    if (!open && d.open) d.close();
    return () => document.documentElement.classList.remove("is-locked");
  }, [open]);

  const group = (label: string, children: ReactNode) => (
    <details name="mobile-menu">
      <summary>
        {label}
        <ChevronDown aria-hidden="true" size={22} strokeWidth={1.5} />
      </summary>
      <ul>{children}</ul>
    </details>
  );
  const sms = smsPreviewHref(locale);
  const phone = siteConfig.contactPhone;

  return (
    <dialog ref={ref} id="mobile-menu" className="mm" aria-label={UI.menu[locale]} onClose={onClose}>
      <div className="mm-top wrap">
        <Link href={to(locale, "/")} aria-label={UI.home[locale]} onClick={onClose} className="head-logo">
          <Logo />
        </Link>
        <button type="button" className="head-burger" onClick={onClose}>
          <X aria-hidden="true" size={20} strokeWidth={1.75} />
          {UI.close[locale]}
        </button>
      </div>
      <nav className="mm-nav wrap" aria-label={UI.mainNav[locale]}>
        {group(
          NAV.solutions.label[locale],
          <>
            {SOLUTIONS.map((s) => (
              <li key={s.slug}>
                <Link href={to(locale, `/solutions/${s.slug}`)} onClick={onClose}>
                  <strong>{s.name[locale]}</strong>
                  <span>{s.line[locale]}</span>
                </Link>
              </li>
            ))}
            <li>
              <a href={asset(demoHref(locale))}>
                <strong>{NAV.solutions.demoTitle[locale]}</strong>
                <span>{NAV.solutions.demoLine[locale]}</span>
              </a>
            </li>
          </>,
        )}
        {group(
          NAV.serve.label[locale],
          INDUSTRIES.map((n) => (
            <li key={n.slug}>
              <Link href={to(locale, `/who-we-serve/${n.slug}`)} onClick={onClose}>
                <strong>{n.name[locale]}</strong>
                <span>{n.line[locale]}</span>
              </Link>
            </li>
          )),
        )}
        {group(
          NAV.why.label[locale],
          NAV.why.items.map((i) => (
            <li key={i.href}>
              <Link href={to(locale, i.href)} onClick={onClose}>
                <strong>{i.name[locale]}</strong>
                <span>{i.line[locale]}</span>
              </Link>
            </li>
          )),
        )}
        <Link className="mm-link" href={to(locale, "/pricing")} onClick={onClose}>
          {NAV.pricing[locale]}
        </Link>
        <Link className="mm-link" href={to(locale, "/about")} onClick={onClose}>
          {NAV.about[locale]}
        </Link>
        <Link className="mm-link" href={to(locale, "/contact")} onClick={onClose}>
          {NAV.contact[locale]}
        </Link>
      </nav>
      <div className="mm-foot wrap">
        <Link href={to(locale, "/contact")} className="btn btn-solid" onClick={onClose}>
          {UI.preview[locale]}
        </Link>
        <p className="mm-reach">
          {phone ? <a href={`tel:${phone.e164}`}>{`${UI.call[locale]} ${phone.display}`}</a> : null}
          {sms ? <a href={sms}>{UI.text[locale]}</a> : null}
          <button
            type="button"
            onClick={() => {
              onClose();
              onLogin();
            }}
          >
            {UI.login[locale]}
          </button>
          <LanguageLink locale={locale} href={langHref} />
        </p>
        <p className="sr">{FOOTER.line[locale]}</p>
      </div>
    </dialog>
  );
}
