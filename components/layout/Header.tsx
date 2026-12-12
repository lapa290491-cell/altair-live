"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { CATEGORIES, REGIONS, FORMATS } from "@/lib/taxonomy";

const SPECIAL = FORMATS.filter((f) => f.path);

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" aria-label="Альтаир Live — на главную" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {CATEGORIES.slice(0, 4).map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="text-ink/70 transition hover:text-ink">
              {c.title}
            </Link>
          ))}
          <Link href="/vtoroy-vopros" className="text-blue">Второй вопрос</Link>
        </nav>

        <div className="flex items-center gap-1.5">
          <Link href="/search" className="rounded-lg p-2 text-ink/70 hover:bg-canvas" aria-label="Поиск">
            <Search className="h-5 w-5" />
          </Link>
          <button
            className="rounded-lg p-2 text-ink/70 hover:bg-canvas"
            onClick={() => setOpen(!open)}
            aria-label="Меню"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-paper">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 md:grid-cols-3">
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Рубрики</div>
              <div className="grid gap-1">
                {CATEGORIES.map((c) => (
                  <Link key={c.slug} href={`/category/${c.slug}`} className="rounded-lg px-2 py-2 font-medium hover:bg-canvas" onClick={() => setOpen(false)}>
                    {c.title}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Форматы</div>
              <div className="grid gap-1">
                {SPECIAL.map((f) => (
                  <Link key={f.slug} href={f.path} className="rounded-lg px-2 py-2 font-medium text-blue hover:bg-canvas" onClick={() => setOpen(false)}>
                    {f.title}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Регионы</div>
              <div className="flex flex-wrap gap-2">
                {REGIONS.map((r) => (
                  <Link key={r.slug} href={`/region/${r.slug}`} className="rounded-full bg-canvas px-3 py-1.5 text-sm font-medium" onClick={() => setOpen(false)}>
                    {r.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
