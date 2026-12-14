import taxonomy from "@/data/taxonomy.json";

export type CategorySlug = "na-sluhu" | "chto-tvoritsya" | "nashi-dengi" | "sibirskiy-dvizh" | "nashi-lyudi" | "kuda-shodit";
export type RegionSlug = "irkutsk" | "ulan-ude" | "krasnoyarsk" | "siberia" | "world";
export type FormatSlug = "standard" | "vtoroy-vopros" | "poschital" | "izmenilos";

export interface Category { slug: CategorySlug; title: string; description: string; from: string; to: string }
export interface Region { slug: RegionSlug; title: string; fullTitle: string; seoTitle: string; description: string; lead: string }
export interface Format { slug: FormatSlug; title: string; path: string; description: string }

export const CATEGORY_SLUGS = ["na-sluhu", "chto-tvoritsya", "nashi-dengi", "sibirskiy-dvizh", "nashi-lyudi", "kuda-shodit"] as const;
export const REGION_SLUGS = ["irkutsk", "ulan-ude", "krasnoyarsk", "siberia", "world"] as const;
export const FORMAT_SLUGS = ["standard", "vtoroy-vopros", "poschital", "izmenilos"] as const;

export const CATEGORIES = taxonomy.categories as Category[];
export const ALL_REGIONS = taxonomy.regions as Region[];
/** Регионы-страницы /region/<slug>/. «В мире» — отдельный раздел /world/, а не регион. */
export const REGIONS = ALL_REGIONS.filter((r) => r.slug !== "world");
/** Города для переключателя в шапке: Иркутск — главный. */
export const CITY_SLUGS = ["irkutsk", "ulan-ude", "krasnoyarsk"] as const;
export const CITIES = CITY_SLUGS.map((s) => ALL_REGIONS.find((r) => r.slug === s)!) as Region[];

/** Путь страницы региона (для «В мире» — /world). */
export function regionPath(slug: string): string {
  return slug === "world" ? "/world/" : "/region/" + slug + "/";
}
export const FORMATS = taxonomy.formats as Format[];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
export function getRegion(slug: string): Region | undefined {
  return ALL_REGIONS.find((r) => r.slug === slug);
}
export function getFormat(slug: string): Format | undefined {
  return FORMATS.find((f) => f.slug === slug);
}
