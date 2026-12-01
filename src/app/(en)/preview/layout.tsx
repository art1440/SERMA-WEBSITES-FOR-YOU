import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./preview.css";

/**
 * /preview — a private look at the proposed redesign (a calm, gallery-like product page).
 * Never indexed; the live homepage is untouched.
 */
const geist = localFont({
  src: "../../fonts/Geist-Variable.woff2",
  weight: "100 900",
  variable: "--font-geist",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Helvetica Neue", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Redesign preview",
  robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: { children: ReactNode }) {
  return <div className={geist.variable}>{children}</div>;
}
