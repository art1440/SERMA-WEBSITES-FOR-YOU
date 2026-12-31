import { SolutionsPage } from "@/components/site/pages/SolutionsPage";
import { SOLUTIONS_PAGE as P } from "@/content/site/pages";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta("en", "/solutions", P.metaTitle, P.metaDescription);

export default function Page() {
  return <SolutionsPage locale="en" />;
}
