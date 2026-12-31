import { WorkPage } from "@/components/site/pages/WorkPage";
import { WORK_PAGE as P } from "@/content/site/pages";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta("en", "/work", P.metaTitle, P.metaDescription);

export default function Page() {
  return <WorkPage locale="en" />;
}
