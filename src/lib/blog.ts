import { getCollection, type CollectionEntry } from "astro:content";
import { allPairs } from "../i18n/routes";

export type Article = CollectionEntry<"blog">;
export type EnglishEntry = CollectionEntry<"blogEn">;

/** What the article list needs from an article in either language. */
export interface ArticleCard {
  href: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  image: { src: string; width: number; height: number };
  published: string;
  current: boolean;
  author: { name: string; url?: string; newTab: boolean };
}

// Newest first; `order` breaks ties between articles published on the same day.
export async function getArticles(): Promise<Article[]> {
  const articles = await getCollection("blog");
  return articles.sort((a, b) => b.data.published.localeCompare(a.data.published) || a.data.order - b.data.order);
}

export const articleHref = (article: Article) => `/blog/${article.id}`;

export function articleCard(article: Article): ArticleCard {
  const { card, published, variant, author, title } = article.data;
  const cardTitle = card.title ?? title;
  return { href: articleHref(article), title: cardTitle, shortTitle: card.shortTitle ?? cardTitle, excerpt: card.excerpt, image: card.image, published, current: variant === "current", author };
}

export interface EnglishArticle {
  entry: EnglishEntry;
  source: Article;
}

/** English articles in the order of their Indonesian sources; dates, author and layout come from the source. */
export async function getEnglishArticles(): Promise<EnglishArticle[]> {
  await allPairs();
  const entries = await getCollection("blogEn");
  return (await getArticles()).map((source) => ({ source, entry: entries.find((entry) => entry.data.source === source.id)! }));
}

export function englishCard({ entry, source }: EnglishArticle): ArticleCard {
  const { variant, author, published, card } = source.data;
  const { title, excerpt, image } = entry.data;
  return { href: `/en/blog/${entry.id}`, title, shortTitle: title, excerpt, image: image ?? card.image, published, current: variant === "current", author };
}
