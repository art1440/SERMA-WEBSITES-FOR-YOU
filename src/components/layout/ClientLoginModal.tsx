"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, KeyRound, Lock, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useLanguage } from "@/context/LanguageContext";
import { EASE_EDITORIAL } from "@/lib/motion";
import { goToPricing } from "@/lib/scroll";

type Props = { open: boolean; onClose: () => void };

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * "Velvet Rope" client login. No credential fields are collected here — access
 * is provisioned at onboarding — so the modal points to the packages instead.
 * Accessible dialog: focus moves in, Tab is trapped, Esc closes, focus returns.
 */
export function ClientLoginModal({ open, onClose }: Props) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const restoreTo = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = requestAnimationFrame(() => {
      dialogRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement as HTMLElement | null;
      if (!current || !items.includes(current)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreTo?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  const seePricing = () => {
    onClose();
    window.setTimeout(goToPricing, 60);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="login-overlay"
          className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
        >
          <div className="login-modal-scrim absolute inset-0" onClick={onClose} aria-hidden="true" />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
            aria-describedby="login-description"
            className="login-modal relative flex max-h-[92svh] w-full max-w-xl flex-col rounded-t-[28px] sm:rounded-[28px]"
            initial={{ y: 48, opacity: 0, scale: 0.985 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 28, opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          >
            {/* Inner scroller: keeps the glass rim fixed while long content scrolls. */}
            <div className="overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 sm:px-8 sm:pb-8 sm:pt-6">
              {/* Header */}
              <div className="flex items-center justify-between gap-4">
                <p className="login-modal-chip">
                  <Lock aria-hidden="true" size={13} strokeWidth={1.75} />
                  {t.login.eyebrow}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.login.close}
                  className="login-modal-close"
                >
                  <X aria-hidden="true" size={18} strokeWidth={1.75} />
                </button>
              </div>

              <h2
                id="login-title"
                data-autofocus
                tabIndex={-1}
                className="login-modal-title mt-6 text-balance focus:outline-none sm:mt-8"
              >
                {t.login.title}
              </h2>
              <p id="login-description" className="login-modal-body mt-4 text-pretty leading-relaxed">
                {t.login.body}
              </p>

              {/* Decorative locked credential slots — not interactive, nothing is collected. */}
              <div className="mt-7">
                <div aria-hidden="true" className="grid grid-cols-1 gap-2">
                  {[t.login.fieldEmail, t.login.fieldKey].map((label) => (
                    <div
                      key={label}
                      className="login-modal-slot"
                    >
                      <span className="login-modal-kicker">{label}</span>
                      <span className="flex items-center gap-1.5">
                        {Array.from({ length: 8 }).map((_, i) => (
                          <motion.span
                            key={i}
                            className="login-modal-dot"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 + i * 0.04, duration: 0.4, ease: EASE_EDITORIAL }}
                          />
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="login-modal-note mt-3 flex items-center gap-2 px-1 text-[0.8125rem] leading-snug">
                  <KeyRound aria-hidden="true" size={14} strokeWidth={1.75} className="shrink-0" />
                  {t.login.lockedLabel}
                </p>
              </div>

              <h3 className="login-modal-kicker mt-8">{t.login.stepsLabel}</h3>
              <ol className="mt-3 grid gap-2 sm:grid-cols-3">
                {t.login.steps.map((step, i) => (
                  <motion.li
                    key={step}
                    className="login-modal-step"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.5, ease: EASE_EDITORIAL }}
                  >
                    <span className="login-modal-num">
                      0{i + 1}
                    </span>
                    <span className="block pt-1 text-sm leading-snug sm:pt-0">{step}</span>
                  </motion.li>
                ))}
              </ol>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <MagneticButton className="login-modal-primary w-full sm:w-auto" onClick={seePricing}>
                  {t.login.primary}
                  <ArrowRight aria-hidden="true" size={15} strokeWidth={1.75} />
                </MagneticButton>
                <button type="button" onClick={onClose} className="login-modal-secondary w-full sm:w-auto">
                  {t.login.close}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
