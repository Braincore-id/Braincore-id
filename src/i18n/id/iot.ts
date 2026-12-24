import type { ServiceText } from "../types";

export const iot: ServiceText = {
  seo: {
    title: "Jasa Pengembangan IoT (Internet of Things) | Braincore.id",
    metaTitle: "Jasa Pengembangan IoT (Internet of Things) | Braincore.id",
    description: "Jasa pembuatan program, sistem, dan aplikasi berbasis IoT (Internet of Things) untuk pelajar, pekerja profesional, hingga kebutuhan skala industri.",
    robots: "index, follow",
    keywords: "Proyek IoT (Internet of Things), Konsultasi Proyek IoT",
    canonical: "https://braincore.id/jasa-pengembangan-iot",
    og: {
      type: "website",
      url: "https://braincore.id/jasa-pengembangan-iot",
      title: "Jasa Pengembangan IoT (Internet of Things) | Braincore.id",
      description: "Jasa pembuatan program, sistem, dan aplikasi berbasis IoT (Internet of Things) untuk pelajar, pekerja profesional, hingga kebutuhan skala industri.",
      image: "https://braincore.id/static/images/banner_iot.webp",
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Jasa pengembangan Internet of Things Braincore",
    },
    twitter: {
      card: "summary_large_image",
      url: "https://braincore.id/jasa-pengembangan-iot",
      title: "Jasa Pengembangan IoT (Internet of Things) | Braincore.id",
      description: "Jasa pembuatan program, sistem, dan aplikasi berbasis IoT (Internet of Things) untuk pelajar, pekerja profesional, hingga kebutuhan skala industri.",
      image: "https://braincore.id/static/images/banner_iot.webp",
    },
  },
  faq: [
    { q: "Apa saja layanan IoT yang disediakan Braincore?", a: "Braincore menyediakan perakitan perangkat IoT, pemeliharaan perangkat IoT, dan pengerjaan proyek khusus." },
    { q: "Apakah Braincore bisa membantu merakit perangkat IoT?", a: "Ya. Perakitan perangkat IoT tersedia sebagai salah satu layanan pengembangan IoT." },
    { q: "Apakah Braincore menyediakan pemeliharaan perangkat IoT?", a: "Ya. Pemeliharaan perangkat IoT tersedia sebagai opsi layanan yang tercantum di halaman ini." },
    { q: "Bagaimana jika proyek IoT saya membutuhkan pengerjaan khusus?", a: "Anda dapat menghubungi tim Braincore dan membahas kebutuhan Anda melalui opsi Custom Project." },
  ],
  hero: {
    title: "Jasa Pengembangan IoT",
    lead: "Braincore.id menyediakan jasa pengembangan Internet of Things (IoT), termasuk perakitan dan pemeliharaan perangkat. Braincore juga menerima proyek IoT dengan kebutuhan khusus.",
    subtitle: "Jasa Pembuatan Program, Sistem, dan Aplikasi Berbasis IoT (Internet of Things)",
    cta: { href: "#skills", label: "Mulai Cari Tahu" },
  },
  intro: {
    title: "Jasa Pengembangan IoT",
    text: "Transformasikan bisnis Anda melalui Jasa Pengembangan IoT yang inovatif dan handal untuk menciptakan solusi terhubung yang memaksimalkan efisiensi dan pertumbuhan",
    statement: "Sebutkan tugas Anda, kami akan membantu sebagai teman yang selalu siap.",
    body: "Bersiaplah untuk menghadapi revolusi konektivitas dengan Braincore.id sebagai mitra pengembangan IoT Anda. Dengan tim ahli berbakat kami yang dipimpin oleh inovasi, kami menawarkan layanan unggulan dalam mengembangkan solusi IoT yang melampaui batas-batas konvensional.",
  },
  steps: [
    { title: "Hubungi Tim Kami", text: "Ceritakan proyek Anda dan atur jadwal konsultasi bersama kami" },
    { title: "Pengerjaan Proyek IoT", text: "Proses pengerjaan proyek IoT Anda bersama dengan tim dari Braincore" },
    { title: "Konsultasi dan Revisi", text: "Sesi konsultasi dan revisi serta penjelasan terkait proyek IoT jika diperlukan" },
  ],
  pricing: {
    text: "Harga terjangkau dengan isi paket yang jelas, dari perakitan perangkat sampai pemeliharaan.",
    plans: [
      {
        name: "Perakitan Perangkat IoT",
        price: { amount: "1.000.000", unit: "per proyek" },
        features: [
          "Prototipe dirakit sesuai kebutuhan proyek Anda",
          "Dikerjakan bersama IoT Consultant berpengalaman",
          "Pertanyaan dibalas maksimal 24 jam",
          "Kode Arduino/ESP",
          "File skematik",
        ],
        cta: { label: "Pilih Paket Ini", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Halo, dengan Admin Braincore.id? Saya ingin dibuatkan prototipe perangkat IoT", newTab: true },
      },
      {
        name: "Pemeliharaan Perangkat IoT",
        price: { amount: "2.500.000", unit: "per proyek" },
        features: [
          "Rancangan kelistrikan",
          "Integrasi dengan aplikasi yang sudah ada, server, dan custom domain",
          "Bebas konsultasi",
          "Saran mitigasi risiko dan best practice instalasi",
          "Diajarkan langkah demi langkah",
        ],
        cta: { label: "Pilih Paket Ini", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Halo, dengan Admin Braincore.id? Saya ingin konsultasi perihal proyek IoT saya via Video Conference.", newTab: true },
        featured: true,
      },
      {
        name: "Custom Project",
        price: { label: "Harga Spesial", unit: "hubungi tim kami" },
        features: [
          "Rancang bangun sistem IoT",
          "Dokumentasi proyek",
          "Pembuatan arsitektur aplikasi dan perangkat IoT",
          "Diajarkan cara ngodingnya",
          "Pengerjaan deployment ke Cloud Server",
          "Disesuaikan dengan kebutuhan",
        ],
        cta: { label: "Hubungi Tim Kami", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Halo, dengan Admin Braincore.id? Saya ingin konsultasi perihal custom project IoT milik saya.", newTab: true },
      },
    ],
    note: { title: "Kebutuhan Anda di luar paket?", text: "Ceritakan perangkat, lokasi, dan tujuannya lewat Custom Project. Cakupan dan harganya kami sepakati dulu sebelum pengerjaan dimulai." },
  },
};
