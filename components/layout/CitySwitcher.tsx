"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { CITIES, regionPath } from "@/lib/taxonomy";

/**
 * Переключатель города «Иркутск · Улан-Удэ · Красноярск» и ссылка на раздел «В мире».
 * Иркутск — главный город (главная страница), остальные ведут на статичные страницы регионов.
 */
export function CitySwitcher() {
  const clean = (usePathname() || "/").replace(/\/+$/, "") || "/";
  const onWorld = clean === "/world";
  const otherCity = CITIES.find((c) => c.slug !== "irkutsk" && clean === "/region/" + c.slug);
  const active = onWorld ? null : (otherCity?.slug ?? "irkutsk");

  return (
    <div className="cities">
      <nav className="wrap no-sb" aria-label="Выбор города">
        <span className="lab">Город</span>
        <div className="pills">
          {CITIES.map((c) => (
            <Link
              key={c.slug}
              href={c.slug === "irkutsk" ? "/" : regionPath(c.slug)}
              className={active === c.slug ? "on" : ""}
              aria-current={active === c.slug ? "page" : undefined}
            >
              {c.title}
            </Link>
          ))}
        </div>
        <Link href="/world/" className={"world" + (onWorld ? " on" : "")} aria-current={onWorld ? "page" : undefined}>
          <Globe className="h-3.5 w-3.5" aria-hidden="true" />
          В мире
        </Link>
      </nav>
    </div>
  );
}
