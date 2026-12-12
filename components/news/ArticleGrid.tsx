import type { Article } from "@/lib/articles";
import { ArticleCard } from "@/components/news/ArticleCard";

export function ArticleGrid({ articles, empty }: { articles: Article[]; empty?: string }) {
  if (articles.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-paper p-10 text-center text-muted">
        {empty ?? "Материалы в этом разделе появятся в ближайшее время."}
      </div>
    );
  }
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <ArticleCard key={a.id} article={a} />
      ))}
    </div>
  );
}
