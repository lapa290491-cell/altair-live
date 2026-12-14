import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleGrid } from "@/components/news/ArticleGrid";
import { PageHeader } from "@/components/layout/PageHeader";
import { getArticlesByRegion, stripMarkup } from "@/lib/articles";
import { REGIONS, getRegion } from "@/lib/taxonomy";
import { SITE_NAME, absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return REGIONS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = getRegion(slug);
  if (!r || r.slug === "world") return {};
  const url = absoluteUrl("/region/" + r.slug);
  return {
    title: r.seoTitle,
    description: r.description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: r.seoTitle, description: r.description, siteName: SITE_NAME, locale: "ru_RU" },
  };
}

export default async function RegionPage({ params }: Props) {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region || region.slug === "world") notFound();

  const articles = getArticlesByRegion(region.slug);
  const url = absoluteUrl("/region/" + region.slug);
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
      <PageHeader kicker="Регион" title={region.fullTitle} description={region.lead} />
      <ArticleGrid articles={articles} empty="По этому региону материалы скоро появятся." />
    </div>
  );
}
