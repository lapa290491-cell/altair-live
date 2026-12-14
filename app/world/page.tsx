import type { Metadata } from "next";
import Link from "next/link";
import { ArticleGrid } from "@/components/news/ArticleGrid";
import { PageHeader } from "@/components/layout/PageHeader";
import { getWorldArticles, stripMarkup } from "@/lib/articles";
import { getRegion } from "@/lib/taxonomy";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const region = getRegion("world")!;

export const metadata: Metadata = {
  title: region.seoTitle,
  description: region.description,
  alternates: {
    canonical: absoluteUrl("/world"),
    types: { "application/rss+xml": [{ url: SITE_URL + "/rss-world.xml", title: SITE_NAME + ": В мире" }] },
  },
  openGraph: { type: "website", url: absoluteUrl("/world"), title: region.seoTitle, description: region.description, siteName: SITE_NAME, locale: "ru_RU" },
};

export default function WorldPage() {
  const articles = getWorldArticles();
  const url = absoluteUrl("/world");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: region.seoTitle,
    description: region.description,
    url,
    inLanguage: "ru",
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articles.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl("/news/" + a.slug),
        name: stripMarkup(a.title),
      })),
    },
  };

  return (
    <div className="mx-auto wrap py-8 md:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHeader kicker="Мир → Сибирь" title="В мире" description={region.lead} />
      <p className="mb-8 max-w-2xl text-[15px] leading-relaxed text-muted">
        Берём главное из мировых новостей и сразу проверяем, что оно значит для Иркутска, Байкала, цен, рубля и торговли с Китаем и Монголией.
        Если честной связи с Сибирью нет, новость сюда не попадает. Каждая заметка заканчивается блоком «Что это значит для Сибири».
      </p>
      <ArticleGrid articles={articles} empty="Мировые материалы скоро появятся." />
      <p className="mt-10 text-sm text-muted">
        Новости самой Сибири — на <Link href="/" className="font-semibold text-blue underline">главной</Link>. Лента раздела:{" "}
        <a href={SITE_URL + "/rss-world.xml"} className="font-semibold text-blue underline">RSS «В мире»</a>.
      </p>
    </div>
  );
}
