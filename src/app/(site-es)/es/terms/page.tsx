import { LegalPage } from "@/components/site/pages/LegalPage";
import { LEGAL_DESCRIPTION, legalTitle } from "@/lib/site/legalMeta";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta("es", "/terms", legalTitle("terms"), LEGAL_DESCRIPTION.terms);

export default function Page() {
  return <LegalPage slug="terms" locale="es" />;
}
