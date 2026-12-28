import type { FdeText } from "../types";

export const fde: FdeText = {
  seo: {
    title: "Forward Deployed Engineer (FDE) Indonesia | Braincore",
    description: "Braincore's Forward Deployed Engineers work with your team to build software, integrate AI, and support the release. Talk to us about your FDE project.",
    robots: "index, follow, max-image-preview:large",
    canonical: "https://braincore.id/en/fde",
    og: {
      type: "website",
      locale: "en_US",
      site_name: "Braincore.id",
      url: "https://braincore.id/en/fde",
      title: "Forward Deployed Engineer (FDE) Indonesia | Braincore",
      description: "Braincore's Forward Deployed Engineers work with your team to build software, integrate AI, and support the release. Talk to us about your FDE project.",
      image: "https://braincore.id/static/images/banner_fde_en.webp",
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Forward Deployed Engineers for your team",
    },
    twitter: {
      card: "summary_large_image",
      image: "https://braincore.id/static/images/banner_fde_en.webp",
    },
  },
  service: {
    name: "Forward Deployed Engineer (FDE) Braincore",
    serviceType: ["Forward Deployed Engineer", "AI Implementation", "Software Engineering"],
    description: "Braincore's Forward Deployed Engineers work with the client's team to build software, integrate AI into their workflows, and support the release.",
    country: "Indonesia",
  },
  breadcrumb: [{ label: "Home", href: "/" }, { label: "Services", href: "/#services" }],
  whatsapp: "https://api.whatsapp.com/send?phone=6281299851170&text=Hello%20Braincore%2C%20I%20would%20like%20to%20discuss%20a%20Forward%20Deployed%20Engineering%20%28FDE%29%20project.",
  hero: {
    title: "Forward Deployed Engineering",
    lead: "Build software and AI your team can actually use.",
    text: "Braincore engineers work directly with your team to understand your workflow, build the solution, and release it into the systems you already use.",
    cta: "Discuss your project",
  },
  offers: {
    title: "What can we build?",
    intro: "Bring a workflow you want to improve, a prototype that needs to ship, or systems that need to talk to each other.",
    compare: { text: "Not sure whether you need engineers on your team or just a consultation?", link: { label: "Compare our AI consulting services", href: "/#kebutuhan" } },
    items: [
      {
        title: "AI implementation",
        text: "Integrate models, AI assistants, or document processing into the apps and data your team already uses.",
        items: ["Assistants that find answers in internal documents.", "Automated extraction and checking of data from documents.", "Testing model output before it goes into production workflows."],
      },
      {
        title: "Software engineering",
        text: "Build apps for operational needs, or develop the systems you already run together with your team.",
        items: ["Web apps, dashboards, and internal tools.", "Backends, APIs, and data integration between systems.", "Automating manual processes and building product features."],
      },
    ],
  },
  workflow: {
    title: "How we work with your team",
    text: "The Braincore team helps build the solution, tests it with users, and supports the release.",
    steps: [
      { title: "Pick priorities", text: "Map the workflow, the systems involved, and the results you want." },
      { title: "Build a first version", text: "Work on the most useful part first and connect it to the relevant data or apps." },
      { title: "Test and release", text: "Test with users, fix the problems that come up, then release to the agreed environment." },
      { title: "Handover", text: "Document how to run and maintain the system for the team that will manage it." },
    ],
  },
  projects: {
    title: "Braincore project examples",
    items: [
      { href: "/portfolio/water-meter-dashboard", title: "Water Meter Dashboard", image: "portfolio_water_meter.webp", alt: "Water meter readings shown in the Water Meter Dashboard", text: "A dashboard for monitoring water use through meter readings." },
      { href: "/portfolio/travens-ai", title: "Travens AI", image: "portfolio_travens_ai.webp", alt: "The Travens AI app and its feature options", text: "An app with a range of AI features for the tourism industry." },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      { q: "What is Forward Deployed Engineering?", a: "Forward Deployed Engineering (FDE) is a way of working where engineers build the solution together with the user's team, from understanding the problem to integrating and releasing the system. Braincore applies it to AI and software engineering projects." },
      { q: "Can Braincore continue an existing system?", a: "Yes. In the first discussion, we review your existing app, API, or prototype to decide which parts can be reused and which integrations are needed." },
      { q: "How are the project scope and cost decided?", a: "We discuss your goals, the current state of your systems, and the results you want. That discussion is the basis for the project scope and cost estimate." },
    ],
  },
  cta: {
    title: "What do you want to build?",
    text: "Tell us about the systems you use and the workflow you want to improve. We will work out the first step we can take.",
  },
  related: {
    title: "Related services from Algo Network",
    units: {
      orvix: "API access to AI models for the app you are building.",
      omniflow: "Modular ERP for operational processes such as HR, sales, and inventory.",
      revolta: "Help managing servers, cloud, and backups after your app is released.",
    },
  },
};
