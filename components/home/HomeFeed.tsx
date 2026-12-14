"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

export interface FeedItem {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  cat: string;
  catTitle: string;
  color: string;
  from: string;
  to: string;
  formatTitle?: string;
  region: string;
  regionTag?: string;
  readTime: number;
  cover?: string;
  coverAlt?: string;
}

const norm = (s: string) => s.toLowerCase().replace(/ё/g, "е");

export function HomeFeed({ items, cats }: { items: FeedItem[]; cats: { slug: string; title: string; color: string }[] }) {
  const [cat, setCat] = useState<string>("all");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const t = norm(q.trim());
    return items.filter((i) => (cat === "all" || i.cat === cat) && (!t || norm(i.title + " " + i.subtitle + " " + i.catTitle + " " + i.region).includes(t)));
  }, [items, cat, q]);

  return (
    <div>
      <div className="chips no-sb" role="group" aria-label="Фильтр по рубрикам">
        <button type="button" className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>Все</button>
        {cats.map((c) => (
          <button key={c.slug} type="button" className="chip" aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)}>
            <span className="dot" style={{ background: c.color }} />
            {c.title}
          </button>
        ))}
      </div>
      <label className="srch mb-2 !w-full !bg-paper border border-line">
        <Search className="h-4 w-4 flex-none text-muted" aria-hidden="true" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Быстрый поиск по ленте" aria-label="Быстрый поиск по ленте" />
      </label>
      {list.length === 0 ? (
        <p className="py-8 text-muted" aria-live="polite">
          Ничего не нашли. <button type="button" className="font-bold text-blue underline" onClick={() => { setQ(""); setCat("all"); }}>Сбросить фильтры</button>
        </p>
      ) : (
        <ul className="feed">
          {list.map((i) => (
            <li key={i.slug}>
              <Link className="row" href={"/news/" + i.slug + "/"}>
                <span className="d">{i.date}</span>
                <span>
                  <span className="t block">{i.title}</span>
                  <span className="l block">{i.subtitle}</span>
                  <span className="r">
                    <span className="inline-block h-2 w-2 rounded-full" style={{ background: i.color }} />
                    {i.catTitle}
                    {i.regionTag ? <span className="rtag">{i.regionTag}</span> : null}
                    {i.formatTitle ? <span className="bdg">{i.formatTitle}</span> : null}
                    <span>· {i.readTime} мин</span>
                  </span>
                </span>
                <span className="th" style={{ backgroundImage: "linear-gradient(135deg, " + i.from + ", " + i.to + ")" }}>
                  {i.cover ? <Image src={i.cover} alt={i.coverAlt ?? ""} fill sizes="96px" className="object-cover" /> : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
