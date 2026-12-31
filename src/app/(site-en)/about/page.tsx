import { AboutPage } from "@/components/site/pages/AboutPage";
import { ABOUT_PAGE as P } from "@/content/site/pages";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta("en", "/about", P.metaTitle, P.metaDescription);

export default function Page() {
  return <AboutPage locale="en" />;
}
