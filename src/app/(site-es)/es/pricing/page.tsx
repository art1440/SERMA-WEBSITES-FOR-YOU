import { PricingPage } from "@/components/site/pages/PricingPage";
import { PRICING_PAGE as P } from "@/content/site/pages";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta("es", "/pricing", P.metaTitle, P.metaDescription);

export default function Page() {
  return <PricingPage locale="es" />;
}
