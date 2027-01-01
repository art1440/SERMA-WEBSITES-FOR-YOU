"use client";

import { useLayoutEffect, useMemo, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { auto } from "@/data/demos/auto";
import { barbershop } from "@/data/demos/barbershop";
import { beauty } from "@/data/demos/beauty";
import { contractor } from "@/data/demos/contractor";
import { foodtruck } from "@/data/demos/foodtruck";
import { restaurant } from "@/data/demos/restaurant";
import { salon } from "@/data/demos/salon";
import { service } from "@/data/demos/service";
import type { DemoId } from "@/data/demos";
import type { L10n } from "@/i18n/types";
import { OrderFlow } from "../demos/foodtruck/OrderFlow";
import { useDemoBookingState } from "../DemoShell";
import { demoFlowCopy } from "./copy";
import { Choice, DemoDrawer, DRAWER_THEMES, Field, fieldClass, type DrawerThemeId } from "./DemoDrawer";
import { DemoStickyBar } from "./DemoStickyBar";
import { Confirm, Ghost, Primary } from "./FlowParts";
import { TIME_SLOTS, upcomingDays } from "./hours";

const PHONES: Record<DemoId, string> = {
  barbershop: barbershop.phone,
  salon: salon.phone,
  beauty: beauty.phone,
  restaurant: restaurant.phone,
  contractor: contractor.phone,
  service: service.phone,
  foodtruck: foodtruck.phone,
  auto: auto.phone,
};

const ADDRESSES: Record<DemoId, string> = {
  barbershop: barbershop.address,
  salon: salon.address,
  beauty: beauty.address,
  restaurant: restaurant.address,
  contractor: contractor.address,
  service: service.address,
  foodtruck: foodtruck.address,
  auto: auto.address,
};

function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function mapsHref(address: string) {
  return `https://maps.google.com/?q=${encodeURIComponent(address)}`;
}

function formatDay(d: Date, locale: "en" | "es") {
  return d.toLocaleDateString(locale === "es" ? "es-US" : "en-US", { weekday: "short", month: "short", day: "numeric" });
}

function AppointmentFlow({
  theme,
  title,
  services,
  people,
  peopleLabel,
  confirmTitle,
}: {
  theme: DrawerThemeId;
  title: string;
  services: { id: string; label: string; price?: string }[];
  people: string[];
  peopleLabel: string;
  confirmTitle: string;
}) {
  const { locale } = useLanguage();
  const { bookingOpen, bookingIntent, closeBooking } = useDemoBookingState();
  const days = useMemo(() => upcomingDays(6), []);
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState(services[0]?.id ?? "");
  const [personIndex, setPersonIndex] = useState(0);
  const person = people[personIndex] ?? people[0] ?? "";
  const [day, setDay] = useState(0);
  const [time, setTime] = useState(TIME_SLOTS[2]);
  const t = DRAWER_THEMES[theme];
  const service = services.find((s) => s.id === serviceId) ?? services[0];

  // "service=skin-fade" or "person=Dre&time=2:30": whatever the visitor already picked on the page is filled in.
  // In a layout effect, so the sheet never shows its first step for a frame before moving on.
  const ids = services.map((s) => s.id).join();
  const names = people.join();
  useLayoutEffect(() => {
    if (!bookingOpen || !bookingIntent) return;
    const want = new URLSearchParams(bookingIntent);
    const wanted = want.get("service");
    const who = names.split(",").indexOf(want.get("person") ?? "");
    const when = want.get("time");
    if (wanted && ids.split(",").includes(wanted)) {
      setServiceId(wanted);
      setStep(1);
    }
    if (who >= 0) setPersonIndex(who);
    if (when && TIME_SLOTS.includes(when)) setTime(when);
  }, [bookingOpen, bookingIntent, ids, names]);

  // The next booking starts clean: nothing picked in this one carries over.
  const resetClose = () => {
    setStep(0);
    setServiceId(services[0]?.id ?? "");
    setPersonIndex(0);
    setDay(0);
    setTime(TIME_SLOTS[2]);
    closeBooking();
  };

  return (
    <DemoDrawer open={bookingOpen} onClose={resetClose} title={title} theme={theme}>
      {step === 0 && (
        <div className="space-y-2">
          <p className={`text-[0.8125rem] font-semibold ${t.muted}`}>{locale === "es" ? "Servicio" : "Service"}</p>
          {services.map((s) => (
            <Choice key={s.id} theme={theme} selected={serviceId === s.id} onClick={() => setServiceId(s.id)}>
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-semibold">{s.label}</span>
                {s.price ? <span>{s.price}</span> : null}
              </span>
            </Choice>
          ))}
          <Primary theme={theme} onClick={() => setStep(1)}>
            {demoFlowCopy.next[locale]}
          </Primary>
        </div>
      )}
      {step === 1 && (
        <div className="space-y-2">
          <p className={`text-[0.8125rem] font-semibold ${t.muted}`}>{peopleLabel}</p>
          {people.map((p, i) => (
            <Choice key={p} theme={theme} selected={personIndex === i} onClick={() => setPersonIndex(i)}>
              <span className="font-semibold">{p}</span>
            </Choice>
          ))}
          <Primary theme={theme} onClick={() => setStep(2)}>
            {demoFlowCopy.next[locale]}
          </Primary>
          <Ghost theme={theme} onClick={() => setStep(0)}>
            {demoFlowCopy.back[locale]}
          </Ghost>
        </div>
      )}
      {step === 2 && (
        <div>
          <p className={`text-[0.8125rem] font-semibold ${t.muted}`}>{locale === "es" ? "Día" : "Day"}</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {days.map((d, i) => (
              <Choice key={d.toISOString()} theme={theme} selected={day === i} onClick={() => setDay(i)}>
                <span className="font-semibold">{formatDay(d, locale)}</span>
              </Choice>
            ))}
          </div>
          <p className={`mt-4 text-[0.8125rem] font-semibold ${t.muted}`}>{locale === "es" ? "Hora" : "Time"}</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((slot) => (
              <Choice key={slot} theme={theme} selected={time === slot} onClick={() => setTime(slot)}>
                <span className="block text-center font-semibold tabular-nums">{slot}</span>
              </Choice>
            ))}
          </div>
          <Primary theme={theme} onClick={() => setStep(3)}>
            {locale === "es" ? "Confirmar" : "Confirm"}
          </Primary>
          <Ghost theme={theme} onClick={() => setStep(1)}>
            {demoFlowCopy.back[locale]}
          </Ghost>
        </div>
      )}
      {step === 3 && (
        <Confirm
          theme={theme}
          title={confirmTitle}
          lines={[service?.label ?? "", person, `${formatDay(days[day], locale)}, ${time}`]}
          onClose={resetClose}
        />
      )}
    </DemoDrawer>
  );
}

function RestaurantFlow() {
  const { locale } = useLanguage();
  const L = (v: L10n) => v[locale];
  const { bookingOpen, bookingIntent, closeBooking } = useDemoBookingState();
  const theme: DrawerThemeId = "restaurant";
  const t = DRAWER_THEMES[theme];
  const pickupItems = useMemo(() => restaurant.menu.courses.filter((c) => c.id !== "catering").flatMap((c) => c.items), []);
  const cateringItems = useMemo(() => restaurant.menu.courses.find((c) => c.id === "catering")?.items ?? [], []);
  const [mode, setMode] = useState<"pickup" | "catering" | "table">("pickup");
  const items = mode === "catering" ? cateringItems : pickupItems;
  const [picked, setPicked] = useState<string>(pickupItems[0]?.id ?? "");
  const [party, setParty] = useState("2");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);
  const [cook, setCook] = useState<string | null>(null);
  const dish = items.find((i) => i.id === picked) ?? items[0];
  const cooked = dish?.id === "ribeye" ? restaurant.doneness.levels.find((l) => l.id === cook) : undefined;

  useLayoutEffect(() => {
    if (!bookingOpen) return;
    // "table", "room", "catering", "pickup", or a dish already chosen on the page: "dish=ribeye&cook=rare".
    const want = new URLSearchParams(bookingIntent ?? "");
    const next = bookingIntent === "room" ? "table" : bookingIntent === "table" || bookingIntent === "catering" ? bookingIntent : "pickup";
    setMode(next);
    setDone(false);
    setParty(bookingIntent === "room" ? "16" : "2");
    setCook(want.get("cook"));
    const list = next === "catering" ? cateringItems : pickupItems;
    setPicked(list.find((i) => i.id === want.get("dish"))?.id ?? list[0]?.id ?? "");
  }, [bookingOpen, bookingIntent, cateringItems, pickupItems]);

  const resetClose = () => {
    setDone(false);
    closeBooking();
  };

  return (
    <DemoDrawer
      open={bookingOpen}
      onClose={resetClose}
      title={locale === "es" ? "Pedido, catering o mesa" : "Order, catering or a table"}
      theme={theme}
    >
      {done ? (
        <Confirm
          theme={theme}
          title={locale === "es" ? "Solicitud lista" : "Request ready"}
          lines={[
            mode === "table"
              ? locale === "es"
                ? `Mesa para ${party}`
                : `Table for ${party}`
              : `${mode === "catering" ? (locale === "es" ? "Catering" : "Catering") : locale === "es" ? "Para recoger" : "Pickup"}: ${dish ? L(dish.name) : ""}${cooked ? `, ${L(cooked.name).toLowerCase()}` : ""}`,
            name || (locale === "es" ? "Sin nombre" : "No name given"),
            phone || restaurant.phone,
          ]}
          onClose={resetClose}
        />
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ["pickup", locale === "es" ? "Recoger" : "Pickup"],
                ["catering", locale === "es" ? "Catering" : "Catering"],
                ["table", locale === "es" ? "Mesa" : "Table"],
              ] as const
            ).map(([id, label]) => (
              <Choice
                key={id}
                theme={theme}
                selected={mode === id}
                onClick={() => {
                  setMode(id);
                  const list = id === "catering" ? cateringItems : pickupItems;
                  setPicked(list[0]?.id ?? "");
                }}
              >
                <span className="block text-center text-[0.875rem] font-semibold">{label}</span>
              </Choice>
            ))}
          </div>
          {mode === "table" ? (
            <Field theme={theme} label={locale === "es" ? "Personas" : "Party size"}>
              <select className={fieldClass(theme)} value={party} onChange={(e) => setParty(e.target.value)}>
                {["2", "3", "4", "5", "6", "8", "10", "16", "24"].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </Field>
          ) : (
            <div className="space-y-2">
              <p className={`text-[0.8125rem] font-semibold ${t.muted}`}>{locale === "es" ? "Plato" : "Dish"}</p>
              {items.map((item) => (
                <Choice key={item.id} theme={theme} selected={picked === item.id} onClick={() => setPicked(item.id)}>
                  <span className="flex justify-between gap-3 font-semibold">
                    <span>{`${L(item.name)}${cooked && item.id === picked ? `, ${L(cooked.name).toLowerCase()}` : ""}`}</span>
                    <span>${item.price}</span>
                  </span>
                </Choice>
              ))}
            </div>
          )}
          <Field theme={theme} label={locale === "es" ? "Nombre" : "Name"}>
            <input className={fieldClass(theme)} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </Field>
          <Field theme={theme} label={locale === "es" ? "Teléfono" : "Phone"}>
            <input className={fieldClass(theme)} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" />
          </Field>
          <Primary theme={theme} onClick={() => setDone(true)} disabled={!name.trim() || !phone.trim()}>
            {locale === "es" ? "Enviar solicitud" : "Send request"}
          </Primary>
        </div>
      )}
    </DemoDrawer>
  );
}

function QuoteFlow({
  theme,
  title,
  types,
  sentTitle,
}: {
  theme: DrawerThemeId;
  title: string;
  types: { id: string; label: string }[];
  sentTitle: string;
}) {
  const { locale } = useLanguage();
  const { bookingOpen, bookingIntent, closeBooking } = useDemoBookingState();
  const [step, setStep] = useState(0);
  const [type, setType] = useState(types[0]?.id ?? "");
  const [place, setPlace] = useState("");
  const [phone, setPhone] = useState("");
  // "type=baths": the job the visitor already picked on the page.
  const ids = types.map((t) => t.id).join();
  useLayoutEffect(() => {
    const want = new URLSearchParams(bookingIntent ?? "").get("type");
    if (bookingOpen && want && ids.split(",").includes(want)) setType(want);
  }, [bookingOpen, bookingIntent, ids]);
  const chosen = types.find((t) => t.id === type)?.label ?? "";

  const resetClose = () => {
    setStep(0);
    setType(types[0]?.id ?? "");
    closeBooking();
  };

  return (
    <DemoDrawer open={bookingOpen} onClose={resetClose} title={title} theme={theme}>
      {step === 0 && (
        <div className="space-y-2">
          {types.map((item) => (
            <Choice key={item.id} theme={theme} selected={type === item.id} onClick={() => setType(item.id)}>
              <span className="font-semibold">{item.label}</span>
            </Choice>
          ))}
          <Primary theme={theme} onClick={() => setStep(1)}>
            {demoFlowCopy.next[locale]}
          </Primary>
        </div>
      )}
      {step === 1 && (
        <div className="space-y-3">
          <Field theme={theme} label={locale === "es" ? "Código postal o dirección" : "ZIP or address"}>
            <input className={fieldClass(theme)} value={place} onChange={(e) => setPlace(e.target.value)} autoComplete="postal-code" />
          </Field>
          <Field theme={theme} label={locale === "es" ? "Teléfono" : "Phone"}>
            <input className={fieldClass(theme)} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" />
          </Field>
          <Primary theme={theme} onClick={() => setStep(2)} disabled={!place.trim() || !phone.trim()}>
            {locale === "es" ? "Pedir cotización" : "Send quote request"}
          </Primary>
          <Ghost theme={theme} onClick={() => setStep(0)}>
            {demoFlowCopy.back[locale]}
          </Ghost>
        </div>
      )}
      {step === 2 && <Confirm theme={theme} title={sentTitle} lines={[chosen, place, phone]} onClose={resetClose} />}
    </DemoDrawer>
  );
}

const STICKY: Record<DemoId, string> = {
  barbershop: "border-[#F3EBDE]/15 bg-[#14110F] text-[#F3EBDE]",
  salon: "border-[#1C1413]/15 bg-[#E9E5E0] text-[#1C1413]",
  beauty: "border-[#FBEEE2]/15 bg-[#07160F] text-[#FBEEE2]",
  restaurant: "border-[#F7EBDD]/15 bg-[#0D0908] text-[#F7EBDD]",
  contractor: "border-white/15 bg-[#14241C] text-[#F8F6F1]",
  service: "border-white/15 bg-[#071519] text-[#F2F6F6]",
  foodtruck: "border-[#1C0D12]/15 bg-[#FFF1D8] text-[#1C0D12]",
  auto: "border-white/15 bg-[#15171A] text-[#FBFBFA]",
};

const STICKY_PRIMARY: Record<DemoId, string> = {
  barbershop: "bg-[#FFD59A] text-[#14110F]",
  salon: "bg-[#1C1413] text-[#E9E5E0]",
  beauty: "bg-[#EFCDB4] text-[#07160F]",
  restaurant: "bg-[#FF6A2B] text-[#120B09]",
  contractor: "bg-[#F1571F] text-[#1E211E]",
  service: "bg-[#FFC34D] text-[#0B1F24]",
  foodtruck: "bg-[#1C0D12] text-[#FFF1D8]",
  auto: "bg-[#CF1F1A] text-white",
};

export function DemoFlows({ id }: { id: DemoId }) {
  const { locale } = useLanguage();
  const L = (v: L10n) => v[locale];
  const { openBooking } = useDemoBookingState();
  const phone = PHONES[id];
  const address = ADDRESSES[id];

  const bookLabel =
    id === "restaurant" || id === "foodtruck"
      ? locale === "es"
        ? "Pedir"
        : "Order"
      : id === "contractor"
        ? locale === "es"
          ? "Cotizar"
          : "Quote"
        : locale === "es"
          ? "Reservar"
          : "Book";

  const secondary =
    id === "foodtruck" ? (
      <a href="#where" className="inline-flex h-12 flex-1 items-center justify-center rounded-full border-2 border-current text-[0.9375rem] font-semibold">
        {L(foodtruck.nav.where)}
      </a>
    ) : id === "restaurant" ? (
      <a
        href={mapsHref(address)}
        target="_blank"
        rel="noreferrer"
        className="inline-flex h-12 flex-1 items-center justify-center rounded-full border-2 border-current text-[0.9375rem] font-semibold"
      >
        {demoFlowCopy.directions[locale]}
      </a>
    ) : (
      <a href={telHref(phone)} className="inline-flex h-12 flex-1 items-center justify-center rounded-full border-2 border-current text-[0.9375rem] font-semibold">
        {demoFlowCopy.call[locale]}
      </a>
    );

  return (
    <>
      <DemoStickyBar className={STICKY[id]}>
        {secondary}
        <button
          type="button"
          data-book
          onClick={() => openBooking(id === "restaurant" ? "pickup" : undefined)}
          className={`inline-flex h-12 flex-1 items-center justify-center rounded-full text-[0.9375rem] font-semibold ${STICKY_PRIMARY[id]}`}
        >
          {bookLabel}
        </button>
      </DemoStickyBar>

      {id === "barbershop" && (
        <AppointmentFlow
          theme="barbershop"
          title={locale === "es" ? "Reserve su silla" : "Book a chair"}
          confirmTitle={locale === "es" ? "Silla reservada" : "Chair booked"}
          peopleLabel={locale === "es" ? "Barbero" : "Barber"}
          people={[locale === "es" ? "Primera silla libre" : "First free chair", ...barbershop.barbers.items.map((b) => b.name)]}
          services={barbershop.services.items.map((s) => ({ id: s.id, label: L(s.name), price: `$${s.price}` }))}
        />
      )}
      {id === "salon" && (
        <AppointmentFlow
          theme="salon"
          title={locale === "es" ? "Reserve su cita" : "Book a visit"}
          confirmTitle={locale === "es" ? "Cita reservada" : "Visit booked"}
          peopleLabel={locale === "es" ? "Colorista" : "Colourist"}
          people={["Camille", "Inès", "Margaux"]}
          services={salon.services.items.map((s) => ({
            id: s.name.en,
            label: L(s.name),
            price: s.amount ? `${s.from ? (locale === "es" ? "desde " : "from ") : ""}$${s.amount}` : L(salon.services.consult),
          }))}
        />
      )}
      {id === "beauty" && (
        <AppointmentFlow
          theme="beauty"
          title={locale === "es" ? "Reserve un tratamiento" : "Book a treatment"}
          confirmTitle={locale === "es" ? "Tratamiento reservado" : "Treatment booked"}
          peopleLabel={locale === "es" ? "Especialista" : "Therapist"}
          people={["Amina", "Jules", "Noor"]}
          services={beauty.treatments.items.map((s) => ({ id: s.name.en, label: L(s.name), price: `$${s.amount}` }))}
        />
      )}
      {id === "restaurant" && <RestaurantFlow />}
      {id === "foodtruck" && <OrderFlow />}
      {id === "auto" && (
        <AppointmentFlow
          theme="auto"
          title={L(auto.flow.title)}
          confirmTitle={L(auto.flow.sent)}
          peopleLabel={L(auto.flow.how)}
          people={auto.flow.ways.map(L)}
          services={auto.prices.items.map((s) => ({ id: s.id, label: L(s.name), price: `${s.from ? `${L(auto.prices.from)} ` : ""}$${s.price}` }))}
        />
      )}
      {id === "contractor" && (
        <QuoteFlow
          theme="contractor"
          title={locale === "es" ? "Pida una cotización rápida" : "Get a fast quote"}
          sentTitle={locale === "es" ? "Solicitud de cotización enviada" : "Quote request sent"}
          types={contractor.services.items.map((s) => ({ id: s.id, label: L(s.name) }))}
        />
      )}
      {id === "service" && (
        <QuoteFlow
          theme="service"
          title={locale === "es" ? "Reserve una visita" : "Book a visit"}
          sentTitle={locale === "es" ? "Solicitud de visita enviada" : "Visit request sent"}
          types={service.services.items.map((s) => ({ id: s.id, label: L(s.name) }))}
        />
      )}
    </>
  );
}
