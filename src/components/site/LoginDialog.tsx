"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";
import { LOGIN, UI } from "@/content/site/common";
import type { Locale } from "@/i18n/types";
import { to } from "@/lib/site/routes";

/** Explains how client access works. It asks for no credentials: clients use their own sign-in link. */
export function LoginDialog({ locale, open, onClose }: { locale: Locale; open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="login-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="dialog-in">
        <button type="button" className="dock-x dialog-x" aria-label={UI.close[locale]} onClick={onClose}>
          <X aria-hidden="true" size={20} strokeWidth={1.75} />
        </button>
        <h2 id="login-title" className="h3">
          {LOGIN.title[locale]}
        </h2>
        <p>{LOGIN.body[locale]}</p>
        <ol className="dialog-steps">
          {LOGIN.steps[locale].map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <p className="row">
          <Link href={to(locale, "/contact")} className="btn btn-solid" onClick={onClose}>
            {UI.preview[locale]}
          </Link>
          <a href={`mailto:${siteConfig.contactEmail}`} className="btn btn-line">
            {LOGIN.mail[locale]}
          </a>
        </p>
      </div>
    </dialog>
  );
}
