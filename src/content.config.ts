import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "use YYYY-MM-DD");
const image = z.object({ src: z.string(), width: z.number().int(), height: z.number().int(), alt: z.string() });

const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string().min(1),
    headline: z.string().optional(),
    seoTitle: z.string().min(1),
    metaTitle: z.string().optional(),
    ogTitle: z.string().optional(),
    twitterTitle: z.string().optional(),
    description: z.string().min(1),
    keywords: z.string().min(1),
    published: date,
    cover: image,
    ogImage: z.object({
      src: z.string().startsWith("/"),
      alt: z.string(),
      width: z.number().int().default(1200),
      height: z.number().int().default(630),
    }),
    author: z
      .object({ name: z.string(), url: z.string().optional(), newTab: z.boolean().default(false) })
      .default({ name: "Braincore.id", url: "/", newTab: false }),
    variant: z.enum(["legacy", "current"]).default("legacy"),
    articleContent: z.boolean().default(false),
    titleInBody: z.boolean().default(false),
    organization: z.boolean().default(true),
    card: z.object({
      image,
      lazy: z.boolean().default(false),
      title: z.string().optional(),
      shortTitle: z.string().optional(),
      excerpt: z.string().min(1),
    }),
    order: z.number().int().default(0),
    sitemap: z.union([
      z.literal(false),
      z.object({ lastmod: z.string(), changefreq: z.string(), priority: z.string() }),
    ]),
  }),
});

// English articles: text only. Date, author, layout and images come from the Indonesian article named in `source`.
const blogEn = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog-en" }),
  schema: z.object({
    source: z.string().min(1),
    title: z.string().min(1),
    seoTitle: z.string().min(1).max(60),
    description: z.string().min(120).max(160),
    keywords: z.string().min(1),
    excerpt: z.string().min(1),
    coverAlt: z.string().min(1),
    ogImageAlt: z.string().min(1),
    // Set only when the Indonesian cover carries Indonesian text and a text-free cover exists.
    image: z.object({ src: z.string().startsWith("/"), width: z.number().int(), height: z.number().int() }).optional(),
  }),
});

export const collections = { blog, blogEn };
