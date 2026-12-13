export { SITE_URL, BASE_PATH, SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION, TIME_ZONE } from "@/site.config.mjs";
import { BASE_PATH, SITE_URL } from "@/site.config.mjs";

/** Добавляет basePath к локальному пути из public/ (например, "/covers/x.jpg"). */
export function withBasePath(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Абсолютный URL страницы сайта (с завершающим слэшем, как в trailingSlash). */
export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean.endsWith("/") ? clean : `${clean}/`}`;
}

/**
 * Контакты редакции. Пустые поля на сайте не показываются —
 * впишите реальные адреса, когда они будут готовы.
 */
export const CONTACTS = {
  city: "Иркутск",
  editorialEmail: "",
  newsEmail: "",
  adsEmail: "",
  phone: "",
  telegram: "",
  max: "",
  vk: "",
};
