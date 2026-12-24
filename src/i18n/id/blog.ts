import type { BlogIndexText } from "../types";

const title = "Blog AI, Machine Learning & Computer Vision | Braincore.id";
const description = "Artikel seputar kecerdasan buatan, machine learning, NLP, dan computer vision dari tim Braincore: konsep dasar, studi kasus, dan penerapannya di industri.";
const url = "https://braincore.id/blog";
const image = "https://braincore.id/static/images/banner.webp";

export const blog: BlogIndexText = {
  seo: {
    title,
    metaTitle: title,
    description,
    canonical: url,
    robots: "index, follow",
    keywords: "Proyek Data science, Machine Learning, Computer Vision, Natural Language Processing, Konsultasi Proyek AI",
    og: {
      type: "website",
      url,
      title,
      description,
      image,
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Jasa konsultasi dan pengerjaan proyek AI Braincore",
    },
    twitter: { card: "summary_large_image", url, title, description, image },
  },
  title: "Blog Braincore",
  text: "Tulisan dari Blog Braincore",
};
