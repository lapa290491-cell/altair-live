import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { CONTACTS, withBasePath } from "@/lib/site";

export const metadata: Metadata = { title: "Контакты, реклама и спецпроекты" };

export default function ContactsPage() {
  const rows: { label: string; value: string; href?: string }[] = [
    { label: "Редакция", value: CONTACTS.editorialEmail, href: "mailto:" + CONTACTS.editorialEmail },
    { label: "Сообщить новость", value: CONTACTS.newsEmail, href: "mailto:" + CONTACTS.newsEmail },
    { label: "Реклама и спецпроекты", value: CONTACTS.adsEmail, href: "mailto:" + CONTACTS.adsEmail },
    { label: "Телефон", value: CONTACTS.phone, href: "tel:" + CONTACTS.phone.replace(/[^+\d]/g, "") },
    { label: "Telegram", value: CONTACTS.telegram, href: CONTACTS.telegram.startsWith("http") ? CONTACTS.telegram : undefined },
    { label: "MAX", value: CONTACTS.max, href: CONTACTS.max.startsWith("http") ? CONTACTS.max : undefined },
    { label: "ВКонтакте", value: CONTACTS.vk, href: CONTACTS.vk.startsWith("http") ? CONTACTS.vk : undefined },
  ].filter((r) => r.value);

  return (
    <div className="wrap py-8 md:py-12">
      <div className="mx-auto max-w-[920px]">
        <PageHeader kicker="Контакты" title="Связаться с «Альтаиром»" description="Редакция сибирского медиапортала. Пишем об Иркутске, Байкале и соседних регионах." />

        <section className="card p-6 md:p-8 hover:!translate-y-0">
          <dl className="grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-muted">Город</dt>
              <dd className="mt-1 text-lg font-semibold">{CONTACTS.city}</dd>
            </div>
            {rows.map((r) => (
              <div key={r.label}>
                <dt className="text-xs font-bold uppercase tracking-wide text-muted">{r.label}</dt>
                <dd className="mt-1 text-lg font-semibold">{r.href ? <a href={r.href} className="text-blue underline">{r.value}</a> : r.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="reklama" className="nat mt-10 scroll-mt-28 !p-7 md:!p-10">
          <span className="lab">Для бизнеса</span>
          <h2 className="text-3xl font-extrabold tracking-tight">Реклама и спецпроекты</h2>
          <p className="max-w-2xl !text-base">Помогаем местному бизнесу говорить с читателями Иркутска и Сибири на языке пользы — без кричащих баннеров.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ["Нативный спецпроект", "Серия материалов или интерактив в редакционной вёрстке: гиды, разборы, калькуляторы."],
              ["Партнёрский материал", "Один глубокий текст о вашем продукте или услуге с понятной пользой для читателя."],
              ["Спонсорство рубрики", "Ваш бренд рядом с «Числами дня», афишей «Куда сходить» или форматом «Альтаир посчитал»."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-[6px_20px_6px_20px] bg-white/10 p-5">
                <div className="font-bold">{t}</div>
                <div className="mt-2 text-sm leading-relaxed text-[#C8D7EA]">{d}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 !text-sm">Все рекламные материалы помечаются как реклама и регистрируются в ЕРИР в соответствии с законом «О рекламе». Редакционные материалы не продаются.</p>
          {CONTACTS.adsEmail ? (
            <a href={"mailto:" + CONTACTS.adsEmail} className="go">Написать о рекламе →</a>
          ) : CONTACTS.telegram ? (
            <a href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer" className="go">Написать в Telegram →</a>
          ) : null}
        </section>

        <section id="kanaly" className="box2 mt-10 scroll-mt-28">
          <h4>Telegram, MAX и RSS</h4>
          <p>Новые материалы «Альтаира» можно получать через RSS-ленту в любом агрегаторе.{CONTACTS.telegram || CONTACTS.max ? " Подписывайтесь и на наши каналы в мессенджерах." : ""}</p>
          <div className="b">
            <a href={withBasePath("/rss.xml")}>RSS-лента</a>
            {CONTACTS.telegram ? <a href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer">Telegram</a> : null}
            {CONTACTS.max ? <a href={CONTACTS.max} target="_blank" rel="noopener noreferrer">MAX</a> : null}
          </div>
        </section>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link href="/corrections/" className="card p-5">
            <div className="t">Нашли ошибку?</div>
            <p className="mt-1 text-sm text-muted">Мы исправляем неточности и фиксируем существенные правки.</p>
          </Link>
          <Link href="/editorial-policy/" className="card p-5">
            <div className="t">Как мы работаем</div>
            <p className="mt-1 text-sm text-muted">Источники, проверка фактов и разделение фактов и мнений.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
