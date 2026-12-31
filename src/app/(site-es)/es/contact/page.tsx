import { ContactPage } from "@/components/site/pages/ContactPage";
import { CONTACT_PAGE as P } from "@/content/site/pages";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta("es", "/contact", P.metaTitle, P.metaDescription);

export default function Page() {
  return <ContactPage locale="es" />;
}
