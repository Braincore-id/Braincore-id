export interface NavItem {
  label: string;
  href: string;
  class: string;
  target?: string;
}

export interface NavbarProps {
  id: string;
  class: string;
  logo: { href: string; src: string; alt: string; style?: string; class?: string; linkClass?: string };
  brand?: { tag: "p" | "div"; href: string };
  items: NavItem[];
}

type Row = [label: string, href: string, className: string, target?: string];

const items = (rows: Row[]): NavItem[] =>
  rows.map(([label, href, className, target]) => ({ label, href, class: className, ...(target ? { target } : {}) }));

export const homeNav: NavbarProps = {
  id: "header",
  class: "fixed-top",
  logo: { href: "/index.html", style: "margin-right: 0.75rem; width: 45px", src: "static/images/braincore.png", alt: "Braincore" },
  brand: { tag: "p", href: "#" },
  items: items([
    ["Beranda", "#hero", "nav-link scrollto active"],
    ["Tentang", "#about", "nav-link scrollto"],
    ["Layanan", "#services", "nav-link scrollto"],
    ["Portfolio", "#portfolio", "nav-link scrollto"],
    ["Konsultasi", "https://braincore.id/consultation", "nav-link scrollto", "_blank"],
    ["Tim", "#team", "nav-link scrollto"],
    ["Pencapaian", "#achievements", "nav-link scrollto"],
    ["Publikasi", "/publication.html", "nav-link scrollto"],
    ["Afiliasi", "/affiliate.html", "nav-link scrollto"],
    ["Kontak", "#contact", "nav-link scrollto"],
    ["Blog", "/blog.html", "nav-link scrollto"],
  ]),
};

export const consultationNav: NavbarProps = {
  id: "header",
  class: "fixed-top",
  logo: { href: "/index.html", style: "margin-right: 0.75rem; width: 45px", src: "static/images/braincore.png", alt: "Braincore" },
  brand: { tag: "div", href: "/" },
  items: items([
    ["Beranda", "/#hero", "nav-link scrollto"],
    ["Tentang", "/#about", "nav-link"],
    ["Layanan", "/#services", "nav-link"],
    ["Portfolio", "/#portfolio", "nav-link"],
    ["Konsultasi", "#", "nav-link active"],
    ["Tim", "/#team", "nav-link"],
    ["Pencapaian", "/#achievements", "nav-link"],
    ["Publikasi", "/publication.html", "nav-link"],
    ["Afiliasi", "/affiliate.html", "nav-link"],
    ["Kontak", "#contact", "nav-link"],
  ]),
};

export const serviceNav: NavbarProps = {
  id: "header",
  class: "fixed-top",
  logo: { href: "/index.html", style: "margin-right: 0.75rem; width: 45px", src: "static/images/braincore.png", alt: "Braincore" },
  brand: { tag: "div", href: "/" },
  items: items([
    ["Beranda", "/", "nav-link scrollto"],
    ["Tentang", "/#about", "nav-link"],
    ["Layanan", "/#services", "nav-link"],
    ["Portfolio", "/#portfolio", "nav-link"],
    ["Konsultasi", "/consultation", "nav-link"],
    ["Tim", "/#team", "nav-link"],
    ["Pencapaian", "/#achievements", "nav-link"],
    ["Publikasi", "/publication.html", "nav-link"],
    ["Afiliasi", "/affiliate.html", "nav-link"],
    ["Kontak", "#contact", "nav-link"],
  ]),
};

export const affiliateNav: NavbarProps = {
  id: "header",
  class: "fixed-top affiliate-header",
  logo: { href: "/index.html", style: "margin-right: 0.75rem; width: 45px", src: "static/images/braincore.png", alt: "Braincore" },
  brand: { tag: "p", href: "/" },
  items: items([
    ["Beranda", "/#hero", "nav-link scrollto"],
    ["Tentang", "/#about", "nav-link scrollto"],
    ["Layanan", "/#services", "nav-link scrollto"],
    ["Portfolio", "/#portfolio", "nav-link scrollto"],
    ["Konsultasi", "https://braincore.id/consultation", "nav-link scrollto", "_blank"],
    ["Tim", "/#team", "nav-link scrollto"],
    ["Pencapaian", "/#achievements", "nav-link scrollto"],
    ["Publikasi", "/publication.html", "nav-link"],
    ["Afiliasi", "/affiliate.html", "nav-link active"],
    ["Kontak", "/#contact", "nav-link scrollto"],
    ["Blog", "/blog.html", "nav-link"],
  ]),
};

export const publicationNav: NavbarProps = {
  id: "header",
  class: "fixed-top publication-header",
  logo: { href: "/index.html", style: "margin-right: 0.75rem; width: 45px", src: "static/images/braincore.png", alt: "Braincore" },
  brand: { tag: "p", href: "/" },
  items: items([
    ["Beranda", "/#hero", "nav-link scrollto"],
    ["Tentang", "/#about", "nav-link scrollto"],
    ["Layanan", "/#services", "nav-link scrollto"],
    ["Portfolio", "/#portfolio", "nav-link scrollto"],
    ["Konsultasi", "https://braincore.id/consultation", "nav-link scrollto", "_blank"],
    ["Tim", "/#team", "nav-link scrollto"],
    ["Pencapaian", "/#achievements", "nav-link scrollto"],
    ["Publikasi", "/publication.html", "nav-link active"],
    ["Afiliasi", "/affiliate.html", "nav-link"],
    ["Kontak", "/#contact", "nav-link scrollto"],
    ["Blog", "/blog.html", "nav-link"],
  ]),
};

export const blogIndexNav: NavbarProps = {
  id: "header-blog",
  class: "fixed-top header-blog-scrolled",
  logo: { href: "/index.html", style: "margin-right: 0.75rem; width: 45px", src: "/static/images/braincore.png", alt: "Braincore" },
  brand: { tag: "p", href: "/" },
  items: items([
    ["Beranda", "/#hero", "nav-link scrollto"],
    ["Tentang", "/#about", "nav-link scrollto"],
    ["Layanan", "/#services", "nav-link scrollto"],
    ["Portfolio", "/#portfolio", "nav-link scrollto"],
    ["Konsultasi", "https://braincore.id/consultation", "nav-link scrollto", "_blank"],
    ["Tim", "/#team", "nav-link scrollto"],
    ["Pencapaian", "/#achievements", "nav-link scrollto"],
    ["Publikasi", "/publication.html", "nav-link scrollto"],
    ["Afiliasi", "/affiliate.html", "nav-link scrollto"],
    ["Kontak", "/#contact", "nav-link scrollto"],
    ["Blog", "/blog.html", "nav-link scrollto"],
  ]),
};

export const legacyArticleNav: NavbarProps = {
  id: "header-blog",
  class: "fixed-top header-blog-scrolled",
  logo: { href: "/index.html", style: "margin-right: 0.75rem; width: 45px", src: "/static/images/braincore.png", alt: "Braincore" },
  brand: { tag: "p", href: "/" },
  items: items([
    ["Beranda", "/#hero", "nav-link scrollto"],
    ["Tentang", "/#about", "nav-link scrollto"],
    ["Layanan", "/#services", "nav-link scrollto"],
    ["Portfolio", "/#portfolio", "nav-link scrollto"],
    ["Konsultasi", "https://braincore.id/consultation", "nav-link scrollto", "_blank"],
    ["Tim", "/#team", "nav-link scrollto"],
    ["Pencapaian", "/#achievements", "nav-link scrollto"],
    ["Kontak", "/#contact", "nav-link scrollto"],
    ["Blog", "/blog.html", "nav-link scrollto"],
  ]),
};

export const articleNav: NavbarProps = {
  id: "header-blog",
  class: "fixed-top header-blog-scrolled",
  logo: { href: "/", style: "margin-right: 0.75rem; width: 45px", src: "/static/images/braincore.png", alt: "Braincore" },
  brand: { tag: "p", href: "/" },
  items: items([
    ["Beranda", "/#hero", "nav-link scrollto"],
    ["Tentang", "/#about", "nav-link scrollto"],
    ["Layanan", "/#services", "nav-link scrollto"],
    ["Portfolio", "/#portfolio", "nav-link scrollto"],
    ["Konsultasi", "/consultation", "nav-link scrollto", "_blank"],
    ["Tim", "/#team", "nav-link scrollto"],
    ["Pencapaian", "/#achievements", "nav-link scrollto"],
    ["Kontak", "/#contact", "nav-link scrollto"],
    ["Blog", "/blog", "nav-link scrollto"],
  ]),
};

export const portfolioNav: NavbarProps = {
  id: "header",
  class: "fixed-top header-inner-pages",
  logo: { href: "/", linkClass: "logo me-auto", src: "../static/images/braincore.png", alt: "Logo Braincore", class: "img-fluid" },
  items: items([
    ["Beranda", "/#hero", "nav-link scrollto active"],
    ["Tentang", "/#about", "nav-link scrollto"],
    ["Layanan", "/#services", "nav-link scrollto"],
    ["Portfolio", "/#portfolio", "nav-link scrollto"],
    ["Konsultasi", "/consultation", "nav-link scrollto", "_blank"],
    ["Tim", "/#team", "nav-link scrollto"],
    ["Pencapaian", "/#achievements", "nav-link scrollto"],
    ["Kontak", "/#contact", "nav-link scrollto"],
    ["Blog", "/blog", "nav-link scrollto"],
  ]),
};

export const portfolioActiveNav: NavbarProps = {
  id: "header",
  class: "fixed-top header-inner-pages",
  logo: { href: "/", linkClass: "logo me-auto", src: "../static/images/braincore.png", alt: "Logo Braincore", class: "img-fluid" },
  items: items([
    ["Beranda", "/#hero", "nav-link scrollto"],
    ["Tentang", "/#about", "nav-link scrollto"],
    ["Layanan", "/#services", "nav-link scrollto"],
    ["Portfolio", "/#portfolio", "nav-link scrollto active"],
    ["Konsultasi", "/consultation", "nav-link scrollto", "_blank"],
    ["Tim", "/#team", "nav-link scrollto"],
    ["Pencapaian", "/#achievements", "nav-link scrollto"],
    ["Kontak", "/#contact", "nav-link scrollto"],
    ["Blog", "/blog", "nav-link scrollto"],
  ]),
};
