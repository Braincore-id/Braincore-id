export interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
}

// Date of the redesign that rewrote these pages; change it together with their content.
export const revamp = { lastmod: "2026-12-24T00:00:00+00:00", changefreq: "monthly" };

// Consultant guide, service comparison and buyer questions.
const consultant = { lastmod: "2026-12-28T00:00:00+00:00", changefreq: "monthly" };

// Pages outside the blog collection, in sitemap order.
export const pages: SitemapEntry[] = [
  { path: "/", ...consultant, priority: "1.00" },
  { path: "/consultation", ...consultant, priority: "0.9" },
  { path: "/fde", ...consultant, priority: "0.8" },
  { path: "/jasa-machine-learning", ...consultant, priority: "0.8" },
  { path: "/jasa-pengembangan-iot", ...consultant, priority: "0.8" },
  { path: "/publication", lastmod: "2026-07-12T12:00:00+00:00", changefreq: "weekly", priority: "0.9" },
  { path: "/affiliate", lastmod: "2026-07-12T12:00:00+00:00", changefreq: "weekly", priority: "0.8" },
  { path: "/ketentuan-layanan", lastmod: consultant.lastmod, changefreq: "yearly", priority: "0.3" },
  { path: "/kebijakan-privasi", lastmod: consultant.lastmod, changefreq: "yearly", priority: "0.3" },
];

export const blogIndex: SitemapEntry = { path: "/blog", lastmod: "2026-12-24T00:00:00+00:00", changefreq: "daily", priority: "0.8" };

// English pages were first published with the English version of the site; later edits use the date of the Indonesian page.
export const englishLastmod = "2026-12-24T00:00:00+00:00";
