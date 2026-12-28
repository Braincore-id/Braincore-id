import type { PrivacyText } from "../types";

export const privacy: PrivacyText = {
  seo: {
    title: "Kebijakan Privasi | Braincore.id",
    metaTitle: "Kebijakan Privasi | Braincore.id",
    description: "Data apa yang diterima Braincore lewat form kontak dan WhatsApp, dipakai untuk apa, disimpan berapa lama, dan cara meminta datanya dihapus.",
    robots: "index, follow",
    canonical: "https://braincore.id/kebijakan-privasi",
    og: {
      type: "website",
      url: "https://braincore.id/kebijakan-privasi",
      title: "Kebijakan Privasi | Braincore.id",
      description: "Data apa yang diterima Braincore lewat form kontak dan WhatsApp, dipakai untuk apa, disimpan berapa lama, dan cara meminta datanya dihapus.",
      image: "https://braincore.id/static/images/banner.webp",
      "image:width": "1200",
      "image:height": "630",
      "image:alt": "Jasa konsultasi dan pengerjaan proyek AI Braincore",
    },
    twitter: { card: "summary_large_image", url: "https://braincore.id/kebijakan-privasi", title: "Kebijakan Privasi | Braincore.id", description: "Data apa yang diterima Braincore lewat form kontak dan WhatsApp, dipakai untuk apa, disimpan berapa lama, dan cara meminta datanya dihapus.", image: "https://braincore.id/static/images/banner.webp" },
  },
  title: "Kebijakan Privasi",
  updated: "Berlaku sejak 28 Desember 2026",
  intro: "Halaman ini menjelaskan data yang diterima PT Algonacci Sobat Nusantara, pengelola Braincore.id, ketika Anda membuka situs ini atau menghubungi kami.",
  sections: [
    {"title":"Analitik situs","paragraphs":["Kami memakai Google Analytics melalui Google Tag Manager untuk menghitung kunjungan, klik tombol kontak, dan formulir yang berhasil dikirim. Isi formulir, pesan WhatsApp, dan masukan kalkulator tidak kami kirim ke Google Analytics.","Cookie _ga membantu membedakan kunjungan. Di Wilayah Ekonomi Eropa, Inggris Raya, dan Swiss, pengukuran berjalan tanpa cookie analitik. Kami menyimpan data peristiwa selama 14 bulan dan menonaktifkan fitur iklan."],"optOut":"Pasang ekstensi Google untuk menonaktifkan Analytics"},
    {
      title: "Data yang kami terima",
      items: [
        { term: "Form kontak", text: "Nama, email, subjek, dan isi pesan yang Anda tulis." },
        { term: "WhatsApp", text: "Nomor, nama profil, dan isi percakapan kalau Anda menghubungi kami di sana." },
        { term: "Kunjungan situs", text: "Alamat IP, jenis browser, dan halaman yang dibuka, yang tercatat di penyedia hosting." },
      ],
    },
    {
      title: "Untuk apa datanya dipakai",
      paragraphs: ["Kami memakainya untuk membalas pertanyaan, menyusun penawaran, dan mengerjakan proyek yang Anda minta. Data kunjungan dipakai untuk menjaga situs tetap berjalan dan mengetahui halaman mana yang berguna.", "Kami tidak menjual data Anda."],
    },
    {
      title: "Layanan pihak lain di situs ini",
      items: [
        { term: "Cloudflare", text: "Menyimpan situs ini dan meneruskan kiriman form kontak ke email kami." },
        { term: "Google (Gmail)", text: "Menyimpan email dari form kontak." },
        { term: "WhatsApp", text: "Dipakai kalau Anda menekan tombol WhatsApp. Percakapannya mengikuti kebijakan WhatsApp." },
        { term: "Google Maps", text: "Menampilkan peta kantor di beranda dan bisa menyimpan cookie dari Google." },
      ],
    },
    {
      title: "Berapa lama disimpan",
      paragraphs: ["Pesan dan percakapan disimpan selama masih diperlukan untuk membalas dan mengerjakan permintaan Anda, atau selama diwajibkan oleh hukum. Anda bisa meminta kami menghapusnya lebih cepat."],
    },
    {
      title: "Hak Anda",
      paragraphs: ["Sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi, Anda bisa meminta salinan data Anda, memperbaikinya, meminta penghapusan, atau menarik persetujuan yang pernah diberikan."],
    },
  ],
  contact: { title: "Hubungi kami", text: "Untuk permintaan atau pertanyaan soal data pribadi, kirim email ke" },
};
