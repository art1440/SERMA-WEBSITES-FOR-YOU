"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mailPreviewHref } from "@/config/site";
import { UI } from "@/content/site/common";
import type { Locale } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { demoHref, neutral, to } from "@/lib/site/routes";

/** Phones only: the live demo, a free preview or an email already written, one thumb away. Steps aside only for a form. */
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
    document.querySelectorAll("#enquiry-form, [data-no-dock]").forEach((el) => io.observe(el));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  const [see, demo] = UI.demoDock[locale];
  if (here === "/contact") return null;
  return (
    <nav className={`dock${show ? " is-on" : ""}`} inert={!show} aria-label={UI.dock[locale]}>
      <a className="btn btn-line" href={asset(demoHref(locale))}>
        <span className="dock-demo">
          <span className="dock-see">{see}</span>
          {demo}
        </span>
      </a>
      <Link className="btn btn-solid" href={to(locale, "/contact")}>{UI.previewShort[locale]}</Link>
      <a className="btn btn-line" href={mailPreviewHref(locale)}>{UI.contact[locale]}</a>
    </nav>
  );
}
