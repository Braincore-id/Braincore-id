# Braincore Forward Deployed Engineering

## Tujuan

Buat halaman layanan `/fde` untuk menjual Forward Deployed Engineering Braincore kepada bisnis dan tim produk. Engineer Braincore bekerja langsung bersama tim klien untuk memahami alur kerja, membangun software atau menerapkan AI, lalu mengintegrasikan dan merilis solusi agar bisa dipakai tim. Cakupan layanan meliputi AI dan software engineering umum.

## Aktor dan alur

1. Calon klien membuka `/fde` langsung atau lewat bagian Layanan di beranda.
2. Halaman berbahasa Indonesia menjelaskan jenis proyek, tahapan kerja, dan cara memulai. Pengunjung bisa melihat contoh kemampuan Braincore dari portofolio yang sudah dipublikasikan.
3. CTA **Diskusikan proyek** di hero dan dekat akhir halaman membuka WhatsApp Braincore dengan pesan awal tentang FDE. Pengunjung bisa mengedit dan mengirim pesan dari WhatsApp.
4. Mesin pencari dapat mengambil HTML halaman yang berisi definisi FDE, jenis layanan, cara kerja, dan contoh proyek. Gunakan metadata khusus `/fde`, data terstruktur layanan dan breadcrumb, serta cantumkan URL di sitemap dan `llms.txt` situs.

## Contoh konkret

| Situasi | Hasil yang diharapkan |
| --- | --- |
| Pengunjung membuka `/fde` langsung dari tautan yang dibagikan | Halaman layanan tampil dan judul menyebut Forward Deployed Engineering. |
| Tim punya prototipe AI yang belum terhubung ke sistem internal | Pengunjung bisa melihat bahwa Braincore dapat membantu integrasi dan pengujian sebelum sistem dirilis. |
| Tim butuh aplikasi internal atau integrasi sistem | Pengunjung bisa memahami cakupan software engineering dan cara memulai diskusi. |
| Pengunjung membuka halaman dari ponsel | Isi dan tombol bisa digunakan tanpa menggulir halaman secara horizontal. |
| Crawler meminta `/fde` tanpa JavaScript | Judul, isi layanan, tautan, dan metadata tetap tersedia di respons HTML. |

## Di luar scope

- Formulir, sistem booking, backend, dan rekrutmen.
- Harga, durasi, SLA, dan klaim tentang hasil atau klien yang belum dikonfirmasi.
- Redesign situs dan deploy.

## Aturan

Lihat [invariants.md](invariants.md) untuk URL, tautan masuk, kontak, dan tampilan seluler. Gunakan hero dua kolom, palet, dan tipografi `/consultation` sebagai acuan halaman layanan.
