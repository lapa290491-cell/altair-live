import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";
import { CATEGORIES, REGIONS, FORMATS } from "@/lib/taxonomy";
import { SITE_TAGLINE, withBasePath } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2 text-lg font-semibold">
              <LogoMark className="h-7 w-7" /> Альтаир Live
            </div>
            <p className="text-sm leading-relaxed text-muted">{SITE_TAGLINE}</p>
            <a href={withBasePath("/rss.xml")} className="mt-3 inline-block text-sm text-blue hover:underline">RSS-лента</a>
          </div>
          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">Рубрики</div>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.slug}><Link href={`/category/${c.slug}`} className="hover:text-blue">{c.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">Регионы и форматы</div>
            <ul className="space-y-2 text-sm">
              {REGIONS.map((r) => (
                <li key={r.slug}><Link href={`/region/${r.slug}`} className="hover:text-blue">{r.fullTitle}</Link></li>
              ))}
              {FORMATS.filter((f) => f.path).map((f) => (
                <li key={f.slug}><Link href={f.path} className="hover:text-blue">{f.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">Редакция</div>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-blue">О проекте</Link></li>
              <li><Link href="/editorial-policy" className="hover:text-blue">Редакционная политика</Link></li>
              <li><Link href="/corrections" className="hover:text-blue">Исправления</Link></li>
              <li><Link href="/privacy" className="hover:text-blue">Конфиденциальность</Link></li>
              <li><Link href="/contacts" className="hover:text-blue">Контакты</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-line pt-6 text-xs text-muted md:flex-row">
          <span>© {year} Альтаир Live · Иркутск</span>
          <span>При использовании материалов ссылка на «Альтаир Live» обязательна.</span>
        </div>
      </div>
    </footer>
  );
}
