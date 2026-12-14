import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/news/ArticleBody";
import { ArticleCover } from "@/components/news/ArticleCover";
import { ArticleCard } from "@/components/news/ArticleCard";
import { FormatBadge } from "@/components/news/FormatBadge";
import { RichText } from "@/components/news/RichText";
import { ShareButtons } from "@/components/news/ShareButtons";
import { formatDate, getAllArticles, getArticle, getRelatedArticles, stripMarkup } from "@/lib/articles";
import { getCategory, getRegion, regionPath } from "@/lib/taxonomy";
import { SITE_NAME, absoluteUrl, withBasePath } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

function imageUrl(src: string): string {
  return src.startsWith("http") ? src : absoluteUrl(src).replace(/\/$/, "");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const url = absoluteUrl("/news/" + a.slug);
  const description = stripMarkup(a.subtitle);
  return {
    title: a.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: a.title,
      description,
      publishedTime: a.publishedAt,
      modifiedTime: a.updatedAt ?? a.publishedAt,
      section: getCategory(a.categorySlug)?.title,
      ...(a.coverImage ? { images: [{ url: imageUrl(a.coverImage) }] } : {}),
    },
  };
}

const WHAT_CHANGES_LABELS: { key: "forWhom" | "inPractice" | "watchNext" | "actionToday"; label: string }[] = [
  { key: "forWhom", label: "Для кого" },
  { key: "inPractice", label: "На практике" },
  { key: "watchNext", label: "Что дальше" },
  { key: "actionToday", label: "Что сделать сегодня" },
];

export default async function NewsPage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const category = getCategory(article.categorySlug);
  const region = getRegion(article.regionSlug);
  const url = absoluteUrl("/news/" + article.slug);
  const related = getRelatedArticles(article, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: stripMarkup(article.subtitle),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: imageUrl("/logo.svg") } },
    mainEntityOfPage: url,
    inLanguage: "ru",
    isAccessibleForFree: true,
    articleSection: category?.title,
    citation: article.sources.map((s) => s.url),
    ...(region ? { contentLocation: { "@type": "Place", name: region.slug === "world" ? "Мир → Сибирь" : region.fullTitle } } : {}),
    ...(article.coverImage ? { image: article.coverImage.startsWith("http") ? article.coverImage : withBasePath(article.coverImage) } : {}),
  };

  return (
    <article className="wrap py-8 md:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-[820px]">
        <nav className="kick" aria-label="Навигация">
          <Link href="/" className="hover:text-ink">Главное</Link>
          <span>/</span>
          {category && <Link href={"/category/" + category.slug + "/"} className="font-bold uppercase tracking-wide text-coral hover:underline">{category.title}</Link>}
          <FormatBadge format={article.format} />
          {region && <Link href={regionPath(region.slug)} className="hover:text-ink">{region.title}</Link>}
        </nav>

        <h1 className="art-h1 mb-4">{article.title}</h1>
        <p className="mb-6 text-lg font-medium leading-snug text-ink/85 md:text-[21px]">{article.subtitle}</p>

        <div className="mb-7 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-line py-3 text-sm text-muted">
          <span className="font-semibold text-ink">{article.author}</span>
          <span>·</span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, true)}</time>
          {article.updatedAt && (
            <>
              <span>·</span>
              <span>обновлено {formatDate(article.updatedAt, true)}</span>
            </>
          )}
          <span>·</span>
          <span>{article.readTime} мин чтения</span>
        </div>

        {article.brief && article.brief.length > 0 && (
          <section className="brief mb-8" aria-label="Коротко">
            <h2>⚡ За 30 секунд</h2>
            <ol className="grid gap-2">
              {article.brief.map((b, i) => (
                <li key={i} className="flex items-baseline gap-3 text-[16.5px] font-semibold leading-snug">
                  <span className="num-dot">{i + 1}</span>
                  {b}
                </li>
              ))}
            </ol>
          </section>
        )}

        {article.coverImage ? (
          <figure className="mb-8">
            <ArticleCover article={article} large showLabel={false} className="aspect-[16/9] rounded-[6px_32px_6px_32px]" />
            <figcaption className="mt-2 text-xs text-muted">
              {article.coverIsIllustration ? "Иллюстрация. " : ""}
              {article.coverAlt ?? ""}
            </figcaption>
          </figure>
        ) : null}

        <p className="mb-8 text-xl font-medium leading-relaxed text-ink">
          <RichText text={article.excerpt} />
        </p>

        <ArticleBody blocks={article.content} />

        {article.siberiaAngle && (
          <section id="mir-sibir" className="sib scroll-mt-28" aria-labelledby="mir-sibir-h">
            <div className="k">Мир → Сибирь</div>
            <h2 id="mir-sibir-h">{article.siberiaAngle.title}</h2>
            <p className="lead">
              <RichText text={article.siberiaAngle.lead} />
            </p>
            <ul>
              {article.siberiaAngle.points.map((p, i) => (
                <li key={i}>
                  <span>
                    <RichText text={p} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {article.keyNumber && (
          <div className="mt-10 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t-[3px] border-coral pt-5">
            <span className="text-5xl font-extrabold tracking-tight text-blue md:text-6xl">
              {article.keyNumber.from ? <span className="text-muted line-through decoration-coral">{article.keyNumber.from}</span> : null}
              {article.keyNumber.from ? <span className="mx-2 text-coral">→</span> : null}
              {article.keyNumber.value}
            </span>
            <span className="max-w-sm text-base font-medium leading-snug">{article.keyNumber.label}</span>
          </div>
        )}

        {article.whatChanges && (
          <section id="chto-menyaet" className="chg-full mt-10 scroll-mt-28">
            <div className="k mb-2">Альтаир · Главное</div>
            <h2 className="mb-5 text-2xl font-extrabold tracking-tight">Что это меняет и что дальше</h2>
            <dl className="grid gap-5 md:grid-cols-2">
              {WHAT_CHANGES_LABELS.filter((l) => article.whatChanges?.[l.key]).map((l) => (
                <div key={l.key}>
                  <dt>{l.label}</dt>
                  <dd>
                    <RichText text={article.whatChanges![l.key]!} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="mt-10">
          <h2 className="mb-3 text-lg font-extrabold text-blue">Источники</h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm">
            {article.sources.map((s, i) => (
              <li key={i}>
                <a href={s.url} className="text-blue underline decoration-coral/40 underline-offset-2 hover:decoration-coral" target="_blank" rel="noopener noreferrer">{s.title}</a>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-10 border-t border-line pt-6">
          <ShareButtons title={article.title} url={url} />
          <p className="mt-4 text-xs text-muted">
            Нашли ошибку или неточность? <Link href="/corrections/" className="text-blue underline">Сообщите редакции</Link>.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <div className="sec-h">
            <h2>Читайте также</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
