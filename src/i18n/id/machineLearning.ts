import type { ServiceText } from "../types";

export const machineLearning: ServiceText = {
  seo: {
    title: "Jasa Machine Learning & Data Science | Braincore.id",
    metaTitle: "Jasa Machine Learning & Data Science | Braincore.id",
    description: "Jasa pembuatan program dan mentoring proyek machine learning dan data science oleh tim berpengalaman, untuk tugas, riset, hingga proyek bisnis.",
    robots: "index, follow",
    keywords: "Proyek Data science, Machine Learning, Computer Vision, Natural Language Processing, Konsultasi Proyek AI",
    canonical: "https://braincore.id/jasa-machine-learning",
    og: {
      type: "website",
      url: "https://braincore.id/jasa-machine-learning",
      title: "Jasa Machine Learning & Data Science | Braincore.id",
      description: "Jasa pembuatan program dan mentoring proyek machine learning dan data science oleh tim berpengalaman, untuk tugas, riset, hingga proyek bisnis.",
      image: "https://braincore.id/static/images/banner_ml_jasa.webp",
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Jasa machine learning dan data science Braincore",
    },
    twitter: {
      card: "summary_large_image",
      url: "https://braincore.id/jasa-machine-learning",
      title: "Jasa Machine Learning & Data Science | Braincore.id",
      description: "Jasa pembuatan program dan mentoring proyek machine learning dan data science oleh tim berpengalaman, untuk tugas, riset, hingga proyek bisnis.",
      image: "https://braincore.id/static/images/banner_ml_jasa.webp",
    },
  },
  faq: [
    { q: "Apa saja yang ditawarkan dalam jasa machine learning Braincore?", a: "Braincore menawarkan pembuatan model machine learning, deployment, dan pengerjaan proyek khusus." },
    { q: "Apakah Braincore bisa membantu deployment model?", a: "Ya. Deployment tersedia sebagai salah satu opsi layanan di halaman jasa machine learning." },
    { q: "Bagaimana cara memulai proyek machine learning?", a: "Hubungi tim Braincore untuk menjelaskan proyek dan mendiskusikan kebutuhan machine learning Anda." },
    { q: "Bisakah saya mengajukan proyek machine learning dengan kebutuhan khusus?", a: "Bisa. Pilih opsi Custom Project untuk membahas pekerjaan yang sesuai dengan kebutuhan proyek Anda." },
  ],
  hero: {
    title: "Jasa Machine Learning",
    lead: "Braincore.id menyediakan jasa pengembangan model machine learning dan deployment. Tim Braincore juga menerima proyek machine learning dengan kebutuhan khusus.",
    subtitle: "Jasa Bantuan Pembuatan Program & Mentoring Proyek Machine Learning dan Data Science",
    cta: { href: "#skills", label: "Mulai Cari Tahu" },
  },
  intro: {
    title: "Jasa Machine Learning",
    text: "Serahkan proyek Machine Learning Anda kepada Braincore",
    statement: "Sebutkan tugas Anda, kami akan membantu sebagai teman yang selalu siap.",
    body: "Braincore.id siap mengerjakan proyek Machine Learning Anda. Dikerjakan oleh tim ahli yang berpengalaman, kami menyediakan jasa pengerjaan proyek Machine Learning yang akan membantu Anda. Konsultasikan sekarang dan rasakan manfaat dari Machine Learning untuk pekerjaan Anda",
  },
  steps: [
    { title: "Hubungi Tim Kami", text: "Ceritakan proyek Anda dan atur jadwal konsultasi bersama kami" },
    { title: "Pengerjaan Model", text: "Proses pengerjaan proyek Machine Learning Anda" },
    { title: "Konsultasi dan Revisi", text: "Sesi konsultasi dan revisi serta penjelasan terkait proyek Machine Learning jika diperlukan" },
  ],
  pricing: {
    text: "Harga terjangkau dengan isi paket yang jelas, dari pembuatan model sampai deployment.",
    plans: [
      {
        name: "Pembuatan Model Machine Learning",
        price: { amount: "1.000.000", unit: "per proyek" },
        features: [
          "Model dibuat sesuai kebutuhan proyek Anda",
          "Dikerjakan bersama AI Consultant berpengalaman",
          "Pertanyaan dibalas maksimal 24 jam",
          "Kode di Jupyter Notebook / Google Colab",
          "File model",
        ],
        cta: { label: "Pilih Paket Ini", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Halo, dengan Admin Braincore.id? Saya ingin dibuatkan model Machine Learning", newTab: true },
      },
      {
        name: "Deployment",
        price: { amount: "1.500.000", unit: "per aplikasi" },
        features: [
          "Aplikasi web dengan framework Flask",
          "Terpasang di server dan custom domain",
          "Bebas konsultasi",
          "Saran dan best practice untuk deployment",
          "Diajarkan langkah demi langkah",
        ],
        cta: { label: "Pilih Paket Ini", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Halo, dengan Admin Braincore.id? Saya ingin konsultasi perihal proyek AI saya via Video Conference.", newTab: true },
        featured: true,
      },
      {
        name: "Custom Project",
        price: { label: "Harga Spesial", unit: "hubungi tim kami" },
        features: [
          "Rancang bangun sistem AI",
          "Dokumentasi proyek",
          "Pembuatan arsitektur aplikasi",
          "Diajarkan cara ngodingnya",
          "Pengerjaan deployment ke Cloud",
          "Revisi minor 3x",
        ],
        cta: { label: "Hubungi Tim Kami", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Halo, dengan Admin Braincore.id? Saya ingin konsultasi perihal custom project AI milik saya.", newTab: true },
      },
    ],
    note: { title: "Kebutuhan Anda di luar paket?", text: "Ceritakan data, tujuan, dan tenggatnya lewat Custom Project. Cakupan, jumlah revisi, dan harganya kami sepakati dulu sebelum pengerjaan dimulai." },
  },
};
