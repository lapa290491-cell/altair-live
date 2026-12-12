import Image from "next/image";
import type { Article } from "@/lib/articles";
import { getCategory } from "@/lib/taxonomy";
import { withBasePath } from "@/lib/site";

export function ArticleCover({ article, className = "", large = false }: { article: Article; className?: string; large?: boolean }) {
  const category = getCategory(article.categorySlug);

  if (article.coverImage) {
    return (
      <div className={`relative overflow-hidden bg-canvas ${className}`}>
        <Image
          src={withBasePath(article.coverImage)}
          alt={article.coverAlt ?? article.title}
          fill
          sizes={large ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 768px) 380px, 100vw"}
          className="object-cover"
        />
      </div>
    );
  }

  // Фолбэк: аккуратный градиент рубрики с «созвездием»
  const from = category?.from ?? "#0B0F1A";
  const to = category?.to ?? "#2563EB";
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundImage: `linear-gradient(135deg, ${from} 0%, ${to} 100%)` }}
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
          <circle cx="80" cy="40" r="1" opacity="0.5" />
          <circle cx="360" cy="180" r="1.2" opacity="0.5" />
          <circle cx="150" cy="60" r="1" opacity="0.5" />
        </g>
      </svg>
      <div className={`absolute bottom-0 left-0 p-4 font-semibold text-white/90 ${large ? "text-lg md:p-6" : "text-sm"}`}>
        {category?.title}
      </div>
    </div>
  );
}
