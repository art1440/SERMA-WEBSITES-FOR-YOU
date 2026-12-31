"use client";

import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState, type SyntheticEvent } from "react";
import { LANG_DOCK, UI } from "@/content/site/common";
import type { Locale } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { readLangPref, writeLangPref } from "@/lib/langPref";
import { carried, mirror } from "@/lib/site/routes";

/** Opens this page in the other language, with its plan, fee or section, and remembers the choice on this device. */
export function LanguageLink({ locale, href, className }: { locale: Locale; href: string; className?: string }) {
  const other: Locale = locale === "es" ? "en" : "es";
  // Read when the link is used: the query and hash are not in the static HTML and can change without a render.
  const aim = (e: SyntheticEvent<HTMLAnchorElement>) => {
    e.currentTarget.href = asset(href) + carried(window.location);
  };
  return (
    // A plain <a>: the two languages have separate document shells, so this is always a full page load.
    <a
      href={asset(href)}
      hrefLang={other}
      lang={other}
      aria-label={UI.switchAria[locale]}
      className={className}
      onPointerDown={aim}
      onFocus={aim}
      onClick={(e) => {
        aim(e);
        writeLangPref(other);
      }}
      // Middle click: the new tab reads the stored choice, so it has to be stored first.
      onAuxClick={(e) => {
        if (e.button === 1) writeLangPref(other);
      }}
    >
      {UI.switchTo[locale]}
    </a>
  );
}

/**
 * First-visit language choice. Docked at the bottom of the screen instead of covering it: the page is
 * readable straight away, and it leaves for good once a language is picked or it is dismissed.
 */
export function LanguageDock({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [state, setState] = useState<"off" | "in" | "out">("off");
  useEffect(() => {
    if (readLangPref()) return;
    const id = window.setTimeout(() => setState("in"), 1400);
    return () => window.clearTimeout(id);
  }, []);
  if (state === "off") return null;

  const pick = (l: Locale) => {
    writeLangPref(l);
    if (l !== locale) {
      window.location.assign(asset(mirror(pathname)) + carried(window.location));
      return;
    }
    setState("out");
    window.setTimeout(() => setState("off"), 200);
  };

  return (
    <section className={`dock-lang${state === "out" ? " is-out" : ""}`} aria-label={LANG_DOCK.title[locale]}>
      <p>
        <span lang="en">{LANG_DOCK.title.en}</span>
        <span lang="es">{LANG_DOCK.title.es}</span>
      </p>
      <div>
        <button type="button" lang="en" className={`btn ${locale === "en" ? "btn-solid" : "btn-line"}`} onClick={() => pick("en")}>
          {LANG_DOCK.en}
        </button>
        <button type="button" lang="es" className={`btn ${locale === "es" ? "btn-solid" : "btn-line"}`} onClick={() => pick("es")}>
          {LANG_DOCK.es}
        </button>
        <button type="button" className="dock-x" aria-label={UI.close[locale]} onClick={() => pick(locale)}>
          <X aria-hidden="true" size={18} strokeWidth={1.75} />
        </button>
      </div>
    </section>
  );
}
