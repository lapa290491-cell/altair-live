import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchClient } from "@/app/search/SearchClient";
import { PageHeader } from "@/components/layout/PageHeader";
import { getSearchIndex } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Поиск",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  const index = getSearchIndex();
  return (
    <div className="wrap py-8 md:py-12">
      <div className="mx-auto max-w-[820px]">
        <PageHeader kicker="Поиск" title="Найти материал" description="Ищем по заголовкам, текстам, рубрикам и регионам." />
        <Suspense fallback={<div className="h-14 rounded-xl border border-line bg-paper" />}>
          <SearchClient index={index} />
        </Suspense>
      </div>
    </div>
  );
}
