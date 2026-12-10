# Invarian halaman `/fde`

Aturan ini mengikuti cakupan yang disetujui pada [requirements.md](requirements.md).

| ID | Aturan | Verifikasi |
| --- | --- | --- |
| FDE-001 | Permintaan ke `/fde` menampilkan halaman layanan dengan judul utama Forward Deployed Engineering. | Cek HTTP dan judul utama lewat preview Netlify atau server lokal yang memakai aturan rute yang sama. |
| FDE-002 | URL kanonis halaman dan entri sitemap sama-sama menggunakan `https://braincore.id/fde`. | Periksa HTML dan sitemap. |
| FDE-003 | Tautan dari bagian Layanan di beranda membuka `/fde`. | Periksa target tautan dan buka dari beranda di browser. |
| FDE-004 | CTA di hero dan bagian akhir membuka kontak WhatsApp Braincore yang sudah digunakan di situs dengan pesan awal yang menyebut FDE. | Bandingkan nomor dan dekode parameter pesan dari URL CTA tanpa mengirim pesan. |
| FDE-005 | Pada lebar viewport 375 dan 1280 piksel, halaman tidak memiliki overflow horizontal dan CTA dapat dijangkau. | Periksa dimensi halaman dan tombol di browser. |
| FDE-006 | Halaman menjelaskan implementasi AI dan software engineering umum sebagai dua jenis proyek yang dapat didiskusikan. | Periksa kedua bagian layanan pada halaman. |
| FDE-007 | Respons HTML memuat definisi FDE, deskripsi halaman, dan data terstruktur `Service` serta `BreadcrumbList` yang mengacu pada situs Braincore. | Periksa HTML mentah dan parsing JSON-LD. |
| FDE-008 | `llms.txt` menunjuk ke URL kanonis dan `robots.txt` mengizinkan Googlebot, bingbot, dan OAI-SearchBot meminta `/fde`. | Periksa kedua dokumen dari preview. |

Jalankan `python specification/fde.spec.py http://localhost:8888` dengan alamat Netlify Dev yang aktif. Cek layout, keyboard, dan navigasi dari bagian Layanan di browser.
