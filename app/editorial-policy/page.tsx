import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = { title: "Редакционная политика" };

export default function EditorialPolicyPage() {
  return (
    <div className="mx-auto wrap max-w-[860px] py-8 md:py-12">
      <PageHeader kicker="Редакция" title="Редакционная политика" />
      <ul className="list-disc space-y-3 pl-5 text-[17px] leading-relaxed text-ink/90">
        <li>Чётко разделяем факт, версию, мнение и редакционный расчёт.</li>
        <li>Каждое фактическое утверждение связано с источником; источники перечислены в конце материала.</li>
        <li>Если источники расходятся, мы прямо пишем об этом и указываем все версии.</li>
        <li>Не публикуем выдуманные цитаты, события или «экспертов».</li>
        <li>Расчёты «Альтаир посчитал» сопровождаются входными данными и оговорками.</li>
        <li>Политические темы освещаем по единым стандартам подтверждения.</li>
        <li>Ошибки исправляем открыто — см. раздел «Исправления».</li>
      </ul>
    </div>
  );
}
