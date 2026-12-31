import { SolutionPage } from "@/components/site/pages/SolutionPage";
import { SOLUTIONS, solution } from "@/content/site/solutions";
import { pageMeta } from "@/lib/site/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SOLUTIONS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = solution(slug);
  return pageMeta("es", `/solutions/${slug}`, item.name, item.description);
}

export default async function Page({ params }: Props) {
  return <SolutionPage slug={(await params).slug} locale="es" />;
}
