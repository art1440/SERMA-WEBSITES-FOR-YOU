import { IndustryPage } from "@/components/site/pages/IndustryPage";
import { INDUSTRIES, industry } from "@/content/site/industries";
import { pageMeta } from "@/lib/site/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = industry(slug);
  return pageMeta("es", `/who-we-serve/${slug}`, item.name, item.description);
}

export default async function Page({ params }: Props) {
  return <IndustryPage slug={(await params).slug} locale="es" />;
}
