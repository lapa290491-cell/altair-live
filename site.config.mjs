// Единая точка настройки адреса сайта.
// Когда купим домен на Reg.ru — достаточно задать переменную окружения
//   NEXT_PUBLIC_SITE_URL=https://ваш-домен.ru
// (или поменять DEFAULT_SITE_URL ниже). basePath, канонические ссылки, sitemap, RSS,
// robots.txt и Open Graph пересчитаются автоматически.

export const DEFAULT_SITE_URL = "https://lapa290491-cell.github.io/altair-live";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).trim().replace(/\/+$/, "");

// Подпуть сайта: для GitHub Pages это "/altair-live", для своего домена — пустая строка.
// Вычисляется из SITE_URL; при необходимости можно переопределить NEXT_PUBLIC_BASE_PATH.
export const BASE_PATH =
  process.env.NEXT_PUBLIC_BASE_PATH !== undefined && process.env.NEXT_PUBLIC_BASE_PATH !== ""
    ? process.env.NEXT_PUBLIC_BASE_PATH.replace(/\/+$/, "")
    : new URL(SITE_URL).pathname.replace(/\/+$/, "");

export const SITE_NAME = "Альтаир.live";
export const SITE_TAGLINE = "Не просто что случилось. Что это меняет, для кого и что будет дальше.";
export const SITE_DESCRIPTION =
  "Сибирский медиапортал: Иркутск, Улан-Удэ, Красноярск и Байкал. Не просто что случилось — что это меняет, для кого и что будет дальше.";
export const TIME_ZONE = "Asia/Irkutsk";
