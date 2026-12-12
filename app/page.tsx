import Link from "next/link";
import { ArticleCard } from "@/components/news/ArticleCard";
import { formatDate, getAllArticles, getArticlesByCategory, getFeaturedArticle, getLatestPublishedAt } from "@/lib/articles";
import { CATEGORIES, REGIONS } from "@/lib/taxonomy";

export default function HomePage() {
  const all = getAllArticles();
  const hero = getFeaturedArticle();
  const latest = all.filter((a) => a.slug !== hero?.slug).slice(0, 6);
  const latestDate = getLatestPublishedAt();
  const shown = new Set([hero?.slug, ...latest.map((a) => a.slug)]);
  const sections = CATEGORIES.map((c) => ({ c, items: getArticlesByCategory(c.slug).filter((a) => !shown.has(a.slug)).slice(0, 3) })).filter(
    (s) => s.items.length > 0,
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <div>Вся Сибирь{latestDate ? ` · ${formatDate(latestDate)}` : ""}</div>
        <div className="flex gap-5">
          <Link href="/about" className="hover:text-ink">О проекте</Link>
          <Link href="/editorial-policy" className="hover:text-ink">Редакция</Link>
        </div>
      </div>

      {hero && (
        <section className="mb-12">
          <ArticleCard article={hero} variant="hero" />
        </section>
      )}

      {latest.length > 0 && (
        <section className="mb-14">
          <div className="mb-5 flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">Свежее</h2>
            <Link href="/search" className="text-sm text-blue">Все материалы →</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}

      {sections.map(({ c, items }) => (
        <section key={c.slug} className="mb-14">
          <div className="mb-5 flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">{c.title}</h2>
            <Link href={`/category/${c.slug}`} className="text-sm text-blue">Вся рубрика →</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      ))}

      <section className="mb-14 overflow-hidden rounded-3xl bg-ink text-paper">
        <div className="p-6 md:p-10">
          <div className="mb-2 text-sm font-medium text-accent">Альтаир · Второй вопрос</div>
          <h2 className="mb-3 text-2xl font-semibold tracking-tight md:text-3xl">Что это значит для нас?</h2>
          <p className="mb-6 max-w-xl text-paper/70">
            После громкого события ищем следующий проверяемый вопрос: кого коснётся, сколько стоит, когда вступит в силу и имеет ли отношение к Сибири.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/vtoroy-vopros" className="inline-flex items-center rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink">Второй вопрос →</Link>
            <Link href="/poschital" className="inline-flex items-center rounded-full border border-paper/30 px-5 py-2.5 text-sm font-medium">Альтаир посчитал</Link>
            <Link href="/izmenilos" className="inline-flex items-center rounded-full border border-paper/30 px-5 py-2.5 text-sm font-medium">Изменилось</Link>
          </div>
        </div>
      </section>

      <section className="mb-4">
        <h2 className="mb-5 text-2xl font-semibold tracking-tight">Регионы</h2>
        <div className="grid gap-3 md:grid-cols-4">
          {REGIONS.map((r) => (
            <Link key={r.slug} href={`/region/${r.slug}`} className="rounded-2xl border border-line bg-paper p-6 transition hover:border-blue/40">
              <div className="text-lg font-semibold">{r.title}</div>
              <div className="mt-1 text-sm text-muted">{r.fullTitle}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
