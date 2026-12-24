import type { Ui } from "../types";

const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

export const ui: Ui = {
  inLanguage: "id-ID",
  breadcrumbHome: "Beranda",
  organizationDescription: "Konsultan AI dan jasa machine learning, computer vision, NLP, dan IoT untuk bisnis dan riset di Indonesia.",
  skipLink: "Ke konten utama",
  nav: {
    label: "Navigasi utama",
    menu: "Menu",
    more: "Lainnya",
    primary: [
      { label: "Layanan", href: "/#services" },
      { label: "Portfolio", href: "/#portfolio" },
      { label: "Publikasi", href: "/publication" },
      { label: "Blog", href: "/blog" },
    ],
    moreLinks: [
      { label: "Beranda", href: "/" },
      { label: "Tentang", href: "/#about" },
      { label: "Tim", href: "/#team" },
      { label: "Pencapaian", href: "/#achievements" },
      { label: "Afiliasi", href: "/affiliate" },
      { label: "Kontak", href: "/#contact" },
    ],
    consultation: { label: "Konsultasi", href: "/consultation" },
  },
  languages: { label: "Pilih bahasa", names: { id: "Bahasa Indonesia", en: "English" } },
  breadcrumb: "Jejak navigasi",
  footer: {
    emailLabel: "Email",
    emailPlaceholder: "Masukkan Alamat Email",
    subscribe: "Langganan",
    phone: "Phone:",
    email: "Email:",
    rights: "All Rights Reserved",
    algoNetwork: "Bagian dari Algo Network",
    socialLabel: (network) => `${network} Braincore`,
  },
  date: (iso) => {
    const [year, month, day] = iso.split("-").map(Number);
    return `${day} ${MONTHS[month - 1]} ${year}`;
  },
  blog: {
    posted: "Dipost",
    by: "oleh",
    readMore: "Baca selengkapnya",
    readMoreAbout: (title) => `Baca selengkapnya tentang ${title}`,
    toc: "Daftar isi",
  },
  portfolio: {
    home: "Home",
    details: "Portfolio Details",
    info: "Project information",
    category: "Category",
    client: "Client",
    date: "Project date",
    url: "Project URL",
    next: "Karya berikutnya",
    image: (name, n) => `${name}, gambar ${n}`,
  },
  service: {
    faqTitle: "Pertanyaan umum",
    workflowTitle: "Our Workflow",
    workflowText: "Berikut adalah cara kerja kami dalam membangun solusi untuk Anda",
    step: (n) => `Langkah ${n}: `,
    pricingTitle: "Pricing",
    currency: "Rp",
    excluded: "Tidak termasuk: ",
  },
  photoViewer: { label: "Foto pencapaian", close: "Tutup" },
};
