import type { ServiceText } from "../types";

export const machineLearning: ServiceText = {
  seo: {
    title: "Machine Learning Services in Indonesia | Braincore",
    metaTitle: "Machine Learning Services in Indonesia | Braincore",
    description: "Machine learning and data science services: program building and project mentoring by an experienced team, for coursework, research, and business.",
    robots: "index, follow",
    keywords: "machine learning services Indonesia, data science services, machine learning model development, model deployment, machine learning consultant",
    canonical: "https://braincore.id/en/machine-learning-services",
    og: {
      type: "website",
      locale: "en_US",
      url: "https://braincore.id/en/machine-learning-services",
      title: "Machine Learning Services in Indonesia | Braincore",
      description: "Machine learning and data science services: program building and project mentoring by an experienced team, for coursework, research, and business.",
      image: "https://braincore.id/static/images/banner_ml_jasa_en.webp",
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Machine learning and data science by Braincore",
    },
    twitter: {
      card: "summary_large_image",
      url: "https://braincore.id/en/machine-learning-services",
      title: "Machine Learning Services in Indonesia | Braincore",
      description: "Machine learning and data science services: program building and project mentoring by an experienced team, for coursework, research, and business.",
      image: "https://braincore.id/static/images/banner_ml_jasa_en.webp",
    },
  },
  faq: [
    { q: "What do Braincore's machine learning services include?", a: "Braincore offers machine learning model development, deployment, and custom projects." },
    { q: "Can Braincore help deploy my model?", a: "Yes. Deployment is one of the service options on this machine learning services page." },
    { q: "How do I start a machine learning project?", a: "Contact the Braincore team to explain your project and discuss your machine learning needs." },
    { q: "Can I bring a machine learning project with special requirements?", a: "Yes. Choose the Custom Project option to discuss work that fits your project's needs." },
  ],
  hero: {
    title: "Machine Learning Services",
    lead: "Braincore.id offers machine learning model development and deployment services. The Braincore team also takes on machine learning projects with special requirements.",
    subtitle: "Help building programs, plus mentoring for machine learning and data science projects",
    cta: { href: "#skills", label: "Read about the service" },
  },
  intro: {
    title: "Machine Learning Services",
    text: "Hand your machine learning project to Braincore",
    statement: "Tell us your task, and we will help like a friend who is always ready.",
    body: "Braincore.id is ready to work on your machine learning project. An experienced team of experts does the work, and our machine learning project services are there to help you. Consult with us now and see what machine learning can do for your work.",
  },
  steps: [
    { title: "Contact Our Team", text: "Tell us about your project and schedule a consultation with us" },
    { title: "Model Building", text: "We build your machine learning project" },
    { title: "Consultation and Revisions", text: "Consultation sessions, revisions, and explanations of your machine learning project when you need them" },
  ],
  pricing: {
    text: "Affordable prices, with what you get spelled out, from building the model to deploying it.",
    plans: [
      {
        name: "Machine Learning Model Development",
        price: { amount: "1,000,000", unit: "per project" },
        features: [
          "A model built around what your project needs",
          "Built with an experienced AI consultant",
          "Questions answered within 24 hours",
          "Code in Jupyter Notebook / Google Colab",
          "Model file",
        ],
        cta: { label: "Choose This Plan", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Hello, is this the Braincore.id admin? I would like you to build a machine learning model for me.", newTab: true },
      },
      {
        name: "Deployment",
        price: { amount: "1,500,000", unit: "per app" },
        features: [
          "A web app built with the Flask framework",
          "Installed on a server with a custom domain",
          "Unlimited consultation",
          "Advice and best practices for deployment",
          "Step-by-step guidance",
        ],
        cta: { label: "Choose This Plan", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Hello, is this the Braincore.id admin? I would like a consultation about my AI project via video conference.", newTab: true },
        featured: true,
      },
      {
        name: "Custom Project",
        price: { label: "Special Pricing", unit: "contact our team" },
        features: [
          "AI system design and build",
          "Project documentation",
          "Application architecture",
          "We teach you how to code it",
          "Deployment to the cloud",
          "3 minor revisions",
        ],
        cta: { label: "Contact Our Team", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Hello, is this the Braincore.id admin? I would like a consultation about my custom AI project.", newTab: true },
      },
    ],
    note: { title: "Need something outside these plans?", text: "Tell us about your data, goal, and deadline through Custom Project. We agree on the scope, the number of revisions, and the price before work starts." },
  },
};
