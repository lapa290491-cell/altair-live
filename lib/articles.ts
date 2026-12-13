import { z } from "zod";
import raw from "@/data/articles.json";
import { CATEGORY_SLUGS, FORMAT_SLUGS, REGION_SLUGS, getCategory, getRegion } from "@/lib/taxonomy";
import { TIME_ZONE } from "@/lib/site";

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(\.\d+)?(Z|[+-]\d{2}:\d{2})$/, "ISO-дата с часовым поясом, например 2026-12-09T12:00:00+08:00");

const blockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("paragraph"), text: z.string().min(1) }),
  z.object({ type: z.literal("heading"), text: z.string().min(1) }),
  z.object({ type: z.literal("list"), items: z.array(z.string().min(1)).min(1) }),
  z.object({ type: z.literal("quote"), text: z.string().min(1), author: z.string().optional() }),
  z.object({
    type: z.literal("table"),
    headers: z.array(z.string()).min(1),
    rows: z.array(z.array(z.string())).min(1),
  }),
]);

export const articleSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug: латиница в нижнем регистре, цифры и дефисы"),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  excerpt: z.string().min(1),
  content: z.array(blockSchema).min(1),
  categorySlug: z.enum(CATEGORY_SLUGS),
  regionSlug: z.enum(REGION_SLUGS),
  format: z.enum(FORMAT_SLUGS),
  publishedAt: isoDate,
  updatedAt: isoDate.optional(),
  author: z.string().min(1),
  readTime: z.number().int().positive(),
  coverImage: z.string().min(1).optional(),
  coverAlt: z.string().optional(),
  sources: z.array(z.object({ title: z.string().min(1), url: z.url() })).min(1),
  coverIsIllustration: z.boolean().optional(),
  featured: z.boolean(),
  brief: z.array(z.string().min(1)).max(5).optional(),
  keyNumber: z.object({ value: z.string().min(1), label: z.string().min(1), from: z.string().optional() }).optional(),
  heroTitle: z.object({ main: z.string().min(1), accent: z.string().min(1), dek: z.string().optional() }).optional(),
  whatChanges: z
    .object({
      forWhom: z.string().optional(),
      inPractice: z.string().optional(),
      watchNext: z.string().optional(),
      actionToday: z.string().optional(),
    })
    .optional(),
});

export type Article = z.infer<typeof articleSchema>;
export type ContentBlock = z.infer<typeof blockSchema>;

function load(): Article[] {
  const parsed = z.array(articleSchema).safeParse(raw);
  if (!parsed.success) {
    throw new Error(`data/articles.json не прошёл проверку:\n${z.prettifyError(parsed.error)}`);
  }
  const seen = new Set<string>();
  for (const a of parsed.data) {
    if (seen.has(a.slug)) throw new Error(`data/articles.json: повторяется slug "${a.slug}"`);
    seen.add(a.slug);
  }
  return [...parsed.data].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

const ARTICLES = load();

export function getAllArticles(): Article[] {
  return ARTICLES;
}
export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
export function getArticlesByCategory(slug: string): Article[] {
  return ARTICLES.filter((a) => a.categorySlug === slug);
}
export function getArticlesByRegion(slug: string): Article[] {
  return ARTICLES.filter((a) => a.regionSlug === slug);
}
export function getArticlesByFormat(slug: string): Article[] {
  return ARTICLES.filter((a) => a.format === slug);
}
export function getFeaturedArticle(): Article | undefined {
  return ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
}
export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const others = ARTICLES.filter((a) => a.slug !== article.slug);
  const same = others.filter((a) => a.categorySlug === article.categorySlug || a.regionSlug === article.regionSlug);
  return [...same, ...others.filter((a) => !same.includes(a))].slice(0, limit);
}
export function getLatestPublishedAt(): string | undefined {
  return ARTICLES[0]?.publishedAt;
}

export function formatDate(iso: string, withTime = false): string {
  return new Intl.DateTimeFormat("ru-RU", {
    timeZone: TIME_ZONE,
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(new Date(iso));
}

export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("ru-RU", { timeZone: TIME_ZONE, day: "numeric", month: "long" }).format(new Date(iso));
}

export function stripMarkup(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, "$1");
}

export function articlePlainText(a: Article): string {
  const parts: string[] = [a.excerpt];
  for (const b of a.content) {
    if (b.type === "list") parts.push(b.items.join(" "));
    else if (b.type === "table") parts.push([b.headers.join(" "), ...b.rows.map((r) => r.join(" "))].join(" "));
    else parts.push(b.text);
  }
  if (a.whatChanges) parts.push(Object.values(a.whatChanges).filter(Boolean).join(" "));
  return stripMarkup(parts.join(" "));
}

export interface SearchEntry {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  categoryTitle: string;
  regionTitle: string;
  publishedAt: string;
  text: string;
}

export function getSearchIndex(): SearchEntry[] {
  return ARTICLES.map((a) => ({
    slug: a.slug,
    title: a.title,
    subtitle: a.subtitle,
    excerpt: stripMarkup(a.excerpt),
    categoryTitle: getCategory(a.categorySlug)?.title ?? "",
    regionTitle: getRegion(a.regionSlug)?.fullTitle ?? "",
    publishedAt: a.publishedAt,
    text: articlePlainText(a),
  }));
}
