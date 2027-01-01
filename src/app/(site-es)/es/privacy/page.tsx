import { LegalPage } from "@/components/site/pages/LegalPage";
import { LEGAL_DESCRIPTION, legalTitle } from "@/lib/site/legalMeta";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta("es", "/privacy", legalTitle("privacy"), LEGAL_DESCRIPTION.privacy);

export default function Page() {
  return <LegalPage slug="privacy" locale="es" />;
}
