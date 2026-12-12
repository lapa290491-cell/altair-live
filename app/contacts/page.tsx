import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";
import { PageHeader } from "@/components/layout/PageHeader";
import { CONTACTS } from "@/lib/site";

export const metadata: Metadata = { title: "Контакты" };

export default function ContactsPage() {
  const rows: { label: string; value: string; href?: string }[] = [
    { label: "Редакция", value: CONTACTS.editorialEmail, href: `mailto:${CONTACTS.editorialEmail}` },
    { label: "Сообщить новость", value: CONTACTS.newsEmail, href: `mailto:${CONTACTS.newsEmail}` },
    { label: "Реклама и партнёрство", value: CONTACTS.adsEmail, href: `mailto:${CONTACTS.adsEmail}` },
    { label: "Телефон", value: CONTACTS.phone, href: `tel:${CONTACTS.phone.replace(/[^+\d]/g, "")}` },
    { label: "Telegram", value: CONTACTS.telegram, href: CONTACTS.telegram.startsWith("http") ? CONTACTS.telegram : undefined },
    { label: "ВКонтакте", value: CONTACTS.vk, href: CONTACTS.vk.startsWith("http") ? CONTACTS.vk : undefined },
  ].filter((r) => r.value);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 md:py-12">
      <PageHeader kicker="Контакты" title="Связаться с редакцией" />

      <div className="rounded-2xl border border-line bg-paper p-6 md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <LogoMark className="h-10 w-10" />
          <div>
            <div className="text-xl font-semibold">Альтаир — {CONTACTS.city}</div>
            <div className="text-sm text-muted">Редакция сибирского медиапортала «Альтаир Live»</div>
          </div>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Город</dt>
            <dd className="mt-1 font-medium">{CONTACTS.city}</dd>
          </div>
          {rows.map((r) => (
            <div key={r.label}>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{r.label}</dt>
              <dd className="mt-1 font-medium">
                {r.href ? <a href={r.href} className="text-blue hover:underline">{r.value}</a> : r.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-paper p-5">
          <div className="font-semibold">Нашли ошибку?</div>
          <p className="mt-1 text-sm text-muted">Мы исправляем неточности и фиксируем существенные правки.</p>
          <Link href="/corrections" className="mt-3 inline-block text-sm text-blue">Политика исправлений →</Link>
        </div>
        <div className="rounded-2xl border border-line bg-paper p-5">
          <div className="font-semibold">Как мы работаем</div>
          <p className="mt-1 text-sm text-muted">Источники, проверка фактов и разделение фактов и мнений.</p>
          <Link href="/editorial-policy" className="mt-3 inline-block text-sm text-blue">Редакционная политика →</Link>
        </div>
      </div>
    </div>
  );
}
