import { footer as idFooter } from "../i18n/id/footer";
import { localize, type Lang } from "../i18n/routes";
import type { FooterText } from "../i18n/types";

export interface FooterLink {
  href: string;
  label: string;
}

export type SocialNetwork = "instagram" | "linkedin" | "twitter";

export interface FooterProps {
  lang?: Lang;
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

export type FooterVariant = "default" | "home" | "fde" | "service" | "article" | "publication";

export function footers(text: FooterText, lang: Lang): Record<FooterVariant, FooterProps> {
  const link = (href: string, label: string) => ({ href: localize(href, lang), label });
  const shortcuts = {
    title: text.shortcuts,
    items: [link("/", text.links.home), link("/#about", text.links.about), link("/#services", text.links.services), link("/#team", text.links.team)],
  };
  const ourServices = (withRobotics = true) => ({
    title: text.ourServices,
    items: [
      link("/jasa-machine-learning", text.services.dataScience),
      link("/jasa-machine-learning", text.services.machineLearning),
      link("/consultation", text.services.ai),
      link("/jasa-pengembangan-iot", text.services.iot),
      ...(withRobotics ? [link("/#services", text.services.robotics)] : []),
    ],
  });
  const social = (socialText = text.socialText, networks: SocialNetwork[] = ["instagram", "linkedin"]) => ({ title: text.socialTitle, text: socialText, networks });
  const research = {
    title: text.shortcuts,
    items: [link("/", text.links.home), link("/#about", text.links.about), link("/publication", text.links.publication), link("/blog", text.links.blog)],
  };
  const base: FooterProps = { lang, newsletter: text.updates, shortcuts, services: ourServices(), social: social(), algoNetwork: "site_footer" };
  return {
    default: base,
    home: { ...base, algoNetwork: "home_footer" },
    fde: { ...base, algoNetwork: "fde_footer" },
    service: { ...base, social: social(undefined, ["instagram", "linkedin", "twitter"]) },
    article: { ...base, services: ourServices(false), social: social(text.articleSocialText) },
    publication: {
      ...base,
      newsletter: text.research,
      shortcuts: research,
      services: { title: text.researchAreasTitle, items: text.researchAreas.map((label) => ({ href: "#research-areas", label })) },
    },
  };
}

const id = footers(idFooter, "id");

// The affiliate program is for partners in Indonesia, so its footer exists only in Indonesian.
export const affiliateFooter: FooterProps = {
  ...id.default,
  newsletter: { title: "Dapatkan Update dari Braincore", text: "Langganan untuk menerima insight AI, update layanan, dan kabar terbaru dari Braincore." },
  shortcuts: id.publication.shortcuts,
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
