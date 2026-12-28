import { getCollection } from "astro:content";
import { portfolio } from "../data/portfolio";

export type Lang = "id" | "en";

export const SITE = "https://braincore.id";

/** One page in both languages. `en: null` marks a page that exists only in Indonesian. */
export interface Pair {
  id: string;
  en: string | null;
}

// The single table behind hreflang, the language switch, the sitemap and localized internal links.
const pages: Pair[] = [
  { id: "/", en: "/en" },
  { id: "/consultation", en: "/en/consultation" },
  { id: "/jasa-machine-learning", en: "/en/machine-learning-services" },
  { id: "/jasa-pengembangan-iot", en: "/en/iot-development" },
  { id: "/fde", en: "/en/fde" },
  { id: "/publication", en: "/en/publication" },
  { id: "/blog", en: "/en/blog" },
  { id: "/ketentuan-layanan", en: "/en/terms" },
  { id: "/kebijakan-privasi", en: "/en/privacy" },
  { id: "/terima-kasih", en: "/en/thank-you" },
  { id: "/pesan-gagal", en: "/en/message-failed" },
  { id: "/affiliate", en: null },
];

const staticPairs: Pair[] = [...pages, ...portfolio.map(({ slug }) => ({ id: `/portfolio/${slug}`, en: `/en/portfolio/${slug}` }))];

/** Every Indonesian article must have exactly one English article whose `source` names it. */
export async function articlePairs(): Promise<Pair[]> {
  const [articles, translations] = await Promise.all([getCollection("blog"), getCollection("blogEn")]);
  const ids = new Set(articles.map((article) => article.id));
  const bySource = new Map<string, string[]>();
  for (const entry of translations) {
    if (!ids.has(entry.data.source)) throw new Error(`blog-en/${entry.id}: source "${entry.data.source}" is not an article in src/content/blog`);
    bySource.set(entry.data.source, [...(bySource.get(entry.data.source) ?? []), entry.id]);
  }
  const problems = articles.flatMap((article) => {
    const found = bySource.get(article.id) ?? [];
    return found.length === 1 ? [] : [`blog/${article.id}: ${found.length} English articles (${found.join(", ") || "none"})`];
  });
  if (problems.length) throw new Error(`Every article needs exactly one English pair:\n${problems.join("\n")}`);
  return articles.map((article) => ({ id: `/blog/${article.id}`, en: `/en/blog/${bySource.get(article.id)![0]}` }));
}

let all: Promise<Pair[]> | undefined;
export const allPairs = () => (all ??= articlePairs().then((articles) => [...staticPairs, ...articles]));

/** The pair a path belongs to, looked up by either language. */
export async function pairOf(path: string): Promise<Pair | undefined> {
  return (await allPairs()).find((pair) => pair.id === path || pair.en === path);
}

/** Maps an Indonesian page or anchor link (`/`, `/#team`, `/consultation`) to its address in `lang`. */
export function localize(href: string, lang: Lang): string {
  if (lang === "id" || !href.startsWith("/")) return href;
  const [path, hash] = href.split("#");
  const pair = staticPairs.find((p) => p.id === path);
  if (!pair?.en) throw new Error(`No English page for ${href}`);
  return hash === undefined ? pair.en : `${pair.en}#${hash}`;
}

export const absolute = (path: string) => `${SITE}${path === "/" ? "/" : path}`;
