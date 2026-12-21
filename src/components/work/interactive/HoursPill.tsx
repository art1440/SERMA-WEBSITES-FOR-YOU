"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { L10n } from "@/i18n/types";
import { demoFlowCopy } from "./copy";
import { hoursForToday } from "./hours";

export function HoursPill({
  hours,
  location,
  className,
  openClassName,
  closedClassName,
}: {
  hours: { days: L10n; time: L10n }[];
  location: string;
  className?: string;
  openClassName?: string;
  closedClassName?: string;
}) {
  const { locale } = useLanguage();
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
  }, []);

  const rows = hours.map((h) => ({ days: h.days.en, time: h.time[locale] }));
  const status = now ? hoursForToday(rows, now) : null;
  const open = Boolean(status?.open);

  return (
    <p className={className}>
      {status ? (
        <span className={`mr-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.75rem] font-semibold ${open ? openClassName : closedClassName}`}>
          <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${open ? "bg-current" : "bg-current opacity-70"}`} />
          {open ? demoFlowCopy.openNow[locale] : demoFlowCopy.closedNow[locale]}
        </span>
      ) : (
        <span className={`mr-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.75rem] font-semibold ${closedClassName}`}>
          {demoFlowCopy.hours[locale]}
        </span>
      )}
      <span>
        {status
          ? status.todayLabel
            ? `${demoFlowCopy.todayHours[locale]} · ${status.todayLabel}`
            : demoFlowCopy.closedToday[locale]
          : hours.map((h) => `${h.days[locale]} ${h.time[locale]}`).join(" · ")}
        {` · ${location}`}
      </span>
    </p>
  );
}
