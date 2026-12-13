"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import type { SearchEntry } from "@/lib/articles";

const TZ = "Asia/Irkutsk";

function normalize(s: string) {
  return s.toLowerCase().replace(/ё/g, "е").replace(/[«»"„“”]/g, " ");
}

function snippet(text: string, terms: string[]): string {
  const n = normalize(text);
  let pos = -1;
  for (const t of terms) {
    pos = n.indexOf(t);
    if (pos >= 0) break;
  }
  if (pos < 0) return text.slice(0, 180) + (text.length > 180 ? "…" : "");
  const start = Math.max(0, pos - 70);
  return (start > 0 ? "…" : "") + text.slice(start, start + 200) + (start + 200 < text.length ? "…" : "");
}

export function SearchClient({ index }: { index: SearchEntry[] }) {
  const params = useSearchParams();
  const urlQuery = params.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  const [seenUrlQuery, setSeenUrlQuery] = useState(urlQuery);
  if (urlQuery !== seenUrlQuery) {
    setSeenUrlQuery(urlQuery);
    setQuery(urlQuery);
  }

  const prepared = useMemo(
    () =>
      index.map((e) => ({
        e,
        title: normalize(e.title),
        sub: normalize(`${e.subtitle} ${e.excerpt}`),
        meta: normalize(`${e.categoryTitle} ${e.regionTitle}`),
        text: normalize(e.text),
      })),
    [index],
  );

  const terms = useMemo(() => normalize(query).split(/\s+/).filter((t) => t.length > 0), [query]);

  const results = useMemo(() => {
    if (terms.length === 0) return [];
    return prepared
      .map((p) => {
        let score = 0;
        for (const t of terms) {
          const inTitle = p.title.includes(t);
          const inSub = p.sub.includes(t);
          const inMeta = p.meta.includes(t);
          const inText = p.text.includes(t);
          if (!inTitle && !inSub && !inMeta && !inText) return null;
          score += (inTitle ? 10 : 0) + (inSub ? 4 : 0) + (inMeta ? 3 : 0) + (inText ? 1 : 0);
        }
        return { e: p.e, score };
      })
      .filter((r): r is { e: SearchEntry; score: number } => r !== null)
      .sort((a, b) => b.score - a.score || Date.parse(b.e.publishedAt) - Date.parse(a.e.publishedAt));
  }, [prepared, terms]);

  function onChange(value: string) {
    setQuery(value);
    const url = new URL(window.location.href);
    if (value) url.searchParams.set("q", value);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url.toString());
  }

  const dateFmt = new Intl.DateTimeFormat("ru-RU", { timeZone: TZ, day: "numeric", month: "long", year: "numeric" });

  return (
    <div>
      <form onSubmit={(e) => e.preventDefault()} className="relative mb-6" role="search">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Например: тарифы, трамвай, Байкал"
          aria-label="Поиск по материалам"
          autoFocus
          className="w-full rounded-xl border border-line bg-paper py-3.5 pl-12 pr-4 text-lg focus:border-blue focus:outline-none"
        />
      </form>

      {terms.length === 0 ? (
        <div>
          <p className="mb-4 text-muted">Ищем по заголовкам, текстам, рубрикам и регионам. Всего материалов: {index.length}.</p>
          <ul className="divide-y divide-line rounded-xl border border-line bg-paper">
            {index.slice(0, 10).map((e) => (
              <li key={e.slug} className="p-4">
                <div className="text-xs text-muted">{e.categoryTitle} · {dateFmt.format(new Date(e.publishedAt))}</div>
                <Link href={"/news/" + e.slug + "/"} className="font-semibold hover:text-blue">{e.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div>
          <p className="mb-4 text-sm text-muted" aria-live="polite">
            {results.length > 0 ? `Найдено: ${results.length}` : `По запросу «${query.trim()}» ничего не нашли. Попробуйте другое слово.`}
          </p>
          <ul className="space-y-3">
            {results.map(({ e }) => (
              <li key={e.slug} className="rounded-xl border border-line bg-paper p-5 transition hover:border-blue/40">
                <div className="mb-1 text-xs text-muted">
                  {e.categoryTitle} · {e.regionTitle} · {dateFmt.format(new Date(e.publishedAt))}
                </div>
                <Link href={"/news/" + e.slug + "/"} className="text-lg font-semibold leading-snug hover:text-blue">{e.title}</Link>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{snippet(`${e.subtitle} ${e.text}`, terms)}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
