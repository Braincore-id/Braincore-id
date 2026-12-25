import type { BlogIndexText } from "../types";

const title = "AI, Machine Learning & Computer Vision Blog | Braincore";
const description = "Articles on artificial intelligence, machine learning, NLP, and computer vision from the Braincore team: core concepts, case studies, and industry use.";
const url = "https://braincore.id/en/blog";
const image = "https://braincore.id/static/images/banner.webp";

export const blog: BlogIndexText = {
  seo: {
    title,
    metaTitle: title,
    description,
    canonical: url,
    robots: "index, follow",
    keywords: "AI blog, machine learning articles, computer vision, natural language processing, data science tutorials, AI consulting",
    og: {
      type: "website",
      locale: "en_US",
      url,
      title,
      description,
      image,
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Braincore AI consulting and project services",
    },
    twitter: { card: "summary_large_image", url, title, description, image },
  },
  title: "Braincore Blog",
  text: "Writing from the Braincore blog",
};
