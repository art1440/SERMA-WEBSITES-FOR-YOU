import type { Metadata } from "next";
import type { ReactNode } from "react";

/** /preview — the redesign as it was reviewed. The same page is now the home page; this copy stays unindexed. */
export const metadata: Metadata = {
  title: "Redesign preview",
  robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: { children: ReactNode }) {
  return children;
}
