export interface FooterLink {
  href: string;
  label: string;
}

export type SocialNetwork = "instagram" | "linkedin" | "twitter";

export interface FooterProps {
  newsletter: { title: string; text: string };
  shortcuts: { title: string; items: FooterLink[] };
  services: { title: string; items: FooterLink[] };
  social: { title: string; text: string; networks: SocialNetwork[] };
  // utm_content of the Algo Network link, so referrals stay attributable per placement.
  algoNetwork: string;
}

export const socialLinks: Record<SocialNetwork, { href: string; label: string }> = {
  instagram: { href: "https://www.instagram.com/braincore.id/", label: "Instagram" },
  linkedin: { href: "https://www.linkedin.com/company/braincore-id", label: "LinkedIn" },
  twitter: { href: "https://twitter.com/braincore_id", label: "Twitter" },
};

const updates = { title: "Dapatkan Notifikasi Pembaruan", text: "Langganan untuk mendapatkan informasi dan promo menarik dari Braincore!" };
const shortcuts = {
  title: "Pintasan",
  items: [
    { href: "/", label: "Beranda" },
    { href: "/#about", label: "Tentang" },
    { href: "/#services", label: "Layanan" },
    { href: "/#team", label: "Tim" },
  ],
};
const ourServices = (withRobotics = true) => ({
  title: "Layanan Kami",
  items: [
    { href: "/jasa-machine-learning", label: "Data Science" },
    { href: "/jasa-machine-learning", label: "Machine Learning" },
    { href: "/consultation", label: "AI" },
    { href: "/jasa-pengembangan-iot", label: "IoT" },
    ...(withRobotics ? [{ href: "/#services", label: "Robotika" }] : []),
  ],
});
const social = (text = "Kami dapat ditemukan di beberapa platform berikut", networks: SocialNetwork[] = ["instagram", "linkedin"]) => ({
  title: "Media Sosial Kami",
  text,
  networks,
});
const research = {
  title: "Pintasan",
  items: [
    { href: "/", label: "Beranda" },
    { href: "/#about", label: "Tentang" },
    { href: "/publication", label: "Publikasi" },
    { href: "/blog", label: "Blog" },
  ],
};

export const defaultFooter: FooterProps = { newsletter: updates, shortcuts, services: ourServices(), social: social(), algoNetwork: "site_footer" };
export const homeFooter: FooterProps = { ...defaultFooter, algoNetwork: "home_footer" };
export const fdeFooter: FooterProps = { ...defaultFooter, algoNetwork: "fde_footer" };
export const serviceFooter: FooterProps = { ...defaultFooter, social: social(undefined, ["instagram", "linkedin", "twitter"]) };
export const articleFooter: FooterProps = { ...defaultFooter, services: ourServices(false), social: social("Temukan kami di platform berikut") };

export const affiliateFooter: FooterProps = {
  ...defaultFooter,
  newsletter: { title: "Dapatkan Update dari Braincore", text: "Langganan untuk menerima insight AI, update layanan, dan kabar terbaru dari Braincore." },
  shortcuts: research,
  services: {
    title: "Layanan",
    items: [
      { href: "/consultation", label: "Konsultasi AI" },
      { href: "/#services", label: "AI Custom Solution" },
      { href: "/#services", label: "Mentoring" },
      { href: "/affiliate", label: "Program Afiliasi" },
    ],
  },
};

export const publicationFooter: FooterProps = {
  ...defaultFooter,
  newsletter: { title: "Dapatkan Update Riset & Publikasi", text: "Langganan untuk menerima insight AI, update publikasi, dan kabar terbaru dari Braincore." },
  shortcuts: research,
  services: {
    title: "Area Riset",
    items: [
      { href: "#research-areas", label: "Computer Vision" },
      { href: "#research-areas", label: "NLP & Information Retrieval" },
      { href: "#research-areas", label: "Machine Learning & Optimization" },
      { href: "#research-areas", label: "Riset Lintas Domain" },
    ],
  },
};
