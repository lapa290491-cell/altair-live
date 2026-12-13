import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = { title: "Политика конфиденциальности" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto wrap max-w-[860px] py-8 md:py-12">
      <PageHeader kicker="Документы" title="Политика конфиденциальности" />
      <div className="space-y-5 text-[17px] leading-relaxed text-ink/90">
        <p>Сайт «Альтаир.live» не требует регистрации и не собирает персональные данные через формы.</p>
        <p>Поиск по сайту работает прямо в вашем браузере: запросы не отправляются на наши серверы.</p>
        <p>Если мы подключим аналитику или подписку, эта страница будет обновлена: мы опишем, какие данные собираются, зачем и как от этого отказаться.</p>
      </div>
    </div>
  );
}
