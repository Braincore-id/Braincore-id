export interface NavLink {
  label: string;
  href: string;
}

// Four destinations people come for stay visible; the rest sit one tap away under "Lainnya".
export const primaryNav: NavLink[] = [
  { label: "Layanan", href: "/#services" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Publikasi", href: "/publication" },
  { label: "Blog", href: "/blog" },
];

export const moreNav: NavLink[] = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/#about" },
  { label: "Tim", href: "/#team" },
  { label: "Pencapaian", href: "/#achievements" },
  { label: "Afiliasi", href: "/affiliate" },
  { label: "Kontak", href: "/#contact" },
];

export const consultationLink: NavLink = { label: "Konsultasi", href: "/consultation" };
