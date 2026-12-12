import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchClient } from "@/app/search/SearchClient";
import { getSearchIndex } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Поиск",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  const index = getSearchIndex();
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 md:py-12">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Поиск</h1>
      <Suspense fallback={<div className="h-14 rounded-xl border border-line bg-paper" />}>
        <SearchClient index={index} />
      </Suspense>
    </div>
  );
}
