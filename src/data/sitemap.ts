export interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
}

const legacy = { lastmod: "2022-12-31T12:00:00+00:00", changefreq: "daily" };

// Pages outside the blog collection, in sitemap order; /fde has never carried lastmod or priority.
export const pages: SitemapEntry[] = [
  { path: "/", ...legacy, priority: "1.00" },
  { path: "/consultation", ...legacy, priority: "0.9" },
  { path: "/fde" },
  { path: "/jasa-machine-learning", ...legacy, priority: "0.8" },
  { path: "/jasa-pengembangan-iot", ...legacy, priority: "0.8" },
  { path: "/publication", lastmod: "2026-07-12T12:00:00+00:00", changefreq: "weekly", priority: "0.9" },
  { path: "/affiliate", lastmod: "2026-07-12T12:00:00+00:00", changefreq: "weekly", priority: "0.8" },
];

export const blogIndex: SitemapEntry = { path: "/blog", lastmod: "2026-12-20T00:00:00+00:00", changefreq: "daily", priority: "0.8" };

// English pages were first published with the English version of the site.
export const englishLastmod = "2026-12-24T00:00:00+00:00";
