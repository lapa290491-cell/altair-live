// Генерирует public/robots.txt, public/sitemap.xml и public/rss.xml из data/articles.json.
// Запускается автоматически перед `npm run build` и `npm run dev`.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "../site.config.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const articles = JSON.parse(readFileSync(join(root, "data/articles.json"), "utf8"));
const taxonomy = JSON.parse(readFileSync(join(root, "data/taxonomy.json"), "utf8"));

// --- Базовая проверка данных (полная — в lib/articles.ts через zod) ---
const errors = [];
const cats = new Set(taxonomy.categories.map((c) => c.slug));
const regs = new Set(taxonomy.regions.map((r) => r.slug));
const fmts = new Set(taxonomy.formats.map((f) => f.slug));
const slugs = new Set();
for (const a of articles) {
  const where = `статья "${a.slug ?? a.id ?? "?"}"`;
  if (!a.slug || slugs.has(a.slug)) errors.push(`${where}: пустой или повторяющийся slug`);
  slugs.add(a.slug);
  if (!cats.has(a.categorySlug)) errors.push(`${where}: неизвестная рубрика ${a.categorySlug}`);
  if (!regs.has(a.regionSlug)) errors.push(`${where}: неизвестный регион ${a.regionSlug}`);
  if (!fmts.has(a.format)) errors.push(`${where}: неизвестный формат ${a.format}`);
  if (Number.isNaN(Date.parse(a.publishedAt))) errors.push(`${where}: некорректная дата publishedAt`);
}
if (errors.length) {
  console.error("Ошибки в data/articles.json:\n- " + errors.join("\n- "));
  process.exit(1);
}

const sorted = [...articles].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
const url = (p) => `${SITE_URL}${p === "/" ? "/" : `${p}/`}`;
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const strip = (s) => String(s).replace(/\*\*(.+?)\*\*/g, "$1");
const latest = sorted[0]?.updatedAt ?? sorted[0]?.publishedAt ?? new Date().toISOString();
const iso = (d) => new Date(d).toISOString();

// robots.txt
const robots = `User-agent: *
Allow: /
Disallow: ${new URL(SITE_URL).pathname.replace(/\/$/, "")}/search/

Sitemap: ${SITE_URL}/sitemap.xml
`;

// sitemap.xml
const staticPages = ["/", "/vtoroy-vopros", "/poschital", "/izmenilos", "/about", "/contacts", "/editorial-policy", "/corrections", "/privacy"];
const entries = [
  ...staticPages.map((p) => ({ loc: url(p), lastmod: latest, priority: p === "/" ? "1.0" : "0.5", freq: p === "/" ? "hourly" : "weekly" })),
  ...taxonomy.categories.map((c) => ({ loc: url(`/category/${c.slug}`), lastmod: latest, priority: "0.7", freq: "daily" })),
  ...taxonomy.regions.map((r) => ({ loc: url(`/region/${r.slug}`), lastmod: latest, priority: "0.7", freq: "daily" })),
  ...sorted.map((a) => ({ loc: url(`/news/${a.slug}`), lastmod: a.updatedAt ?? a.publishedAt, priority: "0.8", freq: "weekly" })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map((e) => `  <url>
    <loc>${esc(e.loc)}</loc>
    <lastmod>${iso(e.lastmod)}</lastmod>
    <changefreq>${e.freq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`)
  .join("\n")}
</urlset>
`;

// rss.xml
const catTitle = Object.fromEntries(taxonomy.categories.map((c) => [c.slug, c.title]));
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(SITE_NAME)}</title>
    <link>${esc(SITE_URL)}/</link>
    <description>${esc(SITE_DESCRIPTION)}</description>
    <language>ru</language>
    <lastBuildDate>${new Date(latest).toUTCString()}</lastBuildDate>
    <atom:link href="${esc(SITE_URL)}/rss.xml" rel="self" type="application/rss+xml" />
${sorted
  .slice(0, 50)
  .map((a) => `    <item>
      <title>${esc(a.title)}</title>
      <link>${esc(url(`/news/${a.slug}`))}</link>
      <guid isPermaLink="true">${esc(url(`/news/${a.slug}`))}</guid>
      <pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>
      <category>${esc(catTitle[a.categorySlug] ?? "")}</category>
      <dc:creator>${esc(a.author)}</dc:creator>
      <description>${esc(strip(a.subtitle))}</description>
    </item>`)
  .join("\n")}
  </channel>
</rss>
`;

const pub = join(root, "public");
writeFileSync(join(pub, "robots.txt"), robots);
writeFileSync(join(pub, "sitemap.xml"), sitemap);
writeFileSync(join(pub, "rss.xml"), rss);
console.log(`[feeds] ${SITE_URL}: robots.txt, sitemap.xml (${entries.length} URL), rss.xml (${Math.min(sorted.length, 50)} материалов)`);
