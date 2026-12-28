import { photo } from "../../data/home";
import type { HomeText } from "../types";

const title = "AI Consultant & AI Consulting in Indonesia | Braincore";
const description = "AI consulting and machine learning services in Indonesia. The Braincore team helps students, professionals, and businesses plan and run AI projects.";
const url = "https://braincore.id/en";
const image = "https://braincore.id/static/images/banner_en.webp";

export const home: HomeText = {
  seo: {
    title,
    metaTitle: title,
    description,
    robots: "index, follow",
    keywords: "AI consultant Indonesia, AI consulting Indonesia, machine learning services, computer vision, natural language processing, AI project consulting",
    canonical: url,
    og: {
      type: "website",
      locale: "en_US",
      url,
      title,
      description,
      image,
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Braincore: AI consulting and machine learning projects",
    },
    twitter: {
      card: "summary_large_image",
      url,
      title,
      description,
      image,
    },
  },
  hero: {
    title: "AI Consulting and Project Development",
    lead: "We help businesses and institutions design, build, and run AI, machine learning, and IoT systems that their teams actually use.",
    cta: { label: "Discuss your project", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Hello, is this the Braincore.id admin? I would like to discuss an AI project for my company/institution." },
    secondary: { label: "See our work", href: "#portfolio" },
  },
  proof: {
    title: "Braincore's track record",
    papers: { label: "scientific publications", note: "National journals and IEEE conferences" },
    clients: { label: "clients and partners", note: "Universities, government agencies, and companies" },
  },
  about: {
    kicker: "About Braincore.id",
    background: "Background",
    paragraphs: [
      "We started Braincore.id because we saw how little artificial intelligence was being put to use in Indonesia, even though almost everyone carries a device like a smartphone.",
      "Braincore.id offers consulting and project development services for AI-based work in many fields, especially education.",
    ],
    vision: "Our vision is to prepare people for the era of the digital industrial revolution and to introduce artificial intelligence to the wider public. Our mission is to:",
    missions: [
      "Build AI products responsibly, products that can compete in the technology world.",
      "Teach people how artificial intelligence is used in everyday life.",
    ],
  },
  services: {
    title: "Services",
    text: "Start with one of these three services. The full list is below.",
    offers: [
      { title: "AI consulting", text: "Work through the problem, the data, and the plan before you spend on development. Start free by chat.", href: "/consultation" },
      { title: "AI system development", text: "Machine learning, computer vision, and NLP models, from preparing the data to running on a server.", href: "/jasa-machine-learning" },
      { title: "IoT development", text: "Device assembly, programming, and maintenance, connected to your apps.", href: "/jasa-pengembangan-iot" },
    ],
    doors: [
      { title: "Need an engineer inside your team?", text: "Our Forward Deployed Engineers work alongside your team until the software and AI are ready to use.", href: "/fde", label: "Forward Deployed Engineering" },
      { title: "Student or individual?", text: "A video session is IDR 150,000 for up to 2 hours. You keep the code, short notes, and the recording.", href: "/consultation#pricing", label: "See the session plan" },
    ],
    all: (count) => `See all ${count} services`,
    groups: [
      {
        label: "Data and statistics",
        page: { href: "/jasa-machine-learning", label: "Machine Learning Services" },
        items: [
          { name: "Classification", text: "Classifying data with several machine learning techniques" },
          { name: "Forecasting", text: "Time series analysis with the ARIMA method" },
          { name: "Clustering", text: "Clustering numerical and categorical data with several clustering methods" },
          { name: "Data Mining", text: "Collecting data for machine learning models" },
          { name: "Statistics", text: "Processing data for many kinds of analysis with a statistical approach" },
        ],
      },
      {
        label: "Computer vision",
        items: [
          { name: "Face Recognition", text: "Face detection systems for many purposes" },
          { name: "Objects Counting", text: "Algorithms that count objects" },
          { name: "Optical Character Recognition", text: "Extracting text from documents such as KTP (Indonesian ID cards), CVs, and more" },
          { name: "Object Detection", text: "Detecting objects with deep learning architectures" },
          { name: "Image Classification", text: "Classifying images using the data provided" },
        ],
      },
      {
        label: "Language",
        items: [
          { name: "Text Mining", text: "Collecting text corpora for NLP research" },
          { name: "Natural Language Processing", text: "Machine learning systems built on a linguistic approach" },
        ],
      },
      {
        label: "IoT and devices",
        page: { href: "/jasa-pengembangan-iot", label: "IoT Development Services" },
        items: [
          { name: "Embedded System", text: "Building embedded systems with Arduino and Raspberry Pi" },
          { name: "Internet of Things", text: "Developing IoT devices and software" },
          { name: "Robotics", text: "Designing and building robotic systems for many purposes" },
        ],
      },
      {
        label: "Software and training",
        items: [
          { name: "Software Engineering", text: "Designing and building software systems" },
          { name: "Bootcamp", text: "An intensive 4-week coding course" },
          { name: "Blockchain", text: "Smart contract implementations for a range of case studies" },
        ],
      },
    ],
  },
  needs: {
    title: "AI consulting for different needs",
    text: "Find the situation closest to your team's, then start with the service we suggest.",
    items: [
      { who: "Startups and product teams", need: "An AI prototype runs on a laptop but is not connected to your app or user data yet.", service: "Our engineers work with your team until the feature ships.", link: { label: "Forward Deployed Engineer", href: "/fde" } },
      { who: "Companies and public agencies", need: "People still read, count, or check photos and documents by hand, over and over.", service: "A computer vision, machine learning, or NLP project with the scope agreed up front.", link: { label: "Machine learning services", href: "/jasa-machine-learning" } },
      { who: "Operations and field teams", need: "Data has to come from equipment, sensors, or sites that no system is connected to.", service: "Device assembly, programming, and maintenance.", link: { label: "IoT development services", href: "/jasa-pengembangan-iot" } },
      { who: "Universities and research teams", need: "A method needs testing, and the results have to stand up to examiners or reviewers.", service: "Joint research, with a list of publications you can check.", link: { label: "Braincore publications", href: "/publication" } },
      { who: "Small businesses and individuals", need: "You want to find out whether AI suits your problem at all.", service: "Start with a consultation by chat, free of charge.", link: { label: "Consultation options", href: "/consultation" } },
    ],
  },
  guide: {
    title: "How to choose an AI consultant for your business",
    text: "Take these five questions to every consultant you talk to, including us.",
    criteria: [
      { title: "Where is the data stored, and where does the model run?", text: "Your own server gives you control over the data, but you maintain the hardware. The cloud is quicker to set up, but data leaves the company network. Decide which data may leave before you discuss models." },
      { title: "How is accuracy measured?", text: "Ask for tests on examples from your own work that were not used to train the model. Agree on which mistakes hurt most, because a single accuracy figure can hide the expensive ones." },
      { title: "What happens after the demo?", text: "A good demo is not always ready for daily use. Ask how it will be installed in your system, what people see when the model is unsure, and who fixes it when the data changes." },
      { title: "Who owns the code, the model, and the training data?", text: "Write down in the agreement what gets handed over: source code, model files, labeled data, and instructions for running it." },
      { title: "What evidence of past work can you check?", text: "Ask for an example with a problem similar to yours. For us, you can start with the portfolio and publications on this page." },
    ],
    article: { label: "Read the full guide", href: "/en/blog/how-to-choose-an-ai-consultant" },
  },
  algoNetwork: {
    title: "Explore the Algo Network units",
    units: {
      orvix: "Connect your apps to many AI models through one API.",
      omniflow: "Manage HR, sales, inventory, and accounting in a modular ERP.",
      revolta: "Hand your network, servers, and backups to an IT team.",
      bizzagi: "Run ads, SEO, content production, and marketplace marketing.",
      megalogic: "Build websites and web or mobile apps around your business needs.",
      ironline: "Test application security, monitor threats, and prepare for ISO 27001 compliance.",
    },
  },
  portfolio: { title: "Portfolio", rename: { "Monitoring Endapan Tambak Udang": "Shrimp Pond Sediment Monitoring" } },
  papers: { title: "Latest publications", all: "All publications" },
  technology: {
    title: "Technology",
    text: "Braincore.id focuses on current technology when it designs and builds intelligent systems. These are the technologies we use.",
  },
  consultation: {
    title: "Haven't found what you need?",
    text: "Talk to us about the project you want to build.",
    cta: "See consultation options",
  },
  achievements: {
    title: "Achievements",
    text: "Some of the results Braincore has earned in technology competitions",
    items: [
      { title: "AI Creation - Braincore", category: "Competition", image: photo("ai_creation.webp", 1600, 901, "AI Creation Batch 1 - Tahseen.id"), source: "https://www.instagram.com/p/CYboEJthwSC" },
      { title: "Compfest 14 AIC", category: "Competition", image: photo("compfest.webp", 957, 681, "Fasilkom UI Compfest AI Innovation Challenge"), source: "https://web.archive.org/web/20240618101834/https://ittelkom-pwt.ac.id/ikuti-ui-comfest-14-tim-braincore-berhasil-raih-predikat-honorable-mention" },
      { title: "AI Creation - Braincore", category: "Competition", image: photo("ai_creation_1.webp", 2048, 1536, "AI Creation Batch 1 - Braincore.id"), source: "https://www.instagram.com/p/CYboEJthwSC" },
      { title: "Stuntrack - ITTS", category: "Competition Mentorship", image: photo("stuntrack.webp", 1600, 1198, "Stuntrack IT Telkom Surabaya"), source: "https://web.archive.org/web/20231130100245/https://ittelkom-sby.ac.id/enam-mahasiswa-ittelkom-surabaya-raih-pendanaan-proyek-dan-kolaborasi-strategis-dengan-plan-indonesia" },
      { title: "SCOPPI - BAPPEDA Sukabumi", category: "AI Software", image: photo("scoppi-bappenas.webp", 1600, 1200, "SCOPPI at BAPPENAS"), source: "https://jurnalsukabumi.com/2023/07/05/sosialisasi-program-scoppi-bappeda-kota-sukabumi-tampung-usulan-masyarakat/" },
      { title: "Dinkes DKI Jakarta", category: "AI Software", image: photo("dinkes.webp", 1600, 1200, "Dinkes DKI Jakarta") },
      { title: "BAPPEDA Sukabumi", category: "AI Software", image: photo("bappeda.webp", 900, 1063, "BAPEDDA Sukabumi - SCOPPI"), source: "https://jurnalsukabumi.com/2023/07/05/sosialisasi-program-scoppi-bappeda-kota-sukabumi-tampung-usulan-masyarakat/" },
      { title: "Big Data Challenge", category: "Competition", image: photo("bdc.webp", 768, 1024, "Big Data Challenge"), source: "https://timesindonesia.co.id/indonesia-positif/465966/ub-malang-berhasil-menang-dua-kategori-di-satria-data-2023" },
      { title: "Jatim Developer Day", category: "Annual Event", image: photo("jdd.webp", 1280, 960, "Jatim Developer Day") },
      { title: "Workshop Big Data Analytics POLTEKAD", category: "Technical Workshop", image: photo("poltekad.webp", 1600, 1200, "Workshop Big Data Analytics POLTEKAD"), source: "https://www.instagram.com/poltekad_official/p/DCAu1g4zTj5" },
    ],
  },
  team: {
    title: "Team",
    text: "Braincore.id has grown thanks to a great team of outstanding people, each an expert in their field, who work together to develop Braincore.id",
    interests: "Area of interest:",
    members: [
      {
        name: "Eric Julianto",
        role: "Research Analyst",
        interests: "Artificial Intelligence, Blockchain, Internet of Things",
        photo: { src: "/static/images/team/eric.webp", width: 400, height: 400, alt: "Eric Julianto" },
        crop: 1.42,
        links: [
          { label: "Twitter", href: "https://twitter.com/algonacci" },
          { label: "Website", href: "https://algonacci.github.io/" },
          { label: "Instagram", href: "https://instagram.com/eric.juliantooo" },
        ],
      },
      {
        name: "Alfizdiana Sholikhah",
        role: "Project Manager",
        interests: "Project Management, Business Development, DevOps",
        photo: { src: "/static/images/team/apis.webp", width: 896, height: 896, alt: "Apis Alfizdiana" },
        links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/alfizdiana-sholikhah-7a06a3222/" }],
      },
      {
        name: "Safrizal Ardana Ardiyansa",
        role: "Research Analyst",
        interests: "Artificial Intelligence, Data Analytics, Computer Vision",
        photo: { src: "/static/images/team/safrizal.webp", width: 1200, height: 1222, alt: "Safrizal Ardana Ardiyansa" },
        links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/safrizal" }],
      },
      {
        name: "Dian Alhusari",
        role: "Data Scientist",
        interests: "Artificial Intelligence, Data Analytics, Machine Learning",
        photo: { src: "/static/images/team/dian.webp", width: 768, height: 773, alt: "Dian Alhusari" },
        links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/dianalhusari" }],
      },
    ],
  },
  media: { title: "Highlighted On", text: "Braincore has been covered several times by these media outlets" },
  faq: {
    title: "Frequently Asked Questions",
    text: "Questions people often ask us",
    items: [
      {
        q: "How long does an AI proof of concept take?",
        a: "It depends on how ready the data is and how the results will be tested. After we see a sample of your data, we give separate estimates for data checks, model building, testing, and rollout. Projects with clean data and one clear decision to support are usually quicker to evaluate.",
      },
      {
        q: "How is company data kept safe during a consultation?",
        a: "For early talks, a sample with details masked or made-up data is enough. If the project goes ahead, we first agree on which data is needed, who may access it, and which environment the system will run in.",
      },
      {
        q: "Can AI be connected to our existing internal systems?",
        a: "Yes. We review the apps, APIs, or prototypes you have to see what can be reused and which integrations are needed. If you need engineers inside your team, we offer the Forward Deployed Engineer service.",
      },
      {
        q: "How much does an AI consultant at Braincore cost?",
        a: "Consultation by chat is free. A video session for students and individuals is Rp 150,000 per session. Building a machine learning model costs Rp 1,000,000 per project, and deployment costs Rp 1,500,000 per app. Custom company projects are priced once the scope is agreed.",
      },
      {
        q: "What services does Braincore offer?",
        a: "Braincore offers AI consulting, AI training, and machine learning services. We focus on three areas: computer vision, natural language processing, and ML deployment.",
      },
      {
        q: "Who can use Braincore's services?",
        a: "Any kind of business or organization can use Braincore's services, whether it already has experience with AI or is new to it. We are ready to help you develop the potential of AI in your business.",
      },
      {
        q: "How does Braincore's AI training help?",
        a: "Braincore's AI training helps your employees or team build their skills and knowledge in using AI, so they can contribute more to the growth of your business.",
      },
    ],
  },
  blog: { title: "Blog", text: "Writing from the Braincore blog", all: "All articles" },
  contact: {
    title: "Contact",
    text: "Have something to tell us or a question to ask? Fill in the form below.",
    location: "Address",
    email: "Email",
    call: "WhatsApp",
    whatsapp: "https://api.whatsapp.com/send?phone=6281299851170&text=Hello, is this the Braincore.id admin? I would like a consultation about my AI project.",
    mapTitle: "Map of the Braincore office",
    form: { name: "Name", email: "Email", subject: "Subject", message: "Message", submit: "Send", trap: "Leave this field empty", privacy: "We only use this data to reply to your message.", privacyLink: "Privacy policy" },
  },
};
