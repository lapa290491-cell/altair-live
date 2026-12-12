import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleGrid } from "@/components/news/ArticleGrid";
import { PageHeader } from "@/components/layout/PageHeader";
import { getArticlesByCategory } from "@/lib/articles";
import { CATEGORIES, getCategory } from "@/lib/taxonomy";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  return { title: c.title, description: c.description, alternates: { canonical: absoluteUrl(`/category/${c.slug}`) } };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <PageHeader kicker="Рубрика" title={cat.title} description={cat.description} />
      <ArticleGrid articles={getArticlesByCategory(cat.slug)} />
    </div>
  );
}
