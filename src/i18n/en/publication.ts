import type { PublicationText } from "../types";

const description = "Read the publications and applied research of the Braincore team in computer vision, NLP, information retrieval, and machine learning.";

export const publication: PublicationText = {
  seo: {
    title: "AI Research & Publications | Braincore",
    metaTitle: "AI Research & Publications | Braincore",
    description,
    robots: "index, follow",
    keywords: "AI publications, AI research Indonesia, machine learning papers, computer vision papers, Braincore RnD, Braincore publications",
    canonical: "https://braincore.id/en/publication",
    og: {
      type: "website",
      locale: "en_US",
      url: "https://braincore.id/en/publication",
      title: "AI Research & Publications | Braincore",
      description,
      image: "https://braincore.id/static/images/banner_publication_en.webp",
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Braincore publications and research",
    },
    twitter: {
      card: "summary_large_image",
      url: "https://braincore.id/en/publication",
      title: "AI Research & Publications | Braincore",
      description,
      image: "https://braincore.id/static/images/banner_publication_en.webp",
    },
  },
  page: {
    name: "Braincore Publications & Research",
    description: "The Braincore Research and Development division actively works on applied research and publications in computer vision, NLP, information retrieval, and machine learning.",
  },
  hero: {
    kicker: "Braincore Research & Development",
    title: "Research that becomes papers, not just prototypes.",
    lead: "The Braincore RnD division turns AI experiments into scientific publications that academics, industry, and the wider community can access.",
    list: "See the publications",
    collaborate: "Research collaboration",
    whatsapp: "https://api.whatsapp.com/send?phone=6281299851170&text=Hello, I would like to discuss research collaboration and publications with Braincore.",
  },
  signals: { kicker: "Research signals", title: "Research areas we have published in" },
  story: {
    title: "Why we take publishing seriously",
    paragraphs: [
      "One of Braincore's missions is to educate the public about using artificial intelligence. Scientific publications are a concrete way to carry out that mission: we turn research results into papers that academics, students, and practitioners can access.",
      "For us, writing a paper is more than final documentation. The process forces the team to tidy up assumptions, compare against baselines honestly, and report findings more accountably. These are skills we use directly when bridging the needs of partners, engineers, and stakeholders.",
    ],
    packagedTitle: "What we usually put into a publication",
    packaged: [
      "A clear problem statement and objective metric.",
      "A strategy for data curation, labeling, and quality control.",
      "Baseline comparisons, main experiments, and ablations.",
      "Deployment implications, limitations, and further opportunities.",
    ],
  },
  areas: {
    title: "Topics we often research",
    text: "Our publication areas grew out of the real needs that come up most often in AI and analytics projects.",
    items: [
      { tag: "Visual intelligence", title: "Computer Vision", text: "Object detection, medical image classification, facial expression analysis, segmentation, and dominant color extraction for a range of industry and research applications." },
      { tag: "Language systems", title: "NLP & Information Retrieval", text: "Speech recognition, semantic search, hybrid retrieval (dense + sparse), and multi-criteria re-ranking for metadata-rich document collections." },
      { tag: "Decision support", title: "Machine Learning & Optimization", text: "Feature selection with metaheuristics, medical data classification, neural network based imputation, and model optimization for high accuracy." },
      { tag: "Applied research", title: "Cross-Domain Research", text: "Our publications also cover applied research outside AI, such as public policy and government administration, which shows how flexible the Braincore RnD methodology is." },
    ],
  },
  process: {
    title: "From idea to publishable paper",
    text: "We keep our research from running wild. Every paper starts from a disciplined workflow we can stand behind.",
    steps: [
      { title: "Problem Framing", text: "Define the research question, hypothesis, scope, and measure of success." },
      { title: "Data Curation", text: "Prepare the data, annotations, evaluation splits, and reasonably strict quality control." },
      { title: "Experimentation", text: "Run baselines, the main model, ablations, and error analysis to strengthen the argument." },
      { title: "Writing & Review", text: "Summarize the methods, results, limitations, and implications into a coherent, readable manuscript." },
      { title: "Dissemination", text: "Publish, present, and translate the findings into formats that are useful for partners." },
    ],
  },
  list: {
    title: "Publication List",
    text: "Scientific publications from the Braincore Research & Development team (2024–2026).",
    yearLabel: (year) => `Publications ${year}`,
    types: { "Jurnal Nasional": "National journal" },
    months: { Januari: "January", Februari: "February", Maret: "March", April: "April", Mei: "May", Juni: "June", Juli: "July", Agustus: "August", September: "September", Oktober: "October", November: "November", Desember: "December" },
  },
  cta: {
    title: "Do research with Braincore",
    text: "If you are preparing applied research, an AI pilot project, or a publication collaboration, our team can help, from framing the problem to drafting insights ready for presentation.",
    start: "Start a discussion",
    portfolio: "See the portfolio",
  },
};
