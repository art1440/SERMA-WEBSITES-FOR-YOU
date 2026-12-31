"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { siteConfig, smsPreviewHref } from "@/config/site";
import { FORM, UI } from "@/content/site/common";
import { INDUSTRIES } from "@/content/site/industries";
import { PRICING_PAGE } from "@/content/site/pages";
import { ENQUIRY as E, phoneValid } from "@/data/enquiry";
import { NICHES } from "@/data/niches";
import { TIERS, usd } from "@/data/pricing";
import type { Locale } from "@/i18n/types";
import { clean, MAX, MIN_FILL_MS } from "@/lib/enquiryFields";
import { onPrefill, type Prefill } from "@/lib/site/prefill";
import { to } from "@/lib/site/routes";

type Status = "idle" | "sending" | "done" | "error";
type Field = "name" | "business" | "phone" | "need" | "consent";
type Box = HTMLInputElement | HTMLTextAreaElement;
const ORDER: Field[] = ["name", "business", "phone", "need", "consent"];

/**
 * Contact form. Submissions go to the Netlify form list "enquiries" (public/__forms.html
 * is the static definition Netlify detects at deploy; field names must match it).
 * Same-origin POST, so the strict CSP's connect-src 'self' still holds and no third
 * party sees the data.
 */
export function EnquiryForm({ locale }: { locale: Locale }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [pkg, setPkg] = useState("");
  const [industry, setIndustry] = useState("");
  const doneRef = useRef<HTMLDivElement>(null);
  const needRef = useRef<HTMLTextAreaElement>(null);
  const lastNeed = useRef("");
  const shownAt = useRef(0);

  // What another button (or the link that opened this page) already knows. Text the visitor typed wins.
  useEffect(() => {
    shownAt.current = Date.now();
    const apply = ({ need, plan }: Prefill) => {
      const t = TIERS.find((x) => x.id === plan);
      if (t) setPkg(t.name.en);
      const box = needRef.current;
      if (need && box && (box.value.trim() === "" || box.value === lastNeed.current)) {
        box.value = need;
        lastNeed.current = need;
      }
    };
    const q = new URLSearchParams(window.location.search);
    const offer = q.get("offer");
    const plan = TIERS.find((t) => t.id === q.get("plan"));
    if (offer === "pilot") apply({ plan: "partner", need: FORM.pilotPrefill[locale] });
    else if (offer === "referral") apply({ need: PRICING_PAGE.referral.prefill[locale] });
    else if (plan) apply({ plan: plan.id, need: FORM.planPrefill[locale](plan.name[locale]) });
    const trade = INDUSTRIES.find((n) => n.slug === q.get("trade"));
    if (trade && NICHES.some((n) => n.label.en === trade.niche)) setIndustry(trade.niche);
    return onPrefill(apply);
  }, [locale]);

  /** Returns a kind message, or "" when the value is fine. Values are cleaned first. */
  function check(name: Field, raw: FormDataEntryValue | null): string {
    if (name === "consent") return raw === "yes" ? "" : E.errConsent[locale];
    const v = clean(raw, MAX[name], name === "need");
    if (name === "need") return "";
    if (!v) return { name: E.errName, business: E.errBusiness, phone: E.errPhone }[name][locale];
    return name === "phone" && !phoneValid(v) ? E.errPhone[locale] : "";
  }

  const setError = (name: Field, msg: string) => setErrors((prev) => ({ ...prev, [name]: msg || undefined }));
  const valueOf = (el: Box) => (el instanceof HTMLInputElement && el.type === "checkbox" ? (el.checked ? "yes" : "") : el.value);

  // Validate when the visitor leaves a box, not on every keystroke. Once a box has been
  // flagged, it re-checks as they fix it so the message clears the moment it is right.
  const box = (name: Field, hint?: string) => ({
    name,
    onBlur: (e: { currentTarget: Box }) => {
      const v = valueOf(e.currentTarget);
      if (v || errors[name]) setError(name, check(name, v));
    },
    onChange: (e: { currentTarget: Box }) => {
      if (errors[name]) setError(name, check(name, valueOf(e.currentTarget)));
    },
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": [errors[name] ? `enquiry-${name}-err` : "", hint ?? ""].filter(Boolean).join(" ") || undefined,
    "aria-required": name === "need" ? undefined : (true as const),
  });

  const err = (name: Field): ReactNode =>
    errors[name] ? (
      <span id={`enquiry-${name}-err`} className="err">
        {errors[name]}
      </span>
    ) : null;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);

    // Check every box; show all messages at once and move focus to the first one that needs attention.
    const found: Partial<Record<Field, string>> = {};
    for (const f of ORDER) {
      const m = check(f, data.get(f));
      if (m) found[f] = m;
    }
    setErrors(found);
    const firstBad = ORDER.find((f) => found[f]);
    if (firstBad) {
      (form.elements.namedItem(firstBad) as HTMLElement | null)?.focus();
      return;
    }

    const finish = () => {
      form.reset();
      setPkg("");
      setIndustry("");
      setStatus("done");
      requestAnimationFrame(() => doneRef.current?.focus());
    };

    // Spam: a filled honeypot or an instant submission is a bot. Look successful, send nothing.
    if (String(data.get("bot-field") ?? "") !== "" || Date.now() - shownAt.current < MIN_FILL_MS) {
      finish();
      return;
    }

    const body = new URLSearchParams({
      "form-name": "enquiries",
      name: clean(data.get("name"), MAX.name),
      business: clean(data.get("business"), MAX.business),
      phone: clean(data.get("phone"), MAX.phone),
      package: clean(data.get("package"), 40),
      industry: clean(data.get("industry"), 60),
      payment: "Monthly",
      need: clean(data.get("need"), MAX.need, true),
      consent: "yes",
      "bot-field": "",
      submitted_on: new Date().toISOString(),
    });

    setStatus("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      finish();
    } catch {
      // Everything typed stays in the boxes; the button is live again for a retry.
      setStatus("error");
    }
  }

  const sending = status === "sending";
  const done = status === "done";
  const optional = <em>({E.optional[locale]})</em>;
  const sms = smsPreviewHref(locale);
  const phone = siteConfig.contactPhone;

  return (
    <form id="enquiry-form" name="enquiries" className="form" onSubmit={onSubmit} noValidate aria-busy={sending} aria-label={UI.preview[locale]}>
      <input type="hidden" name="form-name" value="enquiries" />
      <p className="hp" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      {done ? (
        <div ref={doneRef} tabIndex={-1} role="status" className="form-done">
          <p className="h3">{E.doneTitle[locale]}</p>
          <p className="muted">{E.doneBody[locale]}</p>
        </div>
      ) : null}

      <fieldset disabled={sending} hidden={done} style={done ? { display: "none" } : undefined}>
        <div className="form-2">
          <label className="field">
            <span>{FORM.name[locale]}</span>
            <input type="text" autoComplete="name" maxLength={MAX.name} {...box("name")} />
            {err("name")}
          </label>
          <label className="field">
            <span>{FORM.business[locale]}</span>
            <input type="text" autoComplete="organization" maxLength={MAX.business} {...box("business")} />
            {err("business")}
          </label>
          <label className="field">
            <span>{FORM.phone[locale]}</span>
            <input type="tel" inputMode="tel" autoComplete="tel" maxLength={MAX.phone} {...box("phone", "enquiry-phone-hint")} />
            <small id="enquiry-phone-hint">{FORM.phoneHint[locale]}</small>
            {err("phone")}
          </label>
          <label className="field">
            <span>
              {E.fieldIndustry[locale]} {optional}
            </span>
            <select name="industry" value={industry} onChange={(e) => setIndustry(e.target.value)}>
              <option value="">{E.notSure[locale]}</option>
              {NICHES.map((n) => (
                <option key={n.id} value={n.label.en}>
                  {n.label[locale]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="field">
          <span>
            {E.fieldPackage[locale]} {optional}
          </span>
          <select name="package" value={pkg} onChange={(e) => setPkg(e.target.value)}>
            <option value="">{E.notSure[locale]}</option>
            {TIERS.map((t) => (
              <option key={t.id} value={t.name.en}>
                {`${t.name[locale]} (${usd(t.price.amount)}${UI.mo[locale]})`}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>
            {FORM.need[locale]} {optional}
          </span>
          <textarea ref={needRef} rows={3} maxLength={MAX.need} {...box("need", "enquiry-need-hint")} />
          <small id="enquiry-need-hint">{FORM.needHint[locale]}</small>
        </label>
        <div className="check">
          <input type="checkbox" id="enquiry-consent" value="yes" {...box("consent")} />
          <label htmlFor="enquiry-consent" className="small">
            {FORM.consentA[locale]}
            <Link href={to(locale, "/privacy")}>{FORM.consentPrivacy[locale]}</Link>
            {FORM.consentB[locale]}
            <Link href={to(locale, "/terms")}>{FORM.consentTerms[locale]}</Link>
            {FORM.consentC[locale]}
          </label>
          {err("consent")}
        </div>
        {status === "error" ? (
          <p role="alert" className="err">
            {E.errorTitle[locale]} {E.errorKept[locale]} <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
          </p>
        ) : null}
        <div className="row">
          <button type="submit" className="btn btn-solid" aria-disabled={sending || undefined}>
            {sending ? FORM.sending[locale] : FORM.submit[locale]}
          </button>
          {sms && phone ? (
            <p className="form-note">
              {FORM.orText[locale]} <a href={sms}>{phone.display}</a>
            </p>
          ) : null}
        </div>
        <p className="form-note">{FORM.note[locale]}</p>
      </fieldset>
    </form>
  );
}
