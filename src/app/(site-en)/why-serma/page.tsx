import { WhyPage } from "@/components/site/pages/WhyPage";
import { WHY_PAGE as P } from "@/content/site/pages";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta("en", "/why-serma", P.metaTitle, P.metaDescription);

export default function Page() {
  return <WhyPage locale="en" />;
}
