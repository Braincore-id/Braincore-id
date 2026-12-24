import type { ServiceText } from "../types";

export const iot: ServiceText = {
  seo: {
    title: "IoT Development Services in Indonesia | Braincore",
    metaTitle: "IoT Development Services in Indonesia | Braincore",
    description: "IoT (Internet of Things) development services: programs, systems, and IoT apps for students, working professionals, and industrial-scale needs.",
    robots: "index, follow",
    keywords: "IoT development services, IoT consultant, Internet of Things development Indonesia, IoT device assembly, IoT device maintenance",
    canonical: "https://braincore.id/en/iot-development",
    og: {
      type: "website",
      locale: "en_US",
      url: "https://braincore.id/en/iot-development",
      title: "IoT Development Services in Indonesia | Braincore",
      description: "IoT (Internet of Things) development services: programs, systems, and IoT apps for students, working professionals, and industrial-scale needs.",
      image: "https://braincore.id/static/images/banner_iot_en.webp",
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Internet of Things development services by Braincore",
    },
    twitter: {
      card: "summary_large_image",
      url: "https://braincore.id/en/iot-development",
      title: "IoT Development Services in Indonesia | Braincore",
      description: "IoT (Internet of Things) development services: programs, systems, and IoT apps for students, working professionals, and industrial-scale needs.",
      image: "https://braincore.id/static/images/banner_iot_en.webp",
    },
  },
  faq: [
    { q: "What IoT services does Braincore provide?", a: "Braincore provides IoT device assembly, IoT device maintenance, and custom projects." },
    { q: "Can Braincore help assemble IoT devices?", a: "Yes. IoT device assembly is one of our IoT development services." },
    { q: "Does Braincore maintain IoT devices?", a: "Yes. IoT device maintenance is one of the service options listed on this page." },
    { q: "What if my IoT project needs custom work?", a: "You can contact the Braincore team and discuss your needs through the Custom Project option." },
  ],
  hero: {
    title: "IoT Development Services",
    lead: "Braincore.id offers Internet of Things (IoT) development services, including device assembly and maintenance. Braincore also takes on IoT projects with special requirements.",
    subtitle: "Building programs, systems, and applications based on IoT (Internet of Things)",
    cta: { href: "#skills", label: "Read about the service" },
  },
  intro: {
    title: "IoT Development Services",
    text: "Change how your business runs with innovative, reliable IoT development services that build connected solutions for maximum efficiency and growth",
    statement: "Tell us your task, and we will help like a friend who is always ready.",
    body: "Get ready for a world where everything is connected, with Braincore.id as your IoT development partner. Our talented team of experts is driven by innovation and offers excellent services for building IoT solutions that go beyond conventional limits.",
  },
  steps: [
    { title: "Contact Our Team", text: "Tell us about your project and schedule a consultation with us" },
    { title: "IoT Project Work", text: "The Braincore team works on your IoT project with you" },
    { title: "Consultation and Revisions", text: "Consultation sessions, revisions, and explanations of your IoT project when you need them" },
  ],
  pricing: {
    text: "We offer IoT development services at an affordable price, guaranteed to be the lowest on the market",
    plans: [
      {
        name: "IoT Device Assembly",
        price: { amount: "1,000,000", unit: "per project" },
        features: [
          "Tell us what your project needs",
          "With an experienced IoT consultant",
          "Q&A for 24 hours",
          "Arduino/ESP code",
          "Schematic files",
        ],
        cta: { label: "Choose This Plan", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Hello, is this the Braincore.id admin? I would like you to build an IoT device prototype for me.", newTab: true },
      },
      {
        name: "IoT Device Maintenance",
        price: { amount: "2,500,000", unit: "per project" },
        features: [
          "Unlimited consultation",
          "Electrical design",
          "Advice on project risk mitigation",
          "Best practices for installing IoT devices",
          "Step-by-step guidance",
          "Integration with existing apps, servers, and a custom domain",
        ],
        cta: { label: "Choose This Plan", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Hello, is this the Braincore.id admin? I would like a consultation about my IoT project via video conference.", newTab: true },
        featured: true,
      },
      {
        name: "Custom Project",
        price: { label: "Special Pricing", unit: "contact our team" },
        features: [
          "IoT system design and build",
          "Project documentation",
          "Application and IoT device architecture",
          "We teach you how to code it",
          "Deployment to a cloud server",
          "Tailored to your needs",
        ],
        cta: { label: "Contact Our Team", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Hello, is this the Braincore.id admin? I would like a consultation about my custom IoT project.", newTab: true },
      },
    ],
    guarantee: { title: "Lowest Price Guarantee", text: "Our IoT development services give your projects and needs the best solution at an affordable price. We are committed to offering the best deal on the market, so you can ask about the price of our IoT development services with full confidence." },
  },
};
