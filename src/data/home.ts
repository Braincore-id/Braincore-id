export interface Img {
  src: string;
  width: number;
  height: number;
  alt: string;
}

// Display height in px per logo, tuned so wordmarks and square seals read at the same optical size.
export const clients: (Img & { h: number })[] = [
  { src: "/static/images/clients/logo-bangkit.svg", width: 200, height: 48, alt: "Bangkit", h: 26 },
  { src: "/static/images/clients/itts.webp", width: 300, height: 300, alt: "ITTS", h: 48 },
  { src: "/static/images/clients/ittp.webp", width: 1800, height: 1500, alt: "ITTP", h: 46 },
  { src: "/static/images/clients/ugm.webp", width: 100, height: 100, alt: "UGM", h: 46 },
  { src: "/static/images/clients/dinkes.webp", width: 100, height: 100, alt: "Dinkes DKI", h: 46 },
  { src: "/static/images/clients/indmira.svg", width: 151, height: 32, alt: "Indmira", h: 24 },
  { src: "/static/images/clients/uii.webp", width: 200, height: 200, alt: "UII", h: 46 },
  { src: "/static/images/clients/ithb.webp", width: 200, height: 103, alt: "ITHB", h: 36 },
  { src: "/static/images/clients/ui.webp", width: 100, height: 108, alt: "UI", h: 48 },
  { src: "/static/images/clients/itb.webp", width: 100, height: 100, alt: "ITB", h: 46 },
  { src: "/static/images/clients/ub.webp", width: 100, height: 100, alt: "UB", h: 46 },
  { src: "/static/images/clients/pnj.webp", width: 100, height: 102, alt: "PNJ", h: 46 },
];

export interface ServiceGroup {
  label: string;
  page?: { href: string; label: string };
  items: { name: string; text: string }[];
}

export const serviceGroups: ServiceGroup[] = [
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
      { name: "Object Detection", text: "Deteksi object dengan menggunakan arsitektur Deep Learning" },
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
];

export const algoNetworkUnits = [
  { name: "Orvix", href: "https://orvix.id/ai-gateway", text: "Hubungkan aplikasi Anda ke berbagai model AI lewat satu API.", logo: "orvix" },
  { name: "Omniflow", href: "https://omniflow.id/id", text: "Kelola HR, penjualan, stok, dan akuntansi lewat ERP modular.", logo: "omniflow" },
  { name: "Revolta", href: "https://revolta.id/", text: "Serahkan pengelolaan jaringan, server, dan backup ke tim IT.", logo: "revolta" },
  { name: "Bizzagi", href: "https://bizzagi.com/", text: "Jalankan iklan, optimasi SEO, produksi konten, dan pemasaran marketplace.", logo: "bizzagi" },
  { name: "Megalogic", href: "https://megalogic.id/", text: "Bangun website atau aplikasi web dan mobile sesuai kebutuhan bisnis.", logo: "megalogic" },
  { name: "Ironline", href: "https://ironline.id/id", text: "Uji keamanan aplikasi, pantau ancaman, dan siapkan kepatuhan ISO 27001.", logo: "ironline" },
];

export interface Work {
  title: string;
  category: string;
  image: Img;
  href: string;
  external?: boolean;
}

const shot = (file: string, alt: string): Img => ({ src: `/static/images/portfolio/${file}`, width: 1920, height: 1080, alt });

// Old homepage order; items without a detail page keep their original outside link.
export const works: Work[] = [
  { title: "Door Lock System by Face Recognition", category: "Embedded System", image: shot("portfolio_2.webp", "Door Lock Arduino"), href: "/portfolio/door-lock-system-using-face-recognition" },
  { title: "Face Recognition Attendance System", category: "AI", image: shot("portfolio_1.webp", "Face recognition"), href: "/portfolio/face-recognition-attendance-system" },
  { title: "Custom Midi Controller Using Arduino", category: "Embedded System", image: shot("portfolio_3.webp", "Midi Controller"), href: "/portfolio/custom-midi-controller" },
  { title: "Plant Diseases Detection", category: "AI", image: shot("portfolio_terrafarms.webp", "Plant Diseases Detection"), href: "https://play.google.com/store/apps/details?id=com.terrafarms.terrafarms", external: true },
  { title: "IoT Kit Agriculture", category: "IoT", image: shot("portfolio_iot_terrafarms.webp", "Agriculture IoT Kit"), href: "https://terrafarms.id", external: true },
  { title: "Soil Detection", category: "AI", image: shot("portfolio_soil_detection.webp", "Soil Detection"), href: "https://play.google.com/store/apps/details?id=com.terrafarms.terrafarms", external: true },
  { title: "Water Meter Dashboard", category: "AI", image: shot("portfolio_water_meter.webp", "Water Meter OCR"), href: "/portfolio/water-meter-dashboard" },
  { title: "Computer Vision Class Final Project", category: "Bootcamp", image: shot("portfolio_cv_class.webp", "Computer Vision Class Final Project"), href: "/portfolio/computer-vision-class-final-project" },
  { title: "Monitoring Endapan Tambak Udang", category: "AI", image: shot("portfolio_endapan_tambak_udang.webp", "Monitoring Endapan Tambak Udang"), href: "/portfolio/monitoring-endapan-tambak-udang" },
  { title: "Orange Diseases Classification", category: "AI", image: shot("portfolio_orange_diseases.webp", "Orange diseases classification"), href: "/portfolio/orange-diseases-classification" },
  { title: "Landmark Detection", category: "AI", image: shot("portfolio_landmark_detection.webp", "Landmark Detection"), href: "/portfolio/landmark-detection" },
  { title: "Travens AI", category: "AI", image: shot("portfolio_travens_ai.webp", "Travens AI"), href: "/portfolio/travens-ai" },
];

export const technologies = [
  { name: "MQTT", href: "https://www.arduino.cc", logo: "/static/images/mqtt.png", width: 63, height: 61 },
  { name: "Arduino", href: "https://www.arduino.cc/", logo: "/static/images/technology/arduino.svg", width: 60, height: 60 },
  { name: "Raspberry Pi", href: "https://www.raspberrypi.org/", logo: "/static/images/raspi.jpeg", width: 80, height: 70 },
  { name: "ESP32", href: "http://esp32.net/", logo: "/static/images/esp32.jpg", width: 60, height: 60 },
  { name: "ESP8266", href: "https://www.esp8266.com/", logo: "/static/images/esp8266.png", width: 100, height: 40 },
  { name: "C++", href: "https://www.arduino.cc/", logo: "/static/images/technology/cplusplus.svg", width: 60, height: 60 },
  { name: "Node.js", href: "https://nodejs.org/en/", logo: "/static/images/technology/nodejs.svg", width: 60, height: 60 },
  { name: "React.js", href: "https://reactjs.org/", logo: "/static/images/react.png", width: 70, height: 60 },
  { name: "Flutter", href: "https://flutter.dev/", logo: "/static/images/technology/flutter.svg", width: 60, height: 60 },
  { name: "Laravel", href: "https://laravel.com/", logo: "/static/images/Laravel.svg", width: 60, height: 60 },
  { name: "Gin Gonic", href: "https://gin-gonic.com/", logo: "/static/images/technology/gin.webp", width: 60, height: 75 },
  { name: "MySQL", href: "https://www.mysql.com/", logo: "/static/images/technology/mysql.svg", width: 100, height: 100 },
  { name: "PostgreSQL", href: "https://www.postgresql.org/", logo: "/static/images/technology/postgresql.svg", width: 60, height: 60 },
  { name: "MongoDB", href: "https://www.mongodb.com/", logo: "/static/images/technology/mongodb.svg", width: 60, height: 60 },
  { name: "Solidity", href: "https://docs.soliditylang.org/en/v0.8.17/", logo: "/static/images/technology/solidity.svg", width: 60, height: 60 },
  { name: "Python", href: "https://www.python.org", logo: "/static/images/technology/python.svg", width: 60, height: 60 },
  { name: "OpenCV", href: "https://opencv.org/", logo: "/static/images/technology/opencv.svg", width: 60, height: 60 },
  { name: "Streamlit", href: "https://streamlit.io/", logo: "/static/images/streamlit.png", width: 100, height: 80 },
  { name: "Flask", href: "https://flask.palletsprojects.com/", logo: "/static/images/technology/flask.svg", width: 60, height: 60 },
  { name: "TensorFlow", href: "https://www.tensorflow.org", logo: "/static/images/tensorflow.png", width: 60, height: 60 },
  { name: "PyTorch", href: "https://pytorch.org/", logo: "/static/images/technology/pytorch.svg", width: 60, height: 60 },
  { name: "scikit-learn", href: "https://scikit-learn.org/", logo: "/static/images/technology/scikit-learn.svg", width: 60, height: 60 },
  { name: "Hugging Face", href: "https://huggingface.co/", logo: "/static/images/technology/huggingface.svg", width: 60, height: 60 },
  { name: "FastAPI", href: "https://fastapi.tiangolo.com/", logo: "/static/images/technology/fastapi.svg", width: 60, height: 60 },
  { name: "Google Cloud", href: "https://cloud.google.com/", logo: "/static/images/technology/google-cloud.svg", width: 50, height: 40 },
  { name: "AWS", href: "https://aws.amazon.com/", logo: "/static/images/technology/aws.svg", width: 60, height: 60 },
];

export interface Achievement {
  title: string;
  category: string;
  image: Img;
  source?: string;
}

const photo = (file: string, width: number, height: number, alt: string): Img => ({ src: `/static/images/achievement/${file}`, width, height, alt });

export const achievements: Achievement[] = [
  { title: "AI Creation - Braincore", category: "Competition", image: photo("ai_creation.webp", 1600, 901, "AI Creation Batch 1 - Tahseen.id"), source: "https://www.instagram.com/p/CYboEJthwSC" },
  { title: "Compfest 14 AIC", category: "Competition", image: photo("compfest.webp", 957, 681, "Fasilkom UI Compfest AI Innovation Challenge"), source: "https://ittelkom-pwt.ac.id/ikuti-ui-comfest-14-tim-braincore-berhasil-raih-predikat-honorable-mention" },
  { title: "AI Creation - Braincore", category: "Competition", image: photo("ai_creation_1.webp", 2048, 1536, "AI Creation Batch 1 - Braincore.id"), source: "https://www.instagram.com/p/CYboEJthwSC" },
  { title: "Stuntrack - ITTS", category: "Competition Mentorship", image: photo("stuntrack.webp", 1600, 1198, "Stuntrack IT Telkom Surabaya"), source: "https://ittelkom-sby.ac.id/enam-mahasiswa-ittelkom-surabaya-raih-pendanaan-proyek-dan-kolaborasi-strategis-dengan-plan-indonesia" },
  { title: "SCOPPI - BAPPEDA Sukabumi", category: "AI Software", image: photo("scoppi-bappenas.webp", 1600, 1200, "SCOPPI di BAPPENAS"), source: "https://jurnalsukabumi.com/2023/07/05/sosialisasi-program-scoppi-bappeda-kota-sukabumi-tampung-usulan-masyarakat/" },
  { title: "Dinkes DKI Jakarta", category: "AI Software", image: photo("dinkes.webp", 1600, 1200, "Dinkes DKI Jakarta") },
  { title: "BAPPEDA Sukabumi", category: "AI Software", image: photo("bappeda.webp", 900, 1063, "BAPEDDA Sukabumi - SCOPPI"), source: "https://jurnalsukabumi.com/2023/07/05/sosialisasi-program-scoppi-bappeda-kota-sukabumi-tampung-usulan-masyarakat/" },
  { title: "Big Data Challenge", category: "Competition", image: photo("bdc.webp", 768, 1024, "Big Data Challenge"), source: "https://timesindonesia.co.id/indonesia-positif/465966/ub-malang-berhasil-menang-dua-kategori-di-satria-data-2023" },
  { title: "Jatim Developer Day", category: "Annual Event", image: photo("jdd.webp", 1280, 960, "Jatim Developer Day") },
  { title: "Workshop Big Data Analytics POLTEKAD", category: "Technical Workshop", image: photo("poltekad.webp", 1600, 1200, "Workshop Big Data Analytics POLTEKAD"), source: "https://www.instagram.com/poltekad_official/p/DCAu1g4zTj5" },
];

export interface Member {
  name: string;
  role: string;
  interests: string;
  photo: Img;
  /** Zoom for photos whose file is already cut into a circle. */
  crop?: number;
  links: { label: string; href: string }[];
}

export const team: Member[] = [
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
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/dian-alhusari-2500b71b6" }],
  },
];

export const media: (Img & { h: number })[] = [
  { src: "/static/images/highlights/tjp.webp", width: 2560, height: 320, alt: "The Jakarta Post", h: 22 },
  { src: "/static/images/highlights/rri.webp", width: 100, height: 75, alt: "RRI", h: 44 },
  { src: "/static/images/highlights/times-indonesia.webp", width: 2275, height: 452, alt: "Time Indonesia", h: 30 },
  { src: "/static/images/highlights/kampus-republika.webp", width: 424, height: 156, alt: "Kampus Republika", h: 38 },
];

export const faq = [
  {
    q: "Apa saja layanan yang ditawarkan oleh Braincore?",
    a: "Braincore menyediakan layanan konsultasi AI, pelatihan AI, dan jasa machine learning. Kami fokus pada tiga aspek, yaitu computer vision, natural language processing, dan ML deployment.",
  },
  {
    q: "Siapa yang dapat menggunakan layanan Braincore?",
    a: "Layanan Braincore dapat digunakan oleh berbagai jenis bisnis atau organisasi, baik yang sudah mempunyai pengalaman dalam penggunaan teknologi AI maupun yang masih awam. Kami siap membantu mengembangkan potensi AI pada bisnis Anda.",
  },
  {
    q: "Apa keunggulan dari layanan konsultasi AI yang ditawarkan oleh Braincore?",
    a: "Layanan konsultasi AI yang ditawarkan oleh Braincore memiliki keunggulan dalam menyediakan solusi AI yang tepat dan efektif untuk kebutuhan bisnis Anda, dengan menggabungkan pengalaman dan pengetahuan yang luas dalam bidang AI.",
  },
  {
    q: "Apa manfaat dari pelatihan AI yang disediakan oleh Braincore?",
    a: "Pelatihan AI yang disediakan oleh Braincore dapat membantu meningkatkan kemampuan dan pengetahuan karyawan atau tim Anda dalam penggunaan teknologi AI, sehingga dapat memberikan kontribusi yang lebih besar terhadap perkembangan bisnis Anda.",
  },
  {
    q: "Apa yang menjadi fokus dari jasa machine learning yang ditawarkan oleh Braincore?",
    a: "Fokus dari jasa machine learning yang ditawarkan oleh Braincore adalah pada tiga aspek, yaitu computer vision, natural language processing, dan ML deployment, dengan tujuan membantu mengoptimalkan penggunaan teknologi AI dalam bisnis Anda.",
  },
];
