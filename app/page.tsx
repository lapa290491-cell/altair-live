import Image from "next/image";
import Link from "next/link";
import { HeroLead } from "@/components/home/HeroLead";
import { HomeFeed, type FeedItem } from "@/components/home/HomeFeed";
import { FormatBadge } from "@/components/news/FormatBadge";
import { formatShortDate, getFeaturedArticle, getSiberianArticles } from "@/lib/articles";
import { CATEGORIES, FORMATS, getCategory, getFormat, getRegion } from "@/lib/taxonomy";
import { CONTACTS, withBasePath } from "@/lib/site";

export default function HomePage() {
  const all = getSiberianArticles();
  const hero = getFeaturedArticle();
  if (!hero) return null;
  const rest = all.filter((a) => a.slug !== hero.slug);
  // «Молнии» — про Иркутск и Сибирь; новости других городов живут в ленте и на страницах городов
  const local = rest.filter((a) => a.regionSlug === "irkutsk" || a.regionSlug === "siberia");
  const flash = local[0];
  const flashes = local.slice(0, 4);
  const numbers = local.filter((a) => a.keyNumber).slice(0, 3);
  const heroHref = "/news/" + hero.slug + "/";
  const cat = getCategory(hero.categorySlug);

  const feed: FeedItem[] = rest.map((a) => {
    const c = getCategory(a.categorySlug);
    return {
      slug: a.slug,
      title: a.title,
      subtitle: a.subtitle,
      date: formatShortDate(a.publishedAt),
      cat: a.categorySlug,
      catTitle: c?.title ?? "",
      color: c?.to ?? "#0B3B73",
      from: c?.from ?? "#0B3B73",
      to: c?.to ?? "#FF5B45",
      formatTitle: a.format !== "standard" ? getFormat(a.format)?.title : undefined,
      region: getRegion(a.regionSlug)?.fullTitle ?? "",
      regionTag: a.regionSlug === "ulan-ude" || a.regionSlug === "krasnoyarsk" ? getRegion(a.regionSlug)?.title : undefined,
      readTime: a.readTime,
      cover: a.coverImage ? withBasePath(a.coverImage) : undefined,
      coverAlt: a.coverAlt,
    };
  });

  return (
    <div className="wrap">
      <section className="hero" aria-label="Главная новость">
        <div className="min-w-0">
          <div className="kick">
            <FormatBadge format={hero.format} />
            {cat ? <Link href={"/category/" + cat.slug + "/"} className="hover:text-ink">{cat.title}</Link> : null}
            <span>·</span>
            <span>{formatShortDate(hero.publishedAt)}</span>
            <span>·</span>
            <span>{hero.readTime} мин</span>
          </div>
          <h1>
            <Link href={heroHref}>
              {hero.heroTitle ? (
                <>
                  {hero.heroTitle.main} <mark>{hero.heroTitle.accent}</mark>
                </>
              ) : (
                hero.title
              )}
            </Link>
          </h1>
          <p className="dek">{hero.heroTitle?.dek ?? hero.subtitle}</p>
          <HeroLead
            href={heroHref}
            brief={hero.brief ?? []}
            excerpt={hero.excerpt}
            forWhom={hero.whatChanges?.forWhom}
            inPractice={hero.whatChanges?.inPractice}
          />
        </div>
        <div className="hr">
          <Link href={heroHref} className="absolute inset-0 z-[1]" aria-label={hero.title}>
            {hero.coverImage ? (
              <span className="ph">
                <Image src={withBasePath(hero.coverImage)} alt={hero.coverAlt ?? hero.title} fill priority sizes="(min-width: 860px) 500px, 100vw" />
              </span>
            ) : null}
            <span className="shade" />
            {hero.keyNumber ? (
              <>
                <span className="bignum">
                  {hero.keyNumber.from ? (
                    <>
                      <s>{hero.keyNumber.from}</s>
                      <i>→</i>
                    </>
                  ) : null}
                  <b>{hero.keyNumber.value}</b>
                </span>
                <span className="lb">{hero.keyNumber.label}</span>
              </>
            ) : null}
            {hero.coverIsIllustration ? <span className="ill">Иллюстрация</span> : null}
          </Link>
          {flash ? (
            <Link href={"/news/" + flash.slug + "/"} className="fc">
              <small><i />Молния · {formatShortDate(flash.publishedAt)}</small>
              <b>{flash.title}</b>
            </Link>
          ) : null}
        </div>
      </section>

      <section className="fl" aria-label="Молнии">
        {flashes.map((a) => (
          <Link key={a.slug} href={"/news/" + a.slug + "/"}>
            <small>⚡ {formatShortDate(a.publishedAt)} · {getCategory(a.categorySlug)?.title}</small>
            <b>{a.title}</b>
          </Link>
        ))}
      </section>

      {numbers.length > 0 && (
        <section aria-label="Числа дня">
          <div className="sec-h">
            <h2>Числа дня</h2>
            <span>Цифры из наших разборов — нажмите, чтобы прочитать</span>
          </div>
          <div className="nums">
            {numbers.map((a) => (
              <Link key={a.slug} href={"/news/" + a.slug + "/"}>
                <strong>{a.keyNumber!.value}</strong>
                <span>{a.keyNumber!.label}</span>
                <small>{getCategory(a.categorySlug)?.title} · {formatShortDate(a.publishedAt)} →</small>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="body">
        <section aria-label="Лента материалов" className="min-w-0">
          <div className="sec-h">
            <h2>Лента</h2>
            <span>{all.length} материалов · <Link href="/search/" className="font-bold text-coral">Поиск по всем →</Link></span>
          </div>
          <HomeFeed items={feed} cats={CATEGORIES.map((c) => ({ slug: c.slug, title: c.title, color: c.to }))} />
        </section>
        <aside className="side">
          <div className="nat">
            <span className="lab">Для бизнеса</span>
            <h4>Спецпроекты и реклама на «Альтаире»</h4>
            <p>Расскажем о вашем деле так же внимательно, как о городе: понятно, проверенно и в редакционной вёрстке.</p>
            <ul>
              <li>Нативные спецпроекты и партнёрские разборы</li>
              <li>Спонсорство рубрик и «Чисел дня»</li>
              <li>Вся реклама маркируется по закону</li>
            </ul>
            <Link href="/contacts/#reklama" className="go">Обсудить проект →</Link>
          </div>
          <div className="box2">
            <h4>Альтаир в ленте</h4>
            <p>Подпишитесь на RSS — новые материалы будут приходить в ваш агрегатор. Каналы в Telegram и MAX — в разделе контактов.</p>
            <div className="b">
              <a href={withBasePath("/rss.xml")}>RSS-лента</a>
              {CONTACTS.telegram ? (
                <a href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
              ) : (
                <Link href="/contacts/#kanaly">Telegram и MAX</Link>
              )}
            </div>
          </div>
          <div className="fmt">
            <div className="pg-k mb-1">Форматы Альтаира</div>
            {FORMATS.filter((f) => f.path).map((f) => (
              <Link key={f.slug} href={f.path + "/"}>
                <b>{f.title}</b>
                <span>{f.description}</span>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
