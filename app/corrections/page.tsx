import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = { title: "Исправления" };

export default function CorrectionsPage() {
  return (
    <div className="mx-auto wrap max-w-[860px] py-8 md:py-12">
      <PageHeader kicker="Редакция" title="Исправления" />
      <div className="space-y-5 text-[17px] leading-relaxed text-ink/90">
        <p>Если в материале «Альтаира» есть ошибка, мы её исправляем. Существенные исправления — в цифрах, датах, именах и выводах — отмечаются в самой статье с датой обновления.</p>
        <p>Сообщить о неточности можно через <Link href="/contacts" className="text-blue hover:underline">контакты редакции</Link>. Пожалуйста, укажите ссылку на материал и источник, который подтверждает правку.</p>
        <h2 className="pt-2 text-2xl font-semibold tracking-tight">Журнал исправлений</h2>
        <p className="text-muted">Существенных исправлений пока не было.</p>
      </div>
    </div>
  );
}
