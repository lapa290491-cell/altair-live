"use client";

import { useState } from "react";

export function ShareButtons({ title, url }: { title: string; url: string }) {
  const [status, setStatus] = useState<string | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Ссылка скопирована");
    } catch {
      setStatus("Не удалось скопировать — скопируйте адрес из строки браузера");
    }
  }

  async function share() {
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        return;
      }
    }
    await copy();
  }

  const tg = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
  const vk = `https://vk.com/share.php?url=${encodeURIComponent(url)}`;

  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <button onClick={share} className="rounded-full border border-line px-4 py-1.5 hover:border-blue hover:text-blue">Поделиться</button>
      <button onClick={copy} className="rounded-full border border-line px-4 py-1.5 hover:border-blue hover:text-blue">Скопировать ссылку</button>
      <a href={tg} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-4 py-1.5 hover:border-blue hover:text-blue">Telegram</a>
      <a href={vk} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-4 py-1.5 hover:border-blue hover:text-blue">ВКонтакте</a>
      {status && <span className="text-muted" role="status">{status}</span>}
    </div>
  );
}
