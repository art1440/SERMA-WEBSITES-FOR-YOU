import { LegalPage } from "@/components/site/pages/LegalPage";
import { LEGAL_DESCRIPTION, legalTitle } from "@/lib/site/legalMeta";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta("es", "/disclaimer", legalTitle("disclaimer"), LEGAL_DESCRIPTION.disclaimer);

export default function Page() {
  return <LegalPage slug="disclaimer" locale="es" />;
}
