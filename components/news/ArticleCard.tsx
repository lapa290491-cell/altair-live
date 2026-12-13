import Link from "next/link";
import type { Article } from "@/lib/articles";
import { formatShortDate } from "@/lib/articles";
import { getCategory } from "@/lib/taxonomy";
import { ArticleCover } from "@/components/news/ArticleCover";
import { FormatBadge } from "@/components/news/FormatBadge";

export function ArticleCard({ article }: { article: Article; variant?: "hero" | "compact" }) {
  const category = getCategory(article.categorySlug);
  const href = "/news/" + article.slug + "/";
  return (
    <article className="card">
      <Link href={href} tabIndex={-1} aria-hidden="true">
        <ArticleCover article={article} className="aspect-[16/9]" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          {category && (
            <Link href={"/category/" + category.slug + "/"} className="font-bold uppercase tracking-wide text-coral hover:underline">
              {category.title}
            </Link>
          )}
          <FormatBadge format={article.format} />
          <span className="text-muted">{formatShortDate(article.publishedAt)}</span>
        </div>
        <h2 className="t">
          <Link href={href}>{article.title}</Link>
        </h2>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{article.subtitle}</p>
        <div className="mt-auto flex items-center justify-between pt-4 text-xs">
          <span className="text-muted">{article.readTime} мин чтения</span>
          <Link href={href} className="font-bold text-blue">Читать →</Link>
        </div>
      </div>
    </article>
  );
}
