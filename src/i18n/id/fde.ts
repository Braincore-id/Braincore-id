import type { FdeText } from "../types";

export const fde: FdeText = {
  seo: {
    title: "Forward Deployed Engineer (FDE) Indonesia | Braincore.id",
    description: "Forward Deployed Engineer Braincore bekerja bersama tim Anda untuk membangun software, mengintegrasikan AI, dan mendampingi rilis. Diskusikan proyek FDE Anda.",
    robots: "index, follow, max-image-preview:large",
    canonical: "https://braincore.id/fde",
    og: {
      type: "website",
      locale: "id_ID",
      site_name: "Braincore.id",
      url: "https://braincore.id/fde",
      title: "Forward Deployed Engineer (FDE) Indonesia | Braincore.id",
      description: "Forward Deployed Engineer Braincore bekerja bersama tim Anda untuk membangun software, mengintegrasikan AI, dan mendampingi rilis. Diskusikan proyek FDE Anda.",
      image: "https://braincore.id/static/images/banner_fde.webp",
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Forward Deployed Engineer Braincore untuk tim Anda",
    },
    twitter: {
      card: "summary_large_image",
      image: "https://braincore.id/static/images/banner_fde.webp",
    },
  },
  service: {
    name: "Forward Deployed Engineer (FDE) Braincore",
    serviceType: ["Forward Deployed Engineer", "Implementasi AI", "Software Engineering"],
    description: "Forward Deployed Engineer Braincore bekerja bersama tim klien untuk membangun software, mengintegrasikan AI ke alur kerja, dan mendampingi rilis.",
    country: "Indonesia",
  },
  breadcrumb: [{ label: "Layanan", href: "/#services" }],
  whatsapp: "https://api.whatsapp.com/send?phone=6281299851170&text=Halo%20Braincore%2C%20saya%20ingin%20mendiskusikan%20proyek%20Forward%20Deployed%20Engineering%20%28FDE%29.",
  hero: {
    title: "Forward Deployed Engineering",
    lead: "Bangun software dan AI yang siap dipakai tim Anda.",
    text: "Engineer Braincore bekerja langsung bersama tim Anda untuk memahami alur kerja, membangun solusi, dan merilisnya ke sistem yang Anda gunakan.",
    cta: "Diskusikan proyek",
  },
  offers: {
    title: "Apa yang bisa kami bangun?",
    intro: "Bawa alur kerja yang ingin diperbaiki, prototipe yang perlu dirilis, atau sistem yang perlu disambungkan.",
    compare: { text: "Belum yakin perlu engineer di dalam tim atau cukup konsultasi?", link: { label: "Bandingkan layanan konsultan AI kami", href: "/#kebutuhan" } },
    items: [
      {
        title: "Implementasi AI",
        text: "Integrasikan model, asisten AI, atau pemrosesan dokumen ke aplikasi dan data yang sudah dipakai tim Anda.",
        items: ["Asisten yang mencari jawaban dari dokumen internal.", "Otomatisasi ekstraksi dan pemeriksaan data dari dokumen.", "Pengujian keluaran model sebelum masuk ke alur kerja produksi."],
      },
      {
        title: "Software engineering",
        text: "Bangun aplikasi untuk kebutuhan operasional atau kembangkan sistem yang sudah berjalan bersama tim Anda.",
        items: ["Aplikasi web, dashboard, dan alat kerja internal.", "Backend, API, dan integrasi data antarsistem.", "Otomatisasi proses manual dan pengembangan fitur produk."],
      },
    ],
  },
  workflow: {
    title: "Cara kami bekerja bersama tim Anda",
    text: "Tim Braincore ikut membangun solusi, mengujinya bersama pengguna, dan mendampingi rilis.",
    steps: [
      { title: "Pilih prioritas", text: "Petakan alur kerja, sistem yang terlibat, dan hasil yang ingin dicapai." },
      { title: "Bangun versi awal", text: "Kerjakan bagian yang paling berguna dan hubungkan ke data atau aplikasi yang relevan." },
      { title: "Uji dan rilis", text: "Uji bersama pengguna, perbaiki masalah yang muncul, lalu rilis ke lingkungan yang disepakati." },
      { title: "Serah terima", text: "Dokumentasikan cara menjalankan dan merawat sistem untuk tim yang akan mengelolanya." },
    ],
  },
  projects: {
    title: "Contoh proyek Braincore",
    items: [
      { href: "/portfolio/water-meter-dashboard", title: "Water Meter Dashboard", image: "portfolio_water_meter.webp", alt: "Tampilan pembacaan meter air pada Water Meter Dashboard", text: "Dashboard untuk memantau penggunaan air melalui pembacaan meter." },
      { href: "/portfolio/travens-ai", title: "Travens AI", image: "portfolio_travens_ai.webp", alt: "Tampilan aplikasi dan pilihan fitur Travens AI", text: "Aplikasi dengan berbagai fitur AI untuk kebutuhan di bidang pariwisata." },
    ],
  },
  faq: {
    title: "Pertanyaan umum",
    items: [
      { q: "Apa itu Forward Deployed Engineering?", a: "Forward Deployed Engineering (FDE) adalah cara kerja ketika engineer membangun solusi bersama tim pengguna, dari memahami masalah hingga mengintegrasikan dan merilis sistem. Braincore menerapkannya pada proyek AI dan software engineering." },
      { q: "Bisakah Braincore melanjutkan sistem yang sudah ada?", a: "Bisa. Saat diskusi awal, kami meninjau aplikasi, API, atau prototipe yang sudah ada untuk menentukan bagian yang bisa dipakai kembali dan integrasi yang diperlukan." },
      { q: "Bagaimana ruang lingkup dan biaya proyek ditentukan?", a: "Kami membahas tujuan, kondisi sistem saat ini, dan hasil yang ingin dicapai. Pembahasan itu menjadi dasar untuk menentukan ruang lingkup dan estimasi biaya proyek." },
    ],
  },
  cta: {
    title: "Apa yang ingin Anda bangun?",
    text: "Ceritakan sistem yang Anda pakai dan alur kerja yang ingin diperbaiki. Kita bahas langkah pertama yang bisa dikerjakan.",
  },
  related: {
    title: "Layanan terkait dari Algo Network",
    units: {
      orvix: "Akses model AI lewat API untuk aplikasi yang sedang Anda bangun.",
      omniflow: "ERP modular untuk proses operasional seperti HR, penjualan, dan inventaris.",
      revolta: "Bantuan mengelola server, cloud, dan backup setelah aplikasi dirilis.",
    },
  },
};
