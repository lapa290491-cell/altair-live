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
import { getCategory, getRegion } from "@/lib/taxonomy";
import { SITE_NAME, absoluteUrl, withBasePath } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const url = absoluteUrl(`/news/${a.slug}`);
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
      ...(a.coverImage ? { images: [{ url: a.coverImage.startsWith("http") ? a.coverImage : absoluteUrl(a.coverImage).replace(/\/$/, "") }] } : {}),
    },
  };
}

const WHAT_CHANGES_LABELS: { key: "forWhom" | "inPractice" | "watchNext" | "actionToday"; label: string }[] = [
  { key: "forWhom", label: "Для кого важно" },
  { key: "inPractice", label: "Что изменится на практике" },
  { key: "watchNext", label: "На что смотреть дальше" },
  { key: "actionToday", label: "Что сделать сегодня" },
];

export default async function NewsPage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const category = getCategory(article.categorySlug);
  const region = getRegion(article.regionSlug);
  const url = absoluteUrl(`/news/${article.slug}`);
  const related = getRelatedArticles(article);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: stripMarkup(article.subtitle),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: absoluteUrl("/logo.svg").replace(/\/$/, "") } },
    mainEntityOfPage: url,
    articleSection: category?.title,
    ...(article.coverImage ? { image: article.coverImage.startsWith("http") ? article.coverImage : withBasePath(article.coverImage) } : {}),
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 md:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
        {category && (
          <Link href={`/category/${category.slug}`} className="font-semibold uppercase tracking-wide text-blue hover:underline">{category.title}</Link>
        )}
        <FormatBadge format={article.format} />
        {region && (
          <Link href={`/region/${region.slug}`} className="text-muted hover:text-ink">· {region.title}</Link>
        )}
      </div>

      <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight md:text-[42px] md:leading-[1.15]">{article.title}</h1>
      <p className="mb-6 text-lg leading-relaxed text-muted md:text-xl">{article.subtitle}</p>

      <div className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-line py-3 text-sm text-muted">
        <span className="font-medium text-ink">{article.author}</span>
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

      <ArticleCover article={article} large className="mb-8 aspect-[16/9] rounded-2xl" />

      <p className="mb-8 text-xl font-medium leading-relaxed text-ink">
        <RichText text={article.excerpt} />
      </p>

      <ArticleBody blocks={article.content} />

      {article.whatChanges && (
        <section className="mt-10 rounded-2xl border border-blue/25 bg-blue-soft p-6 md:p-8">
          <div className="mb-1 text-sm font-semibold uppercase tracking-wide text-blue">Альтаир · Главное</div>
          <h2 className="mb-5 text-2xl font-semibold tracking-tight">Что это меняет и что дальше</h2>
          <dl className="space-y-4">
            {WHAT_CHANGES_LABELS.filter((l) => article.whatChanges?.[l.key]).map((l) => (
              <div key={l.key}>
                <dt className="font-semibold">{l.label}</dt>
                <dd className="mt-1 leading-relaxed text-ink/85">
                  <RichText text={article.whatChanges![l.key]!} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-3 text-lg font-semibold">Источники</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm">
          {article.sources.map((s, i) => (
            <li key={i}>
              <a href={s.url} className="text-blue hover:underline" target="_blank" rel="noopener noreferrer">{s.title}</a>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-10 border-t border-line pt-6">
        <ShareButtons title={article.title} url={url} />
        <p className="mt-4 text-xs text-muted">
          Нашли ошибку или неточность? <Link href="/corrections" className="text-blue hover:underline">Сообщите редакции</Link>.
        </p>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 text-2xl font-semibold tracking-tight">Читайте также</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {related.slice(0, 2).map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
