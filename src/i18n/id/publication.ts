import type { PublicationText } from "../types";

export const publication: PublicationText = {
  seo: {
    title: "Braincore.id - Publication & Research",
    metaTitle: "Braincore Publication & Research",
    description: "Temukan publikasi dan riset terapan tim Braincore di bidang computer vision, NLP, information retrieval, dan machine learning.",
    robots: "index, follow",
    keywords: "Publikasi AI, riset AI Indonesia, paper machine learning, paper computer vision, RnD Braincore, publication Braincore",
    canonical: "https://braincore.id/publication",
    og: {
      type: "website",
      url: "https://braincore.id/publication",
      title: "Braincore Publication & Research",
      description: "Temukan publikasi dan riset terapan tim Braincore di bidang computer vision, NLP, information retrieval, dan machine learning.",
      image: "https://braincore.id/static/images/banner_publication.webp",
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Publikasi dan riset Braincore",
    },
    twitter: {
      card: "summary_large_image",
      url: "https://braincore.id/publication",
      title: "Braincore Publication & Research",
      description: "Temukan publikasi dan riset terapan tim Braincore di bidang computer vision, NLP, information retrieval, dan machine learning.",
      image: "https://braincore.id/static/images/banner_publication.webp",
    },
  },
  page: {
    name: "Braincore Publication & Research",
    description: "Divisi Research and Development Braincore aktif mengembangkan riset terapan dan publikasi di area computer vision, NLP, information retrieval, dan machine learning.",
  },
  hero: {
    kicker: "Braincore Research & Development",
    title: "Riset yang jadi paper, bukan cuma prototype.",
    lead: "Divisi RnD Braincore mengubah eksperimen AI menjadi publikasi ilmiah yang bisa diakses akademisi, industri, dan komunitas.",
    list: "Lihat Publikasi",
    collaborate: "Kolaborasi Riset",
    whatsapp: "https://api.whatsapp.com/send?phone=6281299851170&text=Halo, saya ingin berdiskusi tentang kolaborasi riset dan publikasi bersama Braincore.",
  },
  signals: { kicker: "Research signals", title: "Area riset yang sudah kami publikasikan" },
  story: {
    title: "Kenapa kami serius dengan publikasi",
    paragraphs: [
      "Salah satu misi Braincore adalah mengedukasi masyarakat tentang pemanfaatan teknologi kecerdasan buatan. Publikasi ilmiah menjadi jalur konkret untuk mewujudkan misi tersebut — menuangkan hasil riset ke dalam paper yang bisa diakses oleh akademisi, mahasiswa, dan praktisi.",
      "Buat kami, menulis paper bukan sekadar dokumentasi akhir. Proses ini memaksa tim untuk merapikan asumsi, membandingkan baseline dengan jujur, dan menyampaikan temuan secara lebih akuntabel — skill yang langsung terpakai saat menjembatani kebutuhan partner, engineer, dan stakeholder."
    ],
    packagedTitle: "Yang biasanya kami kemas ke dalam publikasi",
    packaged: [
      "Formulasi problem dan objective metric yang tegas.",
      "Strategi kurasi data, labeling, dan quality control.",
      "Perbandingan baseline, eksperimen utama, dan ablation.",
      "Implikasi deployment, keterbatasan, dan peluang lanjutan.",
    ],
  },
  areas: {
    title: "Topik yang sering kami teliti",
    text: "Area publikasi kami tumbuh dari kebutuhan nyata yang paling sering muncul pada proyek AI dan analitik.",
    items: [
      { tag: "Visual intelligence", title: "Computer Vision", text: "Deteksi objek, klasifikasi citra medis, analisis ekspresi wajah, segmentasi, dan ekstraksi warna dominan untuk berbagai aplikasi industri dan riset." },
      { tag: "Language systems", title: "NLP & Information Retrieval", text: "Speech recognition, semantic search, hybrid retrieval (dense + sparse), dan multi-criteria re-ranking untuk koleksi dokumen kaya metadata." },
      { tag: "Decision support", title: "Machine Learning & Optimization", text: "Feature selection dengan metaheuristic, klasifikasi data medis, imputasi berbasis neural network, dan optimasi model untuk akurasi tinggi." },
      { tag: "Applied research", title: "Riset Lintas Domain", text: "Publikasi kami juga mencakup riset terapan di luar AI, seperti kebijakan publik dan administrasi pemerintahan, membuktikan fleksibilitas metodologi RnD Braincore." },
    ],
  },
  process: {
    title: "Dari ide sampai layak dipublikasikan",
    text: "Kami menjaga agar riset tidak liar. Setiap paper berangkat dari alur kerja yang disiplin dan bisa dipertanggungjawabkan.",
    steps: [
      { title: "Problem Framing", text: "Merumuskan pertanyaan riset, hipotesis, ruang lingkup, dan ukuran keberhasilan." },
      { title: "Data Curation", text: "Menyiapkan data, anotasi, split evaluasi, dan kontrol kualitas yang cukup ketat." },
      { title: "Experimentation", text: "Menjalankan baseline, model utama, ablation, serta analisis kesalahan untuk memperkuat argumen." },
      { title: "Writing & Review", text: "Merangkum metode, hasil, limitasi, dan implikasi menjadi naskah yang runtut dan dapat dibaca." },
      { title: "Diseminasi", text: "Mempublikasikan, mempresentasikan, dan menerjemahkan temuan ke format yang berguna bagi partner." },
    ],
  },
  list: {
    title: "Daftar Publikasi",
    text: "Kumpulan publikasi ilmiah dari tim Research & Development Braincore (2024–2026).",
    yearLabel: (year) => `Publikasi ${year}`,
    types: {},
    months: {},
  },
  cta: {
    title: "Bangun riset bersama Braincore",
    text: "Jika Anda sedang menyiapkan penelitian terapan, pilot project AI, atau kolaborasi publikasi, tim kami siap membantu dari perumusan problem sampai penyusunan insight yang layak dipresentasikan.",
    start: "Mulai Diskusi",
    portfolio: "Lihat Portfolio",
  },
};
