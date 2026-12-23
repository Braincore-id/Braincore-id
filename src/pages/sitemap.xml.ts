import type { APIRoute } from "astro";
import { blogIndex, pages, type SitemapEntry } from "../data/sitemap";
import { portfolio } from "../data/portfolio";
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
    ...portfolio.map((project) => ({ path: `/portfolio/${project.slug}`, lastmod: "2022-12-31T12:00:00+00:00", changefreq: "daily", priority: "0.8" })),
    blogIndex,
    ...articles,
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map(url).join("\n")}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
