import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Website Service Terms",
  description:
    "Terms for Serma Web Design's website service: plan lengths (12 months, 24 months or month to month), the one-time build fee and how to pay it, add-ons, extra locations, logo and photo extras, referral rewards, and cancellation.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage slug="terms" />;
}
