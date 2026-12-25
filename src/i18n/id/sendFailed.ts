import type { NoticeText } from "../types";

export const sendFailed: NoticeText = {
  title: "Pesan Anda belum terkirim",
  text: "Kembali ke form, periksa isinya, lalu coba lagi. Kalau tetap gagal, hubungi kami lewat WhatsApp.",
  primary: { label: "Buka WhatsApp", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Halo, dengan Admin Braincore.id? Form kontak di situs gagal mengirim pesan saya." },
  secondary: { label: "Kembali ke form", href: "/#contact" },
};
