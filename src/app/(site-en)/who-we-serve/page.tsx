import { ServePage } from "@/components/site/pages/ServePage";
import { SERVE_PAGE as P } from "@/content/site/pages";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta("en", "/who-we-serve", P.metaTitle, P.metaDescription);

export default function Page() {
  return <ServePage locale="en" />;
}
