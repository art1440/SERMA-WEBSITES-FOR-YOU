import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Website Service Terms",
  description:
    "Terms for Serma Web Design's website service. Monthly plans have a 12-month minimum, then month to month. Pay once covers the build, with the first year of hosting included and a monthly hosting fee after that. The site, design, code, and any domain Serma registers stay with Serma.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage slug="terms" />;
}
