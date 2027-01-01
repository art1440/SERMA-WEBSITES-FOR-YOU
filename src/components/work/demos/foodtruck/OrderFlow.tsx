"use client";

import { useLayoutEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { foodtruck as c } from "@/data/demos/foodtruck";
import type { L10n } from "@/i18n/types";
import { useDemoBookingState } from "../../DemoShell";
import { Choice, DemoDrawer, DRAWER_THEMES, Field, fieldClass } from "../../interactive/DemoDrawer";
import { Confirm, Primary } from "../../interactive/FlowParts";
import { upcomingDays } from "../../interactive/hours";
import { clearCart, useCart } from "./cart";
import { Stepper } from "./Stepper";

const theme = "foodtruck";

/** The order drawer: the same ticket as on the page, a name and a time. Catering is a short request form. */
export function OrderFlow() {
  const { locale } = useLanguage();
  const L = (v: L10n) => v[locale];
  const { bookingOpen, bookingIntent, closeBooking } = useDemoBookingState();
  const { cart, lines, total } = useCart();
  const catering = bookingIntent === "catering";
  const [name, setName] = useState("");
  const [when, setWhen] = useState(0);
  const [guests, setGuests] = useState("80");
  const [day, setDay] = useState(0);
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState<string[] | null>(null);
  const t = DRAWER_THEMES[theme];
  const days = upcomingDays(4).map((d) => d.toLocaleDateString(locale === "es" ? "es-US" : "en-US", { weekday: "short", month: "short", day: "numeric" }));

  useLayoutEffect(() => {
    if (bookingOpen) setSent(null);
  }, [bookingOpen]);

  const close = () => {
    if (sent && !catering) clearCart();
    closeBooking();
  };

  return (
    <DemoDrawer open={bookingOpen} onClose={close} title={L(catering ? c.flow.cateringTitle : c.flow.title)} theme={theme}>
      {sent ? (
        <Confirm theme={theme} title={L(catering ? c.flow.asked : c.flow.sent)} lines={sent} onClose={close} />
      ) : catering ? (
        <div className="space-y-4">
          <Field theme={theme} label={L(c.flow.guests)}>
            <select className={fieldClass(theme)} value={guests} onChange={(e) => setGuests(e.target.value)}>
              {["40", "80", "120", "180", "250"].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </Field>
          <div>
            <p className={`mb-1.5 text-[0.8125rem] font-semibold ${t.muted}`}>{L(c.flow.date)}</p>
            <div className="grid grid-cols-2 gap-2">
              {days.map((d, i) => (
                <Choice key={d} theme={theme} selected={day === i} onClick={() => setDay(i)}>
                  <span className="font-semibold">{d}</span>
                </Choice>
              ))}
            </div>
          </div>
          <Field theme={theme} label={L(c.flow.phone)}>
            <input className={fieldClass(theme)} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" />
          </Field>
          <Primary theme={theme} disabled={!phone.trim()} onClick={() => setSent([`${guests} ${L(c.flow.guests).toLowerCase()}`, days[day], phone])}>
            {L(c.flow.ask)}
          </Primary>
        </div>
      ) : (
        <div className="space-y-5">
          <ul className="ej-pick">
            {c.menu.items.map((d) => (
              <li key={d.id}>
                <span>
                  <strong>{L(d.name)}</strong>
                  {` $${d.price}`}
                </span>
                <Stepper dish={d} count={cart[d.id] ?? 0} L={L} />
              </li>
            ))}
          </ul>
          <div>
            <p className={`mb-1.5 text-[0.8125rem] font-semibold ${t.muted}`}>{L(c.flow.when)}</p>
            <div className="grid grid-cols-3 gap-2">
              {c.flow.times.map((v, i) => (
                <Choice key={v.en} theme={theme} selected={when === i} onClick={() => setWhen(i)}>
                  <span className="block text-center text-[0.875rem] font-semibold">{L(v)}</span>
                </Choice>
              ))}
            </div>
          </div>
          <Field theme={theme} label={L(c.flow.name)}>
            <input className={fieldClass(theme)} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" />
          </Field>
          <Primary
            theme={theme}
            disabled={!lines.length || !name.trim()}
            onClick={() => setSent([...lines.map((l) => `${l.count} × ${L(l.dish.name)}`), `${L(c.flow.pay)}: $${total}`, `${name}, ${L(c.flow.times[when]).toLowerCase()}`])}
          >
            {`${L(c.flow.send)}${total ? `, $${total}` : ""}`}
          </Primary>
        </div>
      )}
    </DemoDrawer>
  );
}
