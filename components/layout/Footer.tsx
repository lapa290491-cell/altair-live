import Link from "next/link";
import { CATEGORIES, REGIONS, FORMATS } from "@/lib/taxonomy";
import { CONTACTS, SITE_TAGLINE, withBasePath } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="foot mt-16">
      <div className="wrap py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="logo !text-white"><span>Альтаир<em>.</em>live</span></div>
            <p className="mt-3 text-sm leading-relaxed">{SITE_TAGLINE}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <a href={withBasePath("/rss.xml")} className="rounded-full border border-white/20 px-3 py-1.5 text-white">RSS</a>
              {CONTACTS.telegram ? (
                <a href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-3 py-1.5 text-white">Telegram</a>
              ) : null}
              {CONTACTS.max ? (
                <a href={CONTACTS.max} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-3 py-1.5 text-white">MAX</a>
              ) : null}
              {!CONTACTS.telegram || !CONTACTS.max ? (
                <Link href="/contacts/#kanaly" className="rounded-full border border-white/20 px-3 py-1.5 text-white">Telegram и MAX</Link>
              ) : null}
            </div>
          </div>
          <div>
            <h5>Рубрики</h5>
            <ul className="space-y-2">
              {CATEGORIES.map((c) => (
                <li key={c.slug}><Link href={"/category/" + c.slug + "/"}>{c.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Регионы и форматы</h5>
            <ul className="space-y-2">
              {REGIONS.map((r) => (
                <li key={r.slug}><Link href={"/region/" + r.slug + "/"}>{r.fullTitle}</Link></li>
              ))}
              <li><Link href="/world/">В мире: Мир → Сибирь</Link></li>
              {FORMATS.filter((f) => f.path).map((f) => (
                <li key={f.slug}><Link href={f.path + "/"}>{f.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Редакция</h5>
            <ul className="space-y-2">
              <li><Link href="/about/">О редакции</Link></li>
              <li><Link href="/contacts/">Контакты</Link></li>
              <li><Link href="/contacts/#reklama">Реклама и спецпроекты</Link></li>
              <li><Link href="/editorial-policy/">Редакционная политика</Link></li>
              <li><Link href="/corrections/">Исправления</Link></li>
              <li><Link href="/privacy/">Конфиденциальность</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs md:flex-row">
          <span>© {year} Альтаир.live · Иркутск · 16+</span>
          <span>При использовании материалов ссылка на «Альтаир.live» обязательна.</span>
        </div>
      </div>
    </footer>
  );
}
