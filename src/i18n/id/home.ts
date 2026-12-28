import { photo } from "../../data/home";
import type { HomeText } from "../types";

const title = "Konsultan AI & Jasa Machine Learning Indonesia | Braincore";
const description = "Konsultan AI dan jasa machine learning Indonesia. Tim Braincore membantu bisnis dan institusi merancang, membangun, dan menjalankan proyek AI.";

export const home: HomeText = {
  seo: {
    title,
    metaTitle: title,
    description,
    robots: "index, follow",
    keywords: "Proyek Data science, Machine Learning, Computer Vision, Natural Language Processing, Konsultasi Proyek AI",
    canonical: "https://braincore.id/",
    og: {
      type: "website",
      url: "https://braincore.id/",
      title,
      description,
      image: "https://braincore.id/static/images/banner.webp",
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Jasa konsultasi dan pengerjaan proyek AI Braincore",
    },
    twitter: {
      card: "summary_large_image",
      url: "https://braincore.id/",
      title,
      description,
      image: "https://braincore.id/static/images/banner.webp",
    },
  },
  hero: {
    title: "Konsultan AI Indonesia untuk Bisnis dan Riset",
    lead: "Kami membantu bisnis dan institusi merancang, membangun, dan menjalankan sistem AI, machine learning, dan IoT sampai dipakai oleh timnya.",
    cta: { label: "Diskusikan proyek", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Halo, dengan Admin Braincore.id? Saya ingin mendiskusikan proyek AI untuk perusahaan/institusi saya." },
    secondary: { label: "Lihat portfolio", href: "#portfolio" },
  },
  proof: {
    title: "Rekam jejak Braincore",
    papers: { label: "publikasi ilmiah", note: "Jurnal nasional dan konferensi IEEE" },
    clients: { label: "klien dan mitra", note: "Kampus, instansi pemerintah, dan perusahaan" },
  },
  about: {
    kicker: "Tentang Braincore.id",
    background: "Latar Belakang",
    paragraphs: [
      "Braincore.id dibentuk karena kami sadar bahwa implementasi teknologi kecerdasan buatan di Indonesia masih sangat minim meskipun hampir semua orang menggunakan gadget seperti handphone.",
      "Braincore.id hadir untuk menawarkan solusi berupa jasa konsultasi dan pengerjaan proyek berbasis kecerdasan buatan dalam berbagai bidang khususnya pada bidang edukasi.",
    ],
    vision: "Visi kami adalah mempersiapkan masyarakat memasuki era revolusi industri digital dan mengenalkan teknologi kecerdasan buatan kepada masyarakat luas. Misi kami adalah:",
    missions: [
      "Membuat produk kecerdasan buatan dengan rasa tanggung jawab yang mampu bersaing di dunia teknologi.",
      "Mengedukasi masyarakat tentang penggunaan teknologi kecerdasan buatan dalam kehidupan sehari-hari.",
    ],
  },
  services: {
    title: "Layanan",
    text: "Mulai dari salah satu dari tiga layanan ini. Daftar lengkapnya ada di bawah.",
    offers: [
      { title: "Konsultasi AI", text: "Bahas masalah, data, dan rencana kerja sebelum Anda mengeluarkan biaya pengembangan. Mulai gratis lewat chat.", href: "/consultation" },
      { title: "Pembuatan sistem AI", text: "Model machine learning, computer vision, dan NLP, dari pengolahan data sampai terpasang di server.", href: "/jasa-machine-learning" },
      { title: "Pengembangan IoT", text: "Perakitan perangkat, program, dan pemeliharaan yang terhubung ke aplikasi Anda.", href: "/jasa-pengembangan-iot" },
    ],
    doors: [
      { title: "Butuh engineer di dalam tim Anda?", text: "Forward Deployed Engineer kami bekerja bersama tim Anda sampai software dan AI-nya siap dipakai.", href: "/fde", label: "Forward Deployed Engineering" },
      { title: "Pelajar atau individu?", text: "Sesi video Rp150.000, maksimal 2 jam. Anda dapat kode, catatan ringkas, dan rekamannya.", href: "/consultation#pricing", label: "Lihat paket sesi" },
    ],
    all: (count) => `Lihat semua ${count} layanan`,
    groups: [
      {
        label: "Data dan statistik",
        page: { href: "/jasa-machine-learning", label: "Jasa Machine Learning" },
        items: [
          { name: "Classification", text: "Klasifikasi data menggunakan beberapa teknik pembelajaran mesin" },
          { name: "Forecasting", text: "Analisis data deret waktu menggunakan metode ARIMA" },
          { name: "Clustering", text: "Klasterisasi data numerik dan kategorik dengan beberapa metode Clustering" },
          { name: "Data Mining", text: "Proses data collection untuk pemodelan machine learning" },
          { name: "Statistika", text: "Pengolahan data untuk berbagai keperluan analisis dengan pendekatan Statistika" },
        ],
      },
      {
        label: "Computer vision",
        items: [
          { name: "Face Recognition", text: "Sistem deteksi wajah untuk berbagai keperluan" },
          { name: "Objects Counting", text: "Algoritma penghitung jumlah objek" },
          { name: "Optical Character Recognition", text: "Ekstraksi dokumen berupa KTP, Curriculum Vitae, dll" },
          { name: "Object Detection", text: "Deteksi objek dengan arsitektur Deep Learning" },
          { name: "Image Classification", text: "Klasifikasi gambar menggunakan data yang sudah disediakan" },
        ],
      },
      {
        label: "Bahasa",
        items: [
          { name: "Text Mining", text: "Pengumpulan data corpus untuk keperluan penelitian di bidang NLP" },
          { name: "Natural Language Processing", text: "Sistem pembelajaran mesin dengan pendekatan linguistik" },
        ],
      },
      {
        label: "IoT dan perangkat",
        page: { href: "/jasa-pengembangan-iot", label: "Jasa Pengembangan IoT" },
        items: [
          { name: "Embedded System", text: "Pembuatan sistem tertanam dengan Arduino dan Raspberry Pi" },
          { name: "Internet of Things", text: "Pengembangan alat dan program berbasis IoT" },
          { name: "Robotika", text: "Rancang bangun sistem robot untuk berbagai keperluan" },
        ],
      },
      {
        label: "Perangkat lunak dan pelatihan",
        items: [
          { name: "Software Engineering", text: "Rancang bangun sistem perangkat lunak" },
          { name: "Bootcamp", text: "Belajar coding secara intensif selama 4 minggu" },
          { name: "Blockchain", text: "Implementasi smart contract dalam berbagai studi kasus" },
        ],
      },
    ],
  },
  needs: {
    title: "Konsultan AI untuk kebutuhan yang berbeda",
    text: "Cari kondisi yang paling mirip dengan tim Anda, lalu mulai dari layanan yang disarankan.",
    items: [
      { who: "Startup dan tim produk", need: "Prototipe AI sudah jalan di laptop, tetapi belum tersambung ke aplikasi dan data pengguna.", service: "Engineer kami bekerja bersama tim Anda sampai fitur itu dirilis.", link: { label: "Forward Deployed Engineer", href: "/fde" } },
      { who: "Perusahaan dan instansi", need: "Ada pekerjaan berulang yang masih dibaca, dihitung, atau diperiksa manual dari foto dan dokumen.", service: "Proyek computer vision, machine learning, atau NLP dengan cakupan yang disepakati di awal.", link: { label: "Jasa Machine Learning", href: "/jasa-machine-learning" } },
      { who: "Operasional dan lapangan", need: "Data harus diambil dari alat, sensor, atau lokasi yang belum terhubung ke sistem.", service: "Perakitan perangkat, program, dan pemeliharaannya.", link: { label: "Jasa Pengembangan IoT", href: "/jasa-pengembangan-iot" } },
      { who: "Kampus dan tim riset", need: "Metode perlu diuji dan hasilnya harus bisa dipertanggungjawabkan di depan penguji atau reviewer.", service: "Riset bersama, dengan daftar publikasi yang bisa Anda periksa.", link: { label: "Publikasi Braincore", href: "/publication" } },
      { who: "UMKM dan individu", need: "Baru ingin tahu apakah masalahnya cocok diselesaikan dengan AI.", service: "Mulai dari konsultasi lewat chat, gratis.", link: { label: "Pilihan konsultasi", href: "/consultation" } },
    ],
  },
  guide: {
    title: "Panduan memilih konsultan AI untuk bisnis",
    text: "Bawa lima pertanyaan ini ke setiap calon konsultan, termasuk ke kami.",
    criteria: [
      { title: "Di mana data disimpan dan model dijalankan?", text: "Server sendiri memberi kendali atas data, tetapi Anda yang merawat perangkatnya. Cloud lebih cepat disiapkan, tetapi data keluar dari jaringan perusahaan. Tentukan data mana yang boleh keluar sebelum membahas model." },
      { title: "Bagaimana akurasinya diukur?", text: "Minta pengujian memakai contoh dari pekerjaan Anda yang tidak dipakai saat melatih model. Sepakati juga kesalahan mana yang paling merugikan, karena satu angka akurasi bisa menutupi kesalahan yang mahal." },
      { title: "Apa yang terjadi setelah demo?", text: "Demo yang bagus belum tentu siap dipakai. Tanyakan cara memasangnya di sistem Anda, apa yang tampil saat model ragu, dan siapa yang memperbaikinya ketika bentuk data berubah." },
      { title: "Siapa pemilik kode, model, dan data latih?", text: "Tulis di perjanjian apa saja yang diserahkan: kode sumber, file model, data yang sudah dilabeli, dan dokumentasi cara menjalankannya." },
      { title: "Bukti kerja apa yang bisa diperiksa?", text: "Minta contoh yang masalahnya mirip dengan milik Anda. Dari kami, Anda bisa mulai dari portfolio dan publikasi di halaman ini." },
    ],
    article: { label: "Baca panduan lengkapnya", href: "/blog/cara-memilih-konsultan-ai" },
  },
  algoNetwork: {
    title: "Jelajahi unit Algo Network",
    units: {
      orvix: "Hubungkan aplikasi Anda ke berbagai model AI lewat satu API.",
      omniflow: "Kelola HR, penjualan, stok, dan akuntansi lewat ERP modular.",
      revolta: "Serahkan pengelolaan jaringan, server, dan backup ke tim IT.",
      bizzagi: "Jalankan iklan, optimasi SEO, produksi konten, dan pemasaran marketplace.",
      megalogic: "Bangun website atau aplikasi web dan mobile sesuai kebutuhan bisnis.",
      ironline: "Uji keamanan aplikasi, pantau ancaman, dan siapkan kepatuhan ISO 27001.",
    },
  },
  portfolio: { title: "Portfolio", rename: {} },
  papers: { title: "Publikasi terbaru", all: "Semua publikasi" },
  technology: {
    title: "Teknologi",
    text: "Braincore.id fokus menggunakan teknologi terbaru dalam melakukan rancang bangun sistem cerdas, berikut adalah teknologi yang kami gunakan.",
  },
  consultation: {
    title: "Belum menemukan yang Anda cari?",
    text: "Ceritakan proyek yang ingin dikerjakan, lalu kita bahas bersama.",
    cta: "Konsultasi di sini",
  },
  achievements: {
    title: "Prestasi",
    text: "Beberapa prestasi yang sudah ditorehkan oleh Braincore dalam berbagai ajang kompetisi teknologi",
    items: [
      { title: "AI Creation - Braincore", category: "Kompetisi", image: photo("ai_creation.webp", 1600, 901, "AI Creation Batch 1 - Tahseen.id"), source: "https://www.instagram.com/p/CYboEJthwSC" },
      { title: "Compfest 14 AIC", category: "Kompetisi", image: photo("compfest.webp", 957, 681, "Fasilkom UI Compfest AI Innovation Challenge"), source: "https://web.archive.org/web/20240618101834/https://ittelkom-pwt.ac.id/ikuti-ui-comfest-14-tim-braincore-berhasil-raih-predikat-honorable-mention" },
      { title: "AI Creation - Braincore", category: "Kompetisi", image: photo("ai_creation_1.webp", 2048, 1536, "AI Creation Batch 1 - Braincore.id"), source: "https://www.instagram.com/p/CYboEJthwSC" },
      { title: "Stuntrack - ITTS", category: "Pendampingan Kompetisi", image: photo("stuntrack.webp", 1600, 1198, "Stuntrack IT Telkom Surabaya"), source: "https://web.archive.org/web/20231130100245/https://ittelkom-sby.ac.id/enam-mahasiswa-ittelkom-surabaya-raih-pendanaan-proyek-dan-kolaborasi-strategis-dengan-plan-indonesia" },
      { title: "SCOPPI - BAPPEDA Sukabumi", category: "Software AI", image: photo("scoppi-bappenas.webp", 1600, 1200, "SCOPPI di BAPPENAS"), source: "https://jurnalsukabumi.com/2023/07/05/sosialisasi-program-scoppi-bappeda-kota-sukabumi-tampung-usulan-masyarakat/" },
      { title: "Dinkes DKI Jakarta", category: "Software AI", image: photo("dinkes.webp", 1600, 1200, "Dinkes DKI Jakarta") },
      { title: "BAPPEDA Sukabumi", category: "Software AI", image: photo("bappeda.webp", 900, 1063, "BAPEDDA Sukabumi - SCOPPI"), source: "https://jurnalsukabumi.com/2023/07/05/sosialisasi-program-scoppi-bappeda-kota-sukabumi-tampung-usulan-masyarakat/" },
      { title: "Big Data Challenge", category: "Kompetisi", image: photo("bdc.webp", 768, 1024, "Big Data Challenge"), source: "https://timesindonesia.co.id/indonesia-positif/465966/ub-malang-berhasil-menang-dua-kategori-di-satria-data-2023" },
      { title: "Jatim Developer Day", category: "Acara Tahunan", image: photo("jdd.webp", 1280, 960, "Jatim Developer Day") },
      { title: "Workshop Big Data Analytics POLTEKAD", category: "Workshop Teknis", image: photo("poltekad.webp", 1600, 1200, "Workshop Big Data Analytics POLTEKAD"), source: "https://www.instagram.com/poltekad_official/p/DCAu1g4zTj5" },
    ],
  },
  team: {
    title: "Tim",
    text: "Dalam perkembangan Braincore.id, ada tim hebat yang berisikan orang-orang luar biasa yang ahli di bidangnya masing-masing dan saling bekerja sama dalam pengembangan Braincore.id",
    interests: "Bidang minat:",
    members: [
      {
        name: "Eric Julianto",
        role: "Research Analyst",
        interests: "Artificial Intelligence, Blockchain, Internet of Things",
        photo: { src: "/static/images/team/eric.webp", width: 400, height: 400, alt: "Eric Julianto" },
        crop: 1.42,
        links: [
          { label: "Twitter", href: "https://twitter.com/algonacci" },
          { label: "Situs web", href: "https://algonacci.github.io/" },
          { label: "Instagram", href: "https://instagram.com/eric.juliantooo" },
        ],
      },
      {
        name: "Alfizdiana Sholikhah",
        role: "Project Manager",
        interests: "Project Management, Business Development, DevOps",
        photo: { src: "/static/images/team/apis.webp", width: 896, height: 896, alt: "Apis Alfizdiana" },
        links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/alfizdiana-sholikhah-7a06a3222/" }],
      },
      {
        name: "Safrizal Ardana Ardiyansa",
        role: "Research Analyst",
        interests: "Artificial Intelligence, Data Analytics, Computer Vision",
        photo: { src: "/static/images/team/safrizal.webp", width: 1200, height: 1222, alt: "Safrizal Ardana Ardiyansa" },
        links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/safrizal" }],
      },
      {
        name: "Dian Alhusari",
        role: "Data Scientist",
        interests: "Artificial Intelligence, Data Analytics, Machine Learning",
        photo: { src: "/static/images/team/dian.webp", width: 768, height: 773, alt: "Dian Alhusari" },
        links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/dianalhusari" }],
      },
    ],
  },
  media: { title: "Diliput oleh", text: "Braincore telah beberapa kali diliput oleh media berikut ini" },
  faq: {
    title: "Pertanyaan Umum",
    text: "Kumpulan pertanyaan yang sering ditanyakan",
    items: [
      {
        q: "Berapa lama uji coba (POC) proyek AI?",
        a: "Tergantung kesiapan data dan cara hasilnya diuji. Setelah melihat contoh data Anda, kami memberi perkiraan terpisah untuk pemeriksaan data, pembuatan model, pengujian, dan penerapan. Proyek dengan data yang rapi dan satu keputusan yang jelas biasanya lebih cepat dinilai.",
      },
      {
        q: "Bagaimana keamanan data perusahaan saat konsultasi?",
        a: "Untuk pembicaraan awal, cukup kirim contoh data yang sudah disamarkan atau data buatan. Kalau proyek berlanjut, kita sepakati dulu data apa yang diperlukan, siapa yang boleh mengaksesnya, dan di lingkungan mana sistem akan dijalankan.",
      },
      {
        q: "Bisakah AI dihubungkan ke sistem internal yang sudah ada?",
        a: "Bisa. Kami meninjau aplikasi, API, atau prototipe yang ada untuk menentukan bagian yang bisa dipakai kembali dan integrasi yang diperlukan. Untuk pekerjaan yang membutuhkan engineer di dalam tim Anda, tersedia layanan Forward Deployed Engineer.",
      },
      {
        q: "Berapa biaya konsultan AI di Braincore?",
        a: "Konsultasi lewat chat gratis. Sesi video untuk pelajar dan individu Rp150.000 per sesi. Pembuatan model machine learning Rp1.000.000 per proyek dan deployment Rp1.500.000 per aplikasi. Proyek khusus perusahaan dihitung setelah cakupannya disepakati.",
      },
      {
        q: "Apa saja layanan yang ditawarkan oleh Braincore?",
        a: "Braincore menyediakan layanan konsultasi AI, pelatihan AI, dan jasa machine learning. Kami fokus pada tiga aspek, yaitu computer vision, natural language processing, dan ML deployment.",
      },
      {
        q: "Siapa yang dapat menggunakan layanan Braincore?",
        a: "Layanan Braincore dapat digunakan oleh berbagai jenis bisnis atau organisasi, baik yang sudah mempunyai pengalaman dalam penggunaan teknologi AI maupun yang masih awam. Kami siap membantu mengembangkan potensi AI pada bisnis Anda.",
      },
      {
        q: "Apa manfaat dari pelatihan AI yang disediakan oleh Braincore?",
        a: "Pelatihan AI yang disediakan oleh Braincore dapat membantu meningkatkan kemampuan dan pengetahuan karyawan atau tim Anda dalam penggunaan teknologi AI, sehingga dapat memberikan kontribusi yang lebih besar terhadap perkembangan bisnis Anda.",
      },
    ],
  },
  blog: { title: "Blog", text: "Tulisan dari Blog Braincore", all: "Semua tulisan" },
  contact: {
    title: "Kontak",
    text: "Ada yang ingin disampaikan atau ditanyakan? Silakan isi form di bawah ini.",
    location: "Alamat",
    email: "Email",
    call: "WhatsApp",
    whatsapp: "https://api.whatsapp.com/send?phone=6281299851170&text=Halo, dengan Admin Braincore.id? Saya ingin konsultasi perihal proyek AI saya.",
    mapTitle: "Peta lokasi Braincore",
    form: { name: "Nama", email: "Email", subject: "Subjek", message: "Pesan", submit: "Kirim", trap: "Jangan isi kolom ini", privacy: "Data ini hanya kami pakai untuk membalas pesan Anda.", privacyLink: "Kebijakan privasi" },
  },
};
