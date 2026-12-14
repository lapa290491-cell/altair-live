"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { CitySwitcher } from "@/components/layout/CitySwitcher";
import { CATEGORIES } from "@/lib/taxonomy";

export function Header() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const [q, setQ] = useState("");
  const clean = pathname.replace(/\/+$/, "") || "/";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const v = q.trim();
    router.push(v ? "/search/?q=" + encodeURIComponent(v) : "/search/");
  }

  return (
    <>
    <CitySwitcher />
    <header className="hd">
      <div className="wrap">
        <Link href="/" aria-label="Альтаир.live — на главную">
          <Logo />
        </Link>
        <nav className="nav no-sb" aria-label="Рубрики">
          <Link href="/" className={clean === "/" ? "on" : ""}>Главное</Link>
          {CATEGORIES.map((c) => {
            const href = "/category/" + c.slug;
            return (
              <Link key={c.slug} href={href + "/"} className={clean === href ? "on" : ""}>
                {c.title}
              </Link>
            );
          })}
        </nav>
        <form className="srch" role="search" onSubmit={submit}>
          <Search className="h-4 w-4 flex-none text-muted" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Поиск: ЖКУ, Байкал…"
            aria-label="Поиск по материалам"
            enterKeyHint="search"
          />
        </form>
      </div>
    </header>
    </>
  );
}
