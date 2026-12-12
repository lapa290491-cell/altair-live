import Link from "next/link";
import type { Article } from "@/lib/articles";
import { formatShortDate } from "@/lib/articles";
import { getCategory } from "@/lib/taxonomy";
import { ArticleCover } from "@/components/news/ArticleCover";
import { FormatBadge } from "@/components/news/FormatBadge";

export function ArticleCard({ article, variant = "compact" }: { article: Article; variant?: "hero" | "compact" }) {
  const isHero = variant === "hero";
  const category = getCategory(article.categorySlug);
  const href = `/news/${article.slug}`;

  return (
    <article
      className={`group relative flex overflow-hidden rounded-2xl border border-line bg-paper transition-all hover:border-blue/30 hover:shadow-sm ${
        isHero ? "flex-col md:flex-row" : "flex-col"
      }`}
    >
      <Link href={href} tabIndex={-1} className={isHero ? "md:w-1/2" : ""}>
        <ArticleCover article={article} large={isHero} className={isHero ? "aspect-[16/9] h-full md:aspect-auto md:min-h-[320px]" : "aspect-[16/9]"} />
      </Link>
      <div className={`flex flex-1 flex-col ${isHero ? "p-6 md:w-1/2 md:p-8" : "p-5"}`}>
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          {category && (
            <Link href={`/category/${category.slug}`} className="font-semibold uppercase tracking-wide text-blue hover:underline">
              {category.title}
            </Link>
          )}
          <FormatBadge format={article.format} />
          <span className="text-muted">· {formatShortDate(article.publishedAt)}</span>
        </div>

        <h2 className={`font-semibold leading-snug tracking-tight ${isHero ? "text-2xl md:text-3xl" : "text-lg"}`}>
          <Link href={href} className="hover:text-blue">
            {article.title}
          </Link>
        </h2>

        <p className={`mt-2 text-sm leading-relaxed text-muted ${isHero ? "md:text-base" : "line-clamp-3"}`}>{article.subtitle}</p>

        <div className="mt-auto flex items-center justify-between pt-4 text-xs">
          <span className="text-muted">{article.readTime} мин чтения</span>
          <Link href={href} className="font-medium text-blue">
            Читать →
          </Link>
        </div>
      </div>
    </article>
  );
}
