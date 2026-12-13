import Image from "next/image";
import type { Article } from "@/lib/articles";
import { getCategory } from "@/lib/taxonomy";
import { withBasePath } from "@/lib/site";

export function ArticleCover({
  article,
  className = "",
  large = false,
  showLabel = true,
}: {
  article: Pick<Article, "coverImage" | "coverAlt" | "title" | "categorySlug" | "coverIsIllustration">;
  className?: string;
  large?: boolean;
  showLabel?: boolean;
}) {
  const category = getCategory(article.categorySlug);

  if (article.coverImage) {
    return (
      <div className={"relative overflow-hidden bg-sand " + className}>
        <Image
          src={withBasePath(article.coverImage)}
          alt={article.coverAlt ?? article.title}
          fill
          sizes={large ? "(min-width: 1024px) 900px, 100vw" : "(min-width: 768px) 400px, 100vw"}
          className="object-cover"
        />
        {showLabel && article.coverIsIllustration ? (
          <span className="absolute right-2 top-2 rounded-full bg-ink/55 px-2 py-0.5 text-[11px] text-white/90">Иллюстрация</span>
        ) : null}
      </div>
    );
  }

  const from = category?.from ?? "#0B3B73";
  const to = category?.to ?? "#FF5B45";
  return (
    <div
      className={"relative overflow-hidden " + className}
      style={{ backgroundImage: "linear-gradient(135deg, " + from + " 0%, " + to + " 100%)" }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-70">
        <g stroke="rgba(255,255,255,0.35)" strokeWidth="1" fill="none">
          <path d="M40 170 L120 120 L190 140 L260 70 L340 95" />
          <path d="M260 70 L300 30" />
        </g>
        <g fill="#fff">
          <circle cx="40" cy="170" r="2" opacity="0.7" />
          <circle cx="120" cy="120" r="2.5" opacity="0.8" />
          <circle cx="190" cy="140" r="2" opacity="0.7" />
          <circle cx="340" cy="95" r="2" opacity="0.7" />
          <circle cx="300" cy="30" r="1.8" opacity="0.6" />
          <path d="M260 52 L264 66 L278 70 L264 74 L260 88 L256 74 L242 70 L256 66 Z" />
        </g>
      </svg>
      {large ? <div className="absolute bottom-0 left-0 p-5 text-lg font-semibold text-white/90">{category?.title}</div> : null}
    </div>
  );
}
