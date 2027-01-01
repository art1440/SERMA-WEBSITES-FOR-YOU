"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { demoFlowCopy } from "./copy";
import { DRAWER_THEMES, type DrawerThemeId } from "./DemoDrawer";

/** Buttons and the confirmation step every booking, order and quote drawer shares. */
export function Primary({
  theme,
  children,
  onClick,
  disabled,
}: {
  theme: DrawerThemeId;
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  const t = DRAWER_THEMES[theme];
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`mt-5 inline-flex h-12 w-full items-center justify-center rounded-full text-[0.9375rem] font-semibold disabled:opacity-40 ${t.accent} ${t.accentText}`}
    >
      {children}
    </button>
  );
}

export function Ghost({ theme, children, onClick }: { theme: DrawerThemeId; children: ReactNode; onClick: () => void }) {
  const t = DRAWER_THEMES[theme];
  return (
    <button type="button" onClick={onClick} className={`mt-3 inline-flex h-11 w-full items-center justify-center text-[0.9375rem] font-semibold ${t.muted}`}>
      {children}
    </button>
  );
}

export function Confirm({
  theme,
  title,
  lines,
  onClose,
}: {
  theme: DrawerThemeId;
  title: string;
  lines: string[];
  onClose: () => void;
}) {
  const { locale } = useLanguage();
  const t = DRAWER_THEMES[theme];
  return (
    <div>
      <p className={`text-[0.75rem] font-semibold uppercase tracking-[0.16em] ${t.muted}`}>{title}</p>
      <ul className="mt-4 space-y-2 text-[1.0625rem] leading-snug">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p className={`mt-5 text-[0.875rem] leading-relaxed ${t.muted}`}>{demoFlowCopy.sampleNote[locale]}</p>
      <Primary theme={theme} onClick={onClose}>
        {demoFlowCopy.close[locale]}
      </Primary>
    </div>
  );
}
