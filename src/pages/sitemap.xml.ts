import type { APIRoute } from "astro";
import { blogIndex, englishLastmod, pages, revamp, type SitemapEntry } from "../data/sitemap";
import { portfolio } from "../data/portfolio";
import { pairOf } from "../i18n/routes";
import { getArticles } from "../lib/blog";

function url({ path, lastmod, changefreq, priority }: SitemapEntry): string {
  const fields = [
    `      <loc>https://braincore.id${path}</loc>`,
    lastmod && `      <lastmod>${lastmod}</lastmod>`,
    changefreq && `      <changefreq>${changefreq}</changefreq>`,
    priority && `      <priority>${priority}</priority>`,
  ].filter(Boolean);
  return `   <url>\n${fields.join("\n")}\n   </url>`;
}

export const GET: APIRoute = async () => {
  const articles = (await getArticles()).flatMap((article) =>
    article.data.sitemap ? [{ path: `/blog/${article.id}`, ...article.data.sitemap }] : [],
  );
  const entries: SitemapEntry[] = [
    ...pages,
    ...portfolio.map((project) => ({ path: `/portfolio/${project.slug}`, ...revamp, priority: "0.8" })),
    blogIndex,
    ...articles,
  ];
  // English pages follow in the same order, each with the frequency and priority of its Indonesian page.
  const english: SitemapEntry[] = [];
  for (const entry of entries) {
    const en = (await pairOf(entry.path))?.en;
    if (en) english.push({ ...entry, path: en, lastmod: entry.lastmod && entry.lastmod > englishLastmod ? entry.lastmod : englishLastmod });
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...entries, ...english].map(url).join("\n")}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
