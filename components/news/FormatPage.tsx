import { ArticleGrid } from "@/components/news/ArticleGrid";
import { PageHeader } from "@/components/layout/PageHeader";
import { getArticlesByFormat } from "@/lib/articles";
import { getFormat, type FormatSlug } from "@/lib/taxonomy";

export function FormatPage({ slug }: { slug: FormatSlug }) {
  const f = getFormat(slug)!;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <PageHeader kicker="Формат Альтаира" title={f.title} description={f.description} />
      <ArticleGrid articles={getArticlesByFormat(slug)} empty="Первые материалы в этом формате уже готовятся." />
    </div>
  );
}
