import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Website Service Terms",
  description:
    "Terms for Serma Web Design's monthly website service: a 12-month minimum, then month to month with 30 days' notice. The site, design, code, and any domain Serma registers stay with Serma.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage slug="terms" />;
}
