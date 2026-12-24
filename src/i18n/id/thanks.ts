import type { NoticeText } from "../types";

export const thanks: NoticeText = {
  title: "Pesan Anda sudah terkirim",
  text: "Kami akan membalas ke email yang Anda tulis. Kalau mendesak, lanjutkan lewat WhatsApp.",
  primary: { label: "Buka WhatsApp", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Halo, dengan Admin Braincore.id? Saya baru mengirim pesan lewat form di situs." },
  secondary: { label: "Kembali ke beranda", href: "/" },
};
