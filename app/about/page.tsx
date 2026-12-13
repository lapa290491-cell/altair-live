import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = { title: "О проекте" };

export default function AboutPage() {
  return (
    <div className="mx-auto wrap max-w-[860px] py-8 md:py-12">
      <PageHeader kicker="О редакции" title="Альтаир.live" description="Не просто что случилось. Что это меняет, для кого и что будет дальше." />
      <div className="space-y-5 text-[17px] leading-relaxed text-ink/90">
        <p>
          «Альтаир.live» — сибирский медиапортал. Наше географическое ядро — Иркутск и Иркутская область, Улан-Удэ и Бурятия, Красноярск и край, а также Байкал и вся Сибирь.
        </p>
        <p>
          Мы пишем о том, что касается жизни здесь: городе и транспорте, тарифах и деньгах, людях и событиях. В каждом материале стараемся ответить на главный вопрос читателя — что это меняет лично для него.
        </p>
        <h2 className="pt-2 text-2xl font-semibold tracking-tight">Наши форматы</h2>
        <ul className="space-y-2">
          <li><Link href="/vtoroy-vopros" className="font-semibold text-blue">Второй вопрос</Link> — после громкой новости отвечаем на следующий проверяемый вопрос.</li>
          <li><Link href="/poschital" className="font-semibold text-blue">Альтаир посчитал</Link> — переводим решения и тарифы в рубли с понятными формулами.</li>
          <li><Link href="/izmenilos" className="font-semibold text-blue">Изменилось</Link> — что поменялось в правилах и что с этим делать сегодня.</li>
        </ul>
        <p>
          Каждый факт в материалах связан с источником, а сами источники перечислены в конце статьи. Подробнее — в <Link href="/editorial-policy" className="text-blue hover:underline">редакционной политике</Link>.
        </p>
      </div>
    </div>
  );
}
