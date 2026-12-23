export interface FooterLink {
  href: string;
  label: string;
}

export interface FooterProps {
  newsletter: { title: string; text: string };
  contactHeading: "h2" | "h3";
  company?: boolean;
  algoNetwork?: string;
  shortcuts: { title: string; items: FooterLink[] };
  services: { title: string; items: FooterLink[] };
  social: { title: string; text: string; links: { href: string; network: string }[] };
}

export const homeFooter: FooterProps = {
  newsletter: { title: "Dapatkan Notifikasi Pembaruan", text: "Langganan untuk mendapatkan informasi dan promo menarik dari Braincore!" },
  contactHeading: "h2",
  company: true,
  algoNetwork: "https://algonetwork.id/?utm_source=braincore.id&utm_medium=referral&utm_campaign=algo_network&utm_content=home_footer",
  shortcuts: {
    title: "Pintasan",
    items: [
      { href: "#", label: "Beranda" },
      { href: "#about", label: "Tentang" },
      { href: "#services", label: "Layanan" },
      { href: "#team", label: "Tim" },
    ],
  },
  services: {
    title: "Layanan Kami",
    items: [
      { href: "#", label: "Data Science" },
      { href: "#", label: "Machine Learning" },
      { href: "#", label: "AI" },
      { href: "#", label: "IoT" },
      { href: "#", label: "Robotika" },
    ],
  },
  social: {
    title: "Media Sosial Kami",
    text: "Kami dapat ditermukan di beberapa platform berikut",
    links: [
      { href: "#", network: "twitter" },
      { href: "#", network: "facebook" },
      { href: "https://www.instagram.com/braincore.id/", network: "instagram" },
      { href: "#", network: "linkedin" },
    ],
  },
};

export const consultationFooter: FooterProps = {
  newsletter: { title: "Dapatkan Notifikasi Pembaruan", text: "Langganan untuk mendapatkan informasi dan promo menarik dari Braincore!" },
  contactHeading: "h3",
  shortcuts: {
    title: "Pintasan",
    items: [
      { href: "#", label: "Beranda" },
      { href: "#about", label: "Tentang" },
      { href: "#services", label: "Layanan" },
      { href: "#team", label: "Tim" },
    ],
  },
  services: {
    title: "Layanan Kami",
    items: [
      { href: "#", label: "Data Science" },
      { href: "#", label: "Machine Learning" },
      { href: "#", label: "AI" },
      { href: "#", label: "IoT" },
      { href: "#", label: "Robotika" },
    ],
  },
  social: {
    title: "Media Sosial Kami",
    text: "Kami dapat ditermukan di beberapa platform berikut",
    links: [
      { href: "#", network: "twitter" },
      { href: "#", network: "facebook" },
      { href: "https://www.instagram.com/braincore.id/", network: "instagram" },
      { href: "#", network: "linkedin" },
    ],
  },
};

export const machineLearningFooter: FooterProps = {
  newsletter: { title: "Dapatkan Notifikasi Pembaruan", text: "Langganan untuk mendapatkan informasi dan promo menarik dari Braincore!" },
  contactHeading: "h3",
  company: true,
  shortcuts: {
    title: "Pintasan",
    items: [
      { href: "#", label: "Beranda" },
      { href: "#about", label: "Tentang" },
      { href: "#services", label: "Layanan" },
      { href: "#team", label: "Tim" },
    ],
  },
  services: {
    title: "Layanan Kami",
    items: [
      { href: "#", label: "Data Science" },
      { href: "#", label: "Machine Learning" },
      { href: "#", label: "AI" },
      { href: "#", label: "IoT" },
      { href: "#", label: "Robotika" },
    ],
  },
  social: {
    title: "Media Sosial Kami",
    text: "Kami dapat ditermukan di beberapa platform berikut",
    links: [
      { href: "https://twitter.com/braincore_id", network: "twitter" },
      { href: "#", network: "facebook" },
      { href: "https://www.instagram.com/braincore.id/", network: "instagram" },
      { href: "#", network: "linkedin" },
    ],
  },
};

export const iotFooter: FooterProps = {
  newsletter: { title: "Dapatkan Notifikasi Pembaruan", text: "Langganan untuk mendapatkan informasi dan promo menarik dari Braincore!" },
  contactHeading: "h3",
  shortcuts: {
    title: "Pintasan",
    items: [
      { href: "#", label: "Beranda" },
      { href: "#about", label: "Tentang" },
      { href: "#services", label: "Layanan" },
      { href: "#team", label: "Tim" },
    ],
  },
  services: {
    title: "Layanan Kami",
    items: [
      { href: "#", label: "Data Science" },
      { href: "#", label: "Machine Learning" },
      { href: "#", label: "AI" },
      { href: "#", label: "IoT" },
      { href: "#", label: "Robotika" },
    ],
  },
  social: {
    title: "Media Sosial Kami",
    text: "Kami dapat ditermukan di beberapa platform berikut",
    links: [
      { href: "https://twitter.com/braincore_id", network: "twitter" },
      { href: "#", network: "facebook" },
      { href: "https://www.instagram.com/braincore.id/", network: "instagram" },
      { href: "#", network: "linkedin" },
    ],
  },
};

export const affiliateFooter: FooterProps = {
  newsletter: { title: "Dapatkan Update dari Braincore", text: "Langganan untuk menerima insight AI, update layanan, dan kabar terbaru dari Braincore." },
  contactHeading: "h2",
  company: true,
  shortcuts: {
    title: "Pintasan",
    items: [
      { href: "/index.html", label: "Beranda" },
      { href: "/#about", label: "Tentang" },
      { href: "/publication.html", label: "Publikasi" },
      { href: "/blog.html", label: "Blog" },
    ],
  },
  services: {
    title: "Layanan",
    items: [
      { href: "/#services", label: "Konsultasi AI" },
      { href: "/#services", label: "AI Custom Solution" },
      { href: "/#services", label: "Mentoring" },
      { href: "/affiliate.html", label: "Program Afiliasi" },
    ],
  },
  social: {
    title: "Media Sosial Kami",
    text: "Kami dapat ditemukan di beberapa platform berikut",
    links: [
      { href: "#", network: "twitter" },
      { href: "#", network: "facebook" },
      { href: "https://www.instagram.com/braincore.id/", network: "instagram" },
      { href: "#", network: "linkedin" },
    ],
  },
};

export const publicationFooter: FooterProps = {
  newsletter: { title: "Dapatkan Update Riset & Publikasi", text: "Langganan untuk menerima insight AI, update publikasi, dan kabar terbaru dari Braincore." },
  contactHeading: "h2",
  company: true,
  shortcuts: {
    title: "Pintasan",
    items: [
      { href: "/index.html", label: "Beranda" },
      { href: "/#about", label: "Tentang" },
      { href: "/publication.html", label: "Publikasi" },
      { href: "/blog.html", label: "Blog" },
    ],
  },
  services: {
    title: "Area Riset",
    items: [
      { href: "#research-areas", label: "Computer Vision" },
      { href: "#research-areas", label: "NLP & Information Retrieval" },
      { href: "#research-areas", label: "Machine Learning & Optimization" },
      { href: "#research-areas", label: "Riset Lintas Domain" },
    ],
  },
  social: {
    title: "Media Sosial Kami",
    text: "Kami dapat ditemukan di beberapa platform berikut",
    links: [
      { href: "#", network: "twitter" },
      { href: "#", network: "facebook" },
      { href: "https://www.instagram.com/braincore.id/", network: "instagram" },
      { href: "#", network: "linkedin" },
    ],
  },
};

export const legacyFooter: FooterProps = {
  newsletter: { title: "Dapatkan Notifikasi Pembaruan", text: "Langganan untuk mendapatkan informasi dan promo menarik dari Braincore!" },
  contactHeading: "h2",
  shortcuts: {
    title: "Pintasan",
    items: [
      { href: "#", label: "Beranda" },
      { href: "#about", label: "Tentang" },
      { href: "#services", label: "Layanan" },
      { href: "#team", label: "Tim" },
    ],
  },
  services: {
    title: "Layanan Kami",
    items: [
      { href: "#", label: "Data Science" },
      { href: "#", label: "Machine Learning" },
      { href: "#", label: "AI" },
      { href: "#", label: "IoT" },
      { href: "#", label: "Robotika" },
    ],
  },
  social: {
    title: "Media Sosial Kami",
    text: "Kami dapat ditermukan di beberapa platform berikut",
    links: [
      { href: "#", network: "twitter" },
      { href: "#", network: "facebook" },
      { href: "https://www.instagram.com/braincore.id/", network: "instagram" },
      { href: "#", network: "linkedin" },
    ],
  },
};

export const articleFooter: FooterProps = {
  newsletter: { title: "Dapatkan Notifikasi Pembaruan", text: "Langganan untuk mendapatkan informasi dan promo menarik dari Braincore!" },
  contactHeading: "h2",
  shortcuts: {
    title: "Pintasan",
    items: [
      { href: "/", label: "Beranda" },
      { href: "/#about", label: "Tentang" },
      { href: "/#services", label: "Layanan" },
      { href: "/#team", label: "Tim" },
    ],
  },
  services: {
    title: "Layanan Kami",
    items: [
      { href: "/jasa-machine-learning", label: "Data Science" },
      { href: "/jasa-machine-learning", label: "Machine Learning" },
      { href: "/consultation", label: "AI" },
      { href: "/jasa-pengembangan-iot", label: "IoT" },
    ],
  },
  social: {
    title: "Media Sosial Kami",
    text: "Temukan kami di platform berikut",
    links: [
      { href: "https://www.instagram.com/braincore.id/", network: "instagram" },
      { href: "https://www.linkedin.com/company/braincore-id", network: "linkedin" },
    ],
  },
};
