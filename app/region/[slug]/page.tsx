import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleGrid } from "@/components/news/ArticleGrid";
import { PageHeader } from "@/components/layout/PageHeader";
import { getArticlesByRegion } from "@/lib/articles";
import { REGIONS, getRegion } from "@/lib/taxonomy";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return REGIONS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = getRegion(slug);
  if (!r) return {};
  return { title: r.fullTitle, description: `Новости и разборы: ${r.fullTitle}.`, alternates: { canonical: absoluteUrl(`/region/${r.slug}`) } };
}

export default async function RegionPage({ params }: Props) {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <PageHeader kicker="Регион" title={region.fullTitle} description="Новости, разборы и афиша региона." />
      <ArticleGrid articles={getArticlesByRegion(region.slug)} empty="По этому региону материалы скоро появятся." />
    </div>
  );
}
