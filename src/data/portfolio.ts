export interface PortfolioProject {
  slug: string;
  ogImage: string;
  category: string;
  link: { href: string; label: string; target?: string };
  slides: { src: string; width: string; height: string; loading?: "lazy"; decoding?: "async" }[];
  activeNav?: boolean;
}

// Order matches the sitemap. Text per language lives in src/i18n/<lang>/portfolio.ts.
export const portfolio: PortfolioProject[] = [
  {
    slug: "face-recognition-attendance-system",
    ogImage: "/static/images/og/portfolio_1.webp",
    category: "Computer Vision",
    link: {
      href: "https://github.com/Braincore-id",
      label: "github.com/Braincore-id",
      target: "_blank",
    },
    slides: [
      {
        src: "../static/images/portfolio/portfolio_1.webp",
        width: "1920",
        height: "1080",
      },
    ],
  },
  {
    slug: "door-lock-system-using-face-recognition",
    ogImage: "/static/images/og/portfolio_2.webp",
    category: "Computer Vision",
    link: {
      href: "https://github.com/Braincore-id",
      label: "github.com/Braincore-id",
      target: "_blank",
    },
    slides: [
      {
        src: "../static/images/portfolio/portfolio_2.webp",
        width: "1920",
        height: "1080",
      },
      {
        loading: "lazy",
        decoding: "async",
        src: "../static/images/portfolio/portfolio_2_2.webp",
        width: "2048",
        height: "1152",
      },
    ],
  },
  {
    slug: "custom-midi-controller",
    ogImage: "/static/images/og/portfolio_3.webp",
    category: "Embedded System",
    link: {
      href: "#",
      label: "-",
    },
    slides: [
      {
        src: "../static/images/portfolio/portfolio_3.webp",
        width: "1920",
        height: "1080",
      },
    ],
    activeNav: true,
  },
  {
    slug: "water-meter-dashboard",
    ogImage: "/static/images/og/portfolio_water_meter.webp",
    category: "Computer Vision",
    link: {
      href: "#",
      label: "-",
    },
    slides: [
      {
        src: "../static/images/portfolio/portfolio_water_meter.webp",
        width: "1920",
        height: "1080",
      },
    ],
  },
  {
    slug: "computer-vision-class-final-project",
    ogImage: "/static/images/og/portfolio_cv_class.webp",
    category: "Computer Vision",
    link: {
      href: "https://iswift.mayar.link/",
      label: "iSwift Bootcamp",
      target: "_blank",
    },
    slides: [
      {
        src: "../static/images/portfolio/portfolio_cv_class.webp",
        width: "1920",
        height: "1080",
      },
    ],
  },
  {
    slug: "monitoring-endapan-tambak-udang",
    ogImage: "/static/images/og/portfolio_endapan_tambak_udang.webp",
    category: "Computer Vision",
    link: {
      href: "#",
      label: "-",
    },
    slides: [
      {
        src: "../static/images/portfolio/portfolio_endapan_tambak_udang.webp",
        width: "1920",
        height: "1080",
      },
    ],
  },
  {
    slug: "orange-diseases-classification",
    ogImage: "/static/images/og/portfolio_orange_diseases.webp",
    category: "Computer Vision",
    link: {
      href: "#",
      label: "-",
    },
    slides: [
      {
        src: "../static/images/portfolio/portfolio_orange_diseases.webp",
        width: "1920",
        height: "1080",
      },
    ],
  },
  {
    slug: "landmark-detection",
    ogImage: "/static/images/og/portfolio_landmark_detection.webp",
    category: "Computer Vision",
    link: {
      href: "#",
      label: "-",
    },
    slides: [
      {
        src: "../static/images/portfolio/portfolio_landmark_detection.webp",
        width: "1920",
        height: "1080",
      },
    ],
  },
  {
    slug: "travens-ai",
    ogImage: "/static/images/og/portfolio_travens_ai.webp",
    category: "Computer Vision",
    link: {
      href: "#",
      label: "-",
    },
    slides: [
      {
        src: "../static/images/portfolio/portfolio_travens_ai.webp",
        width: "1920",
        height: "1080",
      },
    ],
  },
];
