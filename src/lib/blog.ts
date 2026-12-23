import { getCollection, type CollectionEntry } from "astro:content";

export type Article = CollectionEntry<"blog">;

const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

// Newest first; `order` breaks ties between articles published on the same day.
export async function getArticles(): Promise<Article[]> {
  const articles = await getCollection("blog");
  return articles.sort((a, b) => b.data.published.localeCompare(a.data.published) || a.data.order - b.data.order);
}

export const articleHref = (article: Article) => `/blog/${article.id}`;
