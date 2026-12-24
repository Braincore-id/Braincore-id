import type { Ui } from "../types";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const ui: Ui = {
  inLanguage: "en",
  breadcrumbHome: "Home",
  organizationDescription: "AI consultant in Indonesia offering machine learning, computer vision, NLP, and IoT services for businesses and research teams.",
  skipLink: "Skip to main content",
  nav: {
    label: "Main navigation",
    menu: "Menu",
    more: "More",
    primary: [
      { label: "Services", href: "/en#services" },
      { label: "Portfolio", href: "/en#portfolio" },
      { label: "Publications", href: "/en/publication" },
      { label: "Blog", href: "/en/blog" },
    ],
    moreLinks: [
      { label: "Home", href: "/en" },
      { label: "About", href: "/en#about" },
      { label: "Team", href: "/en#team" },
      { label: "Achievements", href: "/en#achievements" },
      { label: "Contact", href: "/en#contact" },
    ],
    consultation: { label: "Consultation", href: "/en/consultation" },
  },
  languages: { label: "Choose language", names: { id: "Bahasa Indonesia", en: "English" } },
  breadcrumb: "Breadcrumb",
  footer: {
    emailLabel: "Email",
    emailPlaceholder: "Enter your email address",
    subscribe: "Subscribe",
    phone: "Phone:",
    email: "Email:",
    rights: "All Rights Reserved",
    algoNetwork: "Part of Algo Network",
    socialLabel: (network) => `Braincore on ${network}`,
  },
  date: (iso) => {
    const [year, month, day] = iso.split("-").map(Number);
    return `${MONTHS[month - 1]} ${day}, ${year}`;
  },
  blog: {
    posted: "Posted",
    by: "by",
    readMore: "Read more",
    readMoreAbout: (title) => `Read more about ${title}`,
    toc: "Contents",
  },
  portfolio: {
    home: "Home",
    details: "Portfolio Details",
    info: "Project information",
    category: "Category",
    client: "Client",
    date: "Project date",
    url: "Project URL",
    next: "Next project",
    image: (name, n) => `${name}, image ${n}`,
  },
  service: {
    faqTitle: "Frequently asked questions",
    workflowTitle: "Our Workflow",
    workflowText: "Here is how we build a solution for you",
    step: (n) => `Step ${n}: `,
    pricingTitle: "Pricing",
    currency: "IDR",
    excluded: "Not included: ",
  },
  photoViewer: { label: "Achievement photo", close: "Close" },
};
