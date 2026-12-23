export interface PortfolioProject {
  slug: string;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  name: string;
  summary: string;
  category: string;
  client: string;
  date: string;
  link: { href: string; label: string; target?: string };
  slides: { src: string; width: string; height: string; loading?: "lazy"; decoding?: "async" }[];
  activeNav?: boolean;
}

// Order matches the sitemap.
export const portfolio: PortfolioProject[] = [
  {
    slug: "face-recognition-attendance-system",
    title: "Portfolio Braincore - Face Recognition Attendance System",
    description: "Portfolio Braincore: sistem presensi dengan Face Recognition untuk Travens Hotel, di kategori Computer Vision.",
    ogImage: "/static/images/og/portfolio_1.webp",
    ogImageAlt: "Tampilan aplikasi presensi Face Recognition Travens Hotel",
    name: "Face Recognition Attendance System",
    summary: "Sistem presensi dengan menggunakan Face Recognition untuk Travens Hotel.",
    category: "Computer Vision",
    client: "Travens",
    date: "10 October 2023",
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
    title: "Door Lock System with Face Recognition | Braincore",
    description: "Portfolio Braincore: sistem pengunci pintu dengan Face Recognition untuk Travens, di kategori Computer Vision.",
    ogImage: "/static/images/og/portfolio_2.webp",
    ogImageAlt: "Rangkaian door lock Face Recognition dengan breadboard dan layar LCD",
    name: "Door Lock System using Face Recognition",
    summary: "Sistem pengunci pintu dengan menggunakan Face Recognition.",
    category: "Computer Vision",
    client: "Travens",
    date: "10 October 2023",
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
    title: "Portfolio Braincore - Custom Midi Controller",
    description: "Portfolio Braincore: custom MIDI controller untuk perpindahan scene saat live streaming, di kategori Embedded System.",
    ogImage: "/static/images/og/portfolio_3.webp",
    ogImageAlt: "Custom MIDI controller dengan tombol LED warna-warni",
    name: "Custom Midi Controller",
    summary: "Midi controller untuk perpindahan scene saat live streaming.",
    category: "Embedded System",
    client: "Individual",
    date: "10 October 2023",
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
    title: "Portfolio Braincore - Water Meter Dashboard",
    description: "Portfolio Braincore: dashboard untuk monitoring penggunaan air melalui water meter, dikerjakan untuk ITHB.",
    ogImage: "/static/images/og/portfolio_water_meter.webp",
    ogImageAlt: "Water Meter Dashboard berisi input gambar dan hasil pembacaan meter air",
    name: "Water Meter Dashboard",
    summary: "Dashboard untuk monitoring penggunaan air melalui water meter.",
    category: "Computer Vision",
    client: "ITHB",
    date: "15 September 2023",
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
    title: "Portfolio Braincore - Computer Vision Class",
    description: "Portfolio Braincore: Computer Vision Class, kelas bootcamp dengan final project berbagai kasus di computer vision.",
    ogImage: "/static/images/og/portfolio_cv_class.webp",
    ogImageAlt: "Halaman final project kelas Computer Vision dengan enam pilihan tugas",
    name: "Computer Vision Class",
    summary: "Kelas bootcamp dengan final project berbagai kasus di computer vision",
    category: "Computer Vision",
    client: "Individuals",
    date: "10 September 2023",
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
    title: "Portfolio Braincore - Monitoring Endapan Tambak Udang",
    description: "Monitoring dashboard endapan tambak udang untuk penjadwalan pembersihan selanjutnya",
    ogImage: "/static/images/og/portfolio_endapan_tambak_udang.webp",
    ogImageAlt: "Dashboard Monitoring Endapan Tambak Udang berisi input gambar dan hasil prediksi",
    name: "Monitoring Endapan Tambak Udang",
    summary: "Monitoring dashboard endapan tambak udang untuk penjadwalan pembersihan selanjutnya.",
    category: "Computer Vision",
    client: "Indmira",
    date: "23 Agustus 2023",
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
    title: "Portfolio Braincore - Orange Diseases Classification",
    description: "Klasifikasi jenis penyakit pada buah jeruk untuk diambil tindakan pencegahan dan pengobatan",
    ogImage: "/static/images/og/portfolio_orange_diseases.webp",
    ogImageAlt: "Hasil klasifikasi penyakit jeruk dengan deskripsi, pencegahan, dan pengobatan",
    name: "Orange Diseases Classification",
    summary: "Klasifikasi jenis penyakit pada buah jeruk untuk diambil tindakan pencegahan dan pengobatan",
    category: "Computer Vision",
    client: "Individu",
    date: "2 Juli 2023",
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
    title: "Portfolio Braincore - Landmark Detection",
    description: "Portfolio Braincore: deteksi landmark ikon destinasi di berbagai kota di Indonesia, dikerjakan untuk Travens.",
    ogImage: "/static/images/og/portfolio_landmark_detection.webp",
    ogImageAlt: "Landmark Detection pada tiga landmark kota, dengan logo Travens",
    name: "Landmark Detection",
    summary: "Deteksi landmark icon destinasi di berbagai kota di Indonesia",
    category: "Computer Vision",
    client: "Travens",
    date: "20 Juli 2022",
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
    title: "Portfolio Braincore - Travens AI",
    description: "Portfolio Braincore: Travens AI, berbagai fitur AI di bidang pariwisata yang dikerjakan untuk Travens.",
    ogImage: "/static/images/og/portfolio_travens_ai.webp",
    ogImageAlt: "Halaman Travens AI dengan Landmark Detection, Ticket Fare Predictor, dan Sentiment Analysis",
    name: "Travens AI",
    summary: "Berbagai fitur AI di bidang pariwisata",
    category: "Computer Vision",
    client: "Travens",
    date: "20 November 2022",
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
