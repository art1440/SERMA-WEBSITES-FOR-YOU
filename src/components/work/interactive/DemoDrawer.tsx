"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { EASE_EDITORIAL, SPRING_SMOOTH } from "@/lib/motion";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { demoFlowCopy } from "./copy";

type Theme = {
  overlay: string;
  panel: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string;
  line: string;
  field: string;
};

export const DRAWER_THEMES = {
  barbershop: {
    overlay: "bg-black/70",
    panel: "bg-[#1E1916]",
    text: "text-[#F3EBDE]",
    muted: "text-[#B9AC9B]",
    accent: "bg-[#FFD59A]",
    accentText: "text-[#14110F]",
    line: "border-[#F3EBDE]/15",
    field: "border-[#F3EBDE]/25 bg-[#14110F] text-[#F3EBDE]",
  },
  salon: {
    overlay: "bg-[#3B1F2B]/55",
    panel: "bg-[#F6E9EA]",
    text: "text-[#3B1F2B]",
    muted: "text-[#6E4E5A]",
    accent: "bg-[#9B4A6B]",
    accentText: "text-[#F6E9EA]",
    line: "border-[#3B1F2B]/15",
    field: "border-[#3B1F2B]/20 bg-white text-[#3B1F2B]",
  },
  beauty: {
    overlay: "bg-black/65",
    panel: "bg-[#26352D]",
    text: "text-[#E8EFE9]",
    muted: "text-[#B4C4B9]",
    accent: "bg-[#9CC5A6]",
    accentText: "text-[#1E2A24]",
    line: "border-[#E8EFE9]/15",
    field: "border-[#E8EFE9]/20 bg-[#1E2A24] text-[#E8EFE9]",
  },
  restaurant: {
    overlay: "bg-black/70",
    panel: "bg-[#1E0907]",
    text: "text-[#F7E4CF]",
    muted: "text-[#D4B49A]",
    accent: "bg-[#E0902F]",
    accentText: "text-[#2A0F0C]",
    line: "border-[#F7E4CF]/15",
    field: "border-[#F7E4CF]/25 bg-[#2A0F0C] text-[#F7E4CF]",
  },
  contractor: {
    overlay: "bg-black/70",
    panel: "bg-[#0A1B31]",
    text: "text-[#E9F0FA]",
    muted: "text-[#C4D5EC]",
    accent: "bg-[#FF7A1A]",
    accentText: "text-[#0F2440]",
    line: "border-[#9BB8E0]/30",
    field: "border-[#9BB8E0]/35 bg-[#0F2440] text-[#E9F0FA]",
  },
  service: {
    overlay: "bg-[#0C3A36]/55",
    panel: "bg-white",
    text: "text-[#0C3A36]",
    muted: "text-[#3F625E]",
    accent: "bg-[#FFD23F]",
    accentText: "text-[#0C3A36]",
    line: "border-[#0C3A36]/15",
    field: "border-[#0C3A36]/20 bg-[#EAF6F4] text-[#0C3A36]",
  },
  foodtruck: {
    overlay: "bg-[#1C0D12]/70",
    panel: "bg-[#FFF1D8]",
    text: "text-[#1C0D12]",
    muted: "text-[#6B4A52]",
    accent: "bg-[#1C0D12]",
    accentText: "text-[#FFF1D8]",
    line: "border-[#1C0D12]/20",
    field: "border-[#1C0D12]/25 bg-white text-[#1C0D12]",
  },
  auto: {
    overlay: "bg-black/75",
    panel: "bg-[#1F2226]",
    text: "text-[#FBFBFA]",
    muted: "text-[#A9AFB6]",
    accent: "bg-[#CF1F1A]",
    accentText: "text-white",
    line: "border-white/15",
    field: "border-white/25 bg-[#15171A] text-[#FBFBFA]",
  },
} as const satisfies Record<string, Theme>;

export type DrawerThemeId = keyof typeof DRAWER_THEMES;

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  theme: DrawerThemeId;
  children: ReactNode;
};

/** Bottom sheet on phones, centred panel on desktop. Traps focus and closes on Escape. */
export function DemoDrawer({ open, onClose, title, theme, children }: Props) {
  const { locale } = useLanguage();
  const reduced = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);
  const t = DRAWER_THEMES[theme];
  const titleId = `demo-drawer-${theme}`;

  const sheet = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.15 } }
    : {
        initial: { opacity: 0, y: 36 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 20 },
        transition: SPRING_SMOOTH,
      };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center md:items-center md:p-6">
          <motion.div
            className={`absolute inset-0 ${t.overlay}`}
            onClick={onClose}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={`relative flex max-h-[min(92svh,760px)] w-full flex-col overflow-hidden rounded-t-3xl shadow-2xl md:max-w-lg md:rounded-3xl ${t.panel} ${t.text}`}
            style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))", fontFamily: "var(--demo-body), var(--font-sans, system-ui, sans-serif)" } as CSSProperties}
            {...sheet}
          >
            <div className={`flex items-start justify-between gap-4 border-b px-5 py-4 ${t.line}`}>
              <h2 id={titleId} className="demo-display text-[1.375rem] leading-tight">
                {title}
              </h2>
              <button
                type="button"
                data-autofocus
                onClick={onClose}
                aria-label={demoFlowCopy.close[locale]}
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${t.muted} hover:opacity-80`}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Choice({
  selected,
  onClick,
  children,
  theme,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
  theme: DrawerThemeId;
}) {
  const t = DRAWER_THEMES[theme];
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`w-full rounded-2xl border px-4 py-3 text-left transition-colors duration-200 ${
        selected ? `${t.accent} ${t.accentText} border-transparent` : `${t.line} ${t.field} hover:opacity-90`
      }`}
    >
      {children}
    </button>
  );
}

export function Field({
  label,
  theme,
  children,
}: {
  label: string;
  theme: DrawerThemeId;
  children: ReactNode;
}) {
  const t = DRAWER_THEMES[theme];
  return (
    <label className="block">
      <span className={`mb-1.5 block text-[0.8125rem] font-semibold ${t.muted}`}>{label}</span>
      {children}
    </label>
  );
}

export function fieldClass(theme: DrawerThemeId) {
  return `h-12 w-full rounded-xl border px-3 text-[1rem] outline-none focus-visible:ring-2 ${DRAWER_THEMES[theme].field}`;
}
