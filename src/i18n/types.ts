import type { SeoProps } from "../components/Seo.astro";
import type { Step } from "../components/service/Workflow.astro";
import type { Plan } from "../components/service/Pricing.astro";
import type { Img } from "../data/home";
import type { Lang } from "./routes";

export type { Lang };

export interface NavLink {
  label: string;
  href: string;
}

export interface Faq {
  q: string;
  a: string;
}

/** Text of the shared footer; links are built from it in src/data/footer.ts. */
export interface FooterText {
  shortcuts: string;
  links: { home: string; about: string; services: string; team: string; publication: string; blog: string };
  ourServices: string;
  services: { dataScience: string; machineLearning: string; ai: string; iot: string; robotics: string };
  socialTitle: string;
  socialText: string;
  articleSocialText: string;
  researchAreasTitle: string;
  researchAreas: string[];
}

export interface ServiceGroup {
  label: string;
  page?: NavLink;
  items: { name: string; text: string }[];
}

export interface Offer {
  title: string;
  text: string;
  href: string;
}

export interface Achievement {
  title: string;
  category: string;
  image: Img;
  source?: string;
}

export interface Member {
  name: string;
  role: string;
  interests: string;
  photo: Img;
  /** Zoom for photos whose file is already cut into a circle. */
  crop?: number;
  links: NavLink[];
}

export interface HomeText {
  seo: SeoProps;
  hero: { title: string; lead: string; cta: NavLink; secondary: NavLink };
  proof: { title: string; papers: { label: string; note: string }; clients: { label: string; note: string } };
  about: { kicker: string; background: string; paragraphs: [string, string]; vision: string; missions: string[] };
  services: { title: string; text: string; offers: Offer[]; doors: (Offer & { label: string })[]; all: (count: number) => string; groups: ServiceGroup[] };
  needs: { title: string; text: string; items: { who: string; need: string; service: string; link: NavLink }[] };
  guide: { title: string; text: string; criteria: { title: string; text: string }[]; article: NavLink };
  algoNetwork: { title: string; units: Record<"orvix" | "omniflow" | "revolta" | "bizzagi" | "megalogic" | "ironline", string> };
  /** `rename` maps a work title or image alt in src/data/home.ts to this language. */
  portfolio: { title: string; rename: Record<string, string> };
  papers: { title: string; all: string };
  technology: { title: string; text: string };
  consultation: { title: string; text: string; cta: string };
  achievements: { title: string; text: string; items: Achievement[] };
  team: { title: string; text: string; interests: string; members: Member[] };
  media: { title: string; text: string };
  faq: { title: string; text: string; items: Faq[] };
  blog: { title: string; text: string; all: string };
  contact: {
    title: string;
    text: string;
    location: string;
    email: string;
    call: string;
    whatsapp: string;
    mapTitle: string;
    form: { name: string; email: string; subject: string; message: string; submit: string; trap: string; privacy: string; privacyLink: string };
  };
}

export interface ServiceText {
  seo: SeoProps;
  faq: Faq[];
  hero: { title: string; lead: string; subtitle: string; cta: NavLink };
  intro: { title: string; text: string; statement: string; body: string };
  steps: Step[];
  pricing: { text: string; plans: Plan[]; note: { title: string; text: string } };
  /** Pages to read before contacting the team. */
  prepare?: { title: string; links: Offer[] };
}

export interface FdeText {
  seo: SeoProps;
  service: { name: string; serviceType: string[]; description: string; country: string };
  breadcrumb: NavLink[];
  whatsapp: string;
  hero: { title: string; lead: string; text: string; cta: string };
  offers: { title: string; intro: string; items: { title: string; text: string; items: string[] }[]; compare: { text: string; link: NavLink } };
  workflow: { title: string; text: string; steps: Step[] };
  projects: { title: string; items: { href: string; title: string; image: string; alt: string; text: string }[] };
  faq: { title: string; items: Faq[] };
  cta: { title: string; text: string };
  related: { title: string; units: Record<"orvix" | "omniflow" | "revolta", string> };
}

export interface PublicationText {
  seo: SeoProps;
  page: { name: string; description: string };
  hero: { kicker: string; title: string; lead: string; list: string; collaborate: string; whatsapp: string };
  signals: { kicker: string; title: string };
  story: { title: string; paragraphs: string[]; packagedTitle: string; packaged: string[] };
  areas: { title: string; text: string; items: { tag: string; title: string; text: string }[] };
  process: { title: string; text: string; steps: Step[] };
  list: { title: string; text: string; yearLabel: (year: number) => string; types: Record<string, string>; months: Record<string, string> };
  cta: { title: string; text: string; start: string; portfolio: string };
}

export interface BlogIndexText {
  seo: SeoProps;
  title: string;
  text: string;
}

export interface PrivacyText {
  seo: SeoProps;
  title: string;
  updated: string;
  intro: string;
  sections: { title: string; optOut?: string; paragraphs?: string[]; items?: { term: string; text: string }[] }[];
  contact: { title: string; text: string };
}

/** Pages with one message and a way onward: form received, address not found. */
export interface NoticeText {
  title: string;
  text: string;
  primary: NavLink;
  secondary: NavLink;
}

export interface PortfolioText {
  keywords: string;
  /** Keyed by slug in src/data/portfolio.ts; a missing slug fails the build. */
  projects: Record<string, { title: string; description: string; ogImageAlt: string; name: string; summary: string; client: string; date: string }>;
}

/** Interface text shared by every page. Both languages must fill every field. */
export interface Ui {
  /** BCP 47 code for JSON-LD inLanguage. */
  inLanguage: string;
  breadcrumbHome: string;
  organizationDescription: string;
  skipLink: string;
  nav: { label: string; menu: string; more: string; primary: NavLink[]; moreLinks: NavLink[]; consultation: NavLink };
  languages: { label: string; names: Record<Lang, string> };
  breadcrumb: string;
  footer: {
    phone: string;
    email: string;
    rights: string;
    privacy: string;
    algoNetwork: string;
    socialLabel: (network: string) => string;
  };
  date: (iso: string) => string;
  blog: {
    posted: string;
    by: string;
    readMore: string;
    readMoreAbout: (title: string) => string;
    toc: string;
  };
  portfolio: {
    home: string;
    details: string;
    info: string;
    category: string;
    client: string;
    date: string;
    url: string;
    next: string;
    image: (name: string, n: number) => string;
  };
  service: {
    faqTitle: string;
    workflowTitle: string;
    workflowText: string;
    step: (n: number) => string;
    pricingTitle: string;
    currency: string;
    excluded: string;
  };
  photoViewer: { label: string; close: string };
}


export interface SiteText {
  ui: Ui;
  footer: FooterText;
  home: HomeText;
  consultation: ServiceText;
  machineLearning: ServiceText;
  iot: ServiceText;
  fde: FdeText;
  publication: PublicationText;
  blog: BlogIndexText;
  portfolio: PortfolioText;
  privacy: PrivacyText;
  thanks: NoticeText;
  sendFailed: NoticeText;
}
