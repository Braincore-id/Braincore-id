import type { PrivacyText } from "../types";

export const privacy: PrivacyText = {
  seo: {
    title: "Privacy Policy | Braincore.id",
    metaTitle: "Privacy Policy | Braincore.id",
    description: "What data Braincore receives through the contact form and WhatsApp, what it is used for, how long it is kept, and how to ask for it to be deleted.",
    robots: "index, follow",
    canonical: "https://braincore.id/en/privacy",
    og: {
      type: "website",
      locale: "en_US",
      url: "https://braincore.id/en/privacy",
      title: "Privacy Policy | Braincore.id",
      description: "What data Braincore receives through the contact form and WhatsApp, what it is used for, how long it is kept, and how to ask for it to be deleted.",
      image: "https://braincore.id/static/images/banner_en.webp",
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Braincore AI consulting and project development",
    },
    twitter: { card: "summary_large_image", url: "https://braincore.id/en/privacy", title: "Privacy Policy | Braincore.id", description: "What data Braincore receives through the contact form and WhatsApp, what it is used for, how long it is kept, and how to ask for it to be deleted.", image: "https://braincore.id/static/images/banner_en.webp" },
  },
  title: "Privacy Policy",
  updated: "In effect since December 28, 2026",
  intro: "This page explains what data PT Algonacci Sobat Nusantara, which runs Braincore.id, receives when you open this site or contact us.",
  sections: [
    {"title":"Site analytics","paragraphs":["We use Google Analytics through Google Tag Manager to count visits, contact button clicks and successful form submissions. We do not send form contents, WhatsApp messages or calculator inputs to Google Analytics.","The _ga cookie helps distinguish visits. We measure visits without analytics cookies in the European Economic Area, the UK and Switzerland. We keep event data for 14 months and turn off advertising features."],"optOut":"Install the Google Analytics opt-out browser add-on"},
    {
      title: "Data we receive",
      items: [
        { term: "Contact form", text: "The name, email, subject, and message you write." },
        { term: "WhatsApp", text: "Your number, profile name, and the conversation, if you contact us there." },
        { term: "Site visits", text: "IP address, browser type, and pages opened, as logged by our hosting provider." },
      ],
    },
    {
      title: "What we use it for",
      paragraphs: ["We use it to answer questions, prepare quotes, and work on projects you ask for. Visit data helps us keep the site running and see which pages are useful.", "We do not sell your data."],
    },
    {
      title: "Other services on this site",
      items: [
        { term: "Cloudflare", text: "Hosts this site and forwards contact form submissions to our email." },
        { term: "Google (Gmail)", text: "Stores the emails from the contact form." },
        { term: "WhatsApp", text: "Used if you press a WhatsApp button. The conversation is covered by WhatsApp's own policy." },
        { term: "Google Maps", text: "Shows the office map on the homepage and may store Google cookies." },
      ],
    },
    {
      title: "How long we keep it",
      paragraphs: ["We keep messages and conversations for as long as we need them to reply and to work on your request, or for as long as the law requires. You can ask us to delete them sooner."],
    },
    {
      title: "Your rights",
      paragraphs: ["Under Indonesia's Law Number 27 of 2022 on Personal Data Protection, you can ask for a copy of your data, correct it, ask for it to be deleted, or withdraw consent you gave earlier."],
    },
  ],
  contact: { title: "Contact us", text: "For requests or questions about personal data, email" },
};
