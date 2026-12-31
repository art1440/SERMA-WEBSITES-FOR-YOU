"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig, smsPreviewHref } from "@/config/site";
import { UI } from "@/content/site/common";
import type { Locale } from "@/i18n/types";
import { neutral, to } from "@/lib/site/routes";

/** Phones only: call, text or ask for a preview, one thumb away. Steps aside near a form or the footer. */
export function CtaDock({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const here = neutral(pathname);
  useEffect(() => {
    let past = false;
    const busy = new Set<Element>();
    const sync = () => setShow(past && busy.size === 0);
    const onScroll = () => {
      const now = window.scrollY > 520;
      if (now !== past) {
        past = now;
        sync();
      }
    };
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.isIntersecting) busy.add(e.target);
        else busy.delete(e.target);
      }
      sync();
    });
    document.querySelectorAll("#enquiry-form, .foot, [data-no-dock]").forEach((el) => io.observe(el));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  const phone = siteConfig.contactPhone;
  const sms = smsPreviewHref(locale);
  if (here === "/contact") return null;
  return (
    <div className={`dock${show ? " is-on" : ""}`} inert={!show}>
      {phone ? <a className="btn btn-line" href={`tel:${phone.e164}`}>{UI.call[locale]}</a> : null}
      {sms ? <a className="btn btn-line" href={sms}>{UI.text[locale]}</a> : null}
      <Link className="btn btn-solid" href={to(locale, "/contact")}>{UI.previewShort[locale]}</Link>
    </div>
  );
}
