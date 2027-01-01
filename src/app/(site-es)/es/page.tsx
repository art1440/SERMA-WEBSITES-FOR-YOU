import { HomePage } from "@/components/site/home/HomePage";
import { HOME as P } from "@/content/site/home";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta("es", "/", P.metaTitle, P.metaDescription);

export default function Page() {
  return <HomePage locale="es" />;
}
