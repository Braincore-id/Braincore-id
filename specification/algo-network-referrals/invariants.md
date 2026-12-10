# Invarian rujukan Algo Network

| ID | Aturan | Verifikasi |
| --- | --- | --- |
| REF-001 | Beranda menampilkan kelima unit setelah Layanan dengan tautan langsung ke situs masing-masing. | Periksa tautan dan urutan bagian di browser. |
| REF-002 | Bagian rujukan `/fde` muncul setelah CTA WhatsApp terakhir dan memuat Orvix, Omniflow, dan Revolta. | Periksa urutan, tautan, dan kedua CTA WhatsApp di browser. |
| REF-003 | Footer beranda dan `/fde` masing-masing memiliki satu tautan yang membawa pengunjung ke `https://algonetwork.id/`. | Periksa elemen footer dan tujuan tautan. |
| REF-004 | Rujukan menggunakan `utm_source=braincore.id`, `utm_medium=referral`, dan `utm_campaign=algo_network`, dengan `utm_content` sesuai penempatan. | Parse URL yang disajikan halaman. |
| REF-005 | Rujukan dapat digunakan dengan keyboard dan tetap terbaca pada layar ponsel tanpa overflow horizontal di bagian yang diubah. | Periksa batas elemen dan fokus pada viewport seluler dan desktop di browser. |
| REF-006 | Setiap kartu menampilkan logo unit di samping nama yang terbaca, dan tautan footer menampilkan ikon Algo Network dengan varian yang sesuai latarnya. | Periksa gambar dari aset lokal dimuat dengan benar dan tinjau tampilannya di browser. |

Jalankan `python specification/algo-network-referrals/referrals.spec.py http://localhost:8888` dengan alamat Netlify Dev yang aktif untuk mengecek penempatan dan URL. Cek fokus dan tampilan di browser.
