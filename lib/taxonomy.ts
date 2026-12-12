import taxonomy from "@/data/taxonomy.json";

export type CategorySlug = "na-sluhu" | "chto-tvoritsya" | "nashi-dengi" | "sibirskiy-dvizh" | "nashi-lyudi" | "kuda-shodit";
export type RegionSlug = "irkutsk" | "ulan-ude" | "krasnoyarsk" | "siberia";
export type FormatSlug = "standard" | "vtoroy-vopros" | "poschital" | "izmenilos";

export interface Category { slug: CategorySlug; title: string; description: string; from: string; to: string }
export interface Region { slug: RegionSlug; title: string; fullTitle: string }
export interface Format { slug: FormatSlug; title: string; path: string; description: string }

export const CATEGORY_SLUGS = ["na-sluhu", "chto-tvoritsya", "nashi-dengi", "sibirskiy-dvizh", "nashi-lyudi", "kuda-shodit"] as const;
export const REGION_SLUGS = ["irkutsk", "ulan-ude", "krasnoyarsk", "siberia"] as const;
export const FORMAT_SLUGS = ["standard", "vtoroy-vopros", "poschital", "izmenilos"] as const;

export const CATEGORIES = taxonomy.categories as Category[];
export const REGIONS = taxonomy.regions as Region[];
export const FORMATS = taxonomy.formats as Format[];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
export function getRegion(slug: string): Region | undefined {
  return REGIONS.find((r) => r.slug === slug);
}
export function getFormat(slug: string): Format | undefined {
  return FORMATS.find((f) => f.slug === slug);
}
