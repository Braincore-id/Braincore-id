# Braincore

Kode sumber situs [braincore.id](https://braincore.id). Situs dibuat dengan [Astro](https://astro.build) 7 sebagai situs statis, ditata dengan [Tailwind CSS](https://tailwindcss.com) 4, dan di-deploy ke Netlify.

![image](https://user-images.githubusercontent.com/86970816/166957766-4d4e7538-6e4b-41ff-aa9a-03582648aa2a.png)

## Menjalankan

Butuh Node.js 22.23.4 atau lebih baru.

```sh
npm ci
npm run dev       # server pengembangan di http://localhost:4321
```

## Build

```sh
npm run build     # hasil di dist/
npm run check     # pemeriksaan tipe dan template
npm run preview   # sajikan dist/ di http://localhost:8888 dengan aturan rute Netlify
```

Netlify menjalankan `npm run build` dan menerbitkan `dist/` (lihat `netlify.toml`). Redirect dan header juga diatur di `netlify.toml`.

`npm run preview` memakai `scripts/serve.mjs`, server lokal tanpa dependensi yang meniru pretty URL Netlify (`/fde` dan `/fde.html` sama-sama jalan, `/blog/` diarahkan ke `/blog`) serta redirect dan header dari `netlify.toml`. Spesifikasi di `specification/` bisa dijalankan terhadapnya:

```sh
python3 specification/fde.spec.py http://localhost:8888
python3 specification/algo-network-referrals/referrals.spec.py http://localhost:8888
```

## Struktur

| Lokasi | Isi |
| --- | --- |
| `src/layouts/Base.astro` | Kerangka HTML: head, meta SEO, JSON-LD organisasi, Google Tag Manager, header dan footer bersama |
| `src/styles/global.css` | Satu-satunya file CSS: token warna, font, ukuran, dan jarak di `@theme`, plus gaya dasar dan isi artikel |
| `src/components/` | Header, footer, daftar artikel, line art, penampil foto, meta SEO, JSON-LD, tag analitik |
| `src/components/service/` | Bagian yang dipakai halaman jasa: hero, intro, alur kerja bernomor, harga, FAQ |
| `src/lib/art.ts`, `src/lib/compositions.ts` | Line art braincore yang dihitung saat build menjadi SVG statis, dan komposisinya per halaman (lebar dan ponsel) |
| `src/scripts/site.ts` | Satu-satunya JavaScript situs: menu ponsel, menu "Lainnya", penampil foto pencapaian |
| `src/data/` | Isi beranda, navigasi, footer per halaman, publikasi, portofolio, data organisasi, entri sitemap |
| `src/pages/` | Halaman. `blog/[slug].astro` dan `portfolio/[slug].astro` membuat halaman dari data |
| `src/content/blog/` | Artikel blog, satu file Markdown per artikel |
| `public/` | File statis yang disalin apa adanya: `static/` (gambar, PDF), `public/` lama, `robots.txt`, `llms.txt`, file verifikasi |

URL halaman tetap memakai berkas `.html` (`build.format: "preserve"`), jadi `dist/` punya bentuk yang sama dengan situs HTML statis sebelumnya. Folder `public/public/` adalah folder `public/` lama dan tetap tersaji di `/public/...`.

Font Jost (judul dan antarmuka) dan Source Serif 4 (teks panjang) dipasang dari Fontsource, hanya subset latin dan bobot yang dipakai. Tidak ada CSS atau JavaScript dari CDN.

## Menambah artikel blog

Buat satu file di `src/content/blog/<slug>.md`. Nama file menjadi URL `https://braincore.id/blog/<slug>`, dan artikel otomatis muncul di `/blog` serta `sitemap.xml`.

```markdown
---
title: "Judul Artikel"
seoTitle: "Judul Artikel untuk Tab dan Mesin Pencari"
description: "Ringkasan 1–2 kalimat untuk meta description."
keywords: "kata kunci, dipisah koma"
published: "2027-01-15"
variant: "current"
cover:
  src: "/static/images/blog/judul-artikel.webp"
  width: 1200
  height: 630
  alt: "Deskripsi gambar sampul"
ogImage:
  src: "/static/images/blog/judul-artikel.webp"
  alt: "Deskripsi gambar untuk pratinjau media sosial"
card:
  image:
    src: "/static/images/blog/judul-artikel.webp"
    width: 1200
    height: 630
    alt: "Deskripsi gambar sampul"
  excerpt: "Ringkasan singkat untuk kartu di halaman /blog."
sitemap:
  lastmod: "2027-01-15T00:00:00+00:00"
  changefreq: "monthly"
  priority: "0.8"
---

Paragraf pembuka artikel.

<h2>Subjudul</h2>

Isi dengan Markdown biasa: **tebal**, *miring*, [tautan](/consultation), daftar `-` atau `1.`.
```

- Simpan gambar di `public/static/images/blog/`.
- `variant: "current"` memakai footer dan baris "Dipost" gaya artikel terbaru (penulis Braincore.id). Tanpa field ini artikel memakai gaya lama dan butuh `author: { name, url, newTab }`.
- Subjudul ditulis sebagai `## Subjudul` atau HTML `<h2>` tanpa kelas; gayanya datang dari `.article` di `src/styles/global.css`. Artikel dengan tiga subjudul atau lebih otomatis mendapat daftar isi. HTML lain, misalnya blok kode `<pre class="article-code">`, boleh langsung ditulis di dalam file.
- `/blog` mengurutkan artikel dari `published` terbaru. Untuk beberapa artikel di tanggal yang sama, isi `order` (angka kecil tampil lebih dulu).
- `sitemap: false` mengeluarkan artikel dari sitemap.
- Field opsional lain (`headline`, `metaTitle`, `ogTitle`, `twitterTitle`, `articleContent`, `card.title`, `card.shortTitle`, `card.lazy`) dijelaskan oleh skema di `src/content.config.ts`.

Setelah menambah artikel, jalankan `npm run build` dan `npm run check`.

## Memeriksa revamp

`scripts/check_revamp.py` membandingkan `dist/` dengan hasil build cabang dasar: daftar halaman dan sitemap, redirect dan header `netlify.toml`, title, meta, canonical, Open Graph, Twitter, JSON-LD, H1 dan semua teks yang terlihat, harga, nomor telepon, email, tautan WhatsApp, form, tag analitik, hash setiap gambar, PDF, dan file verifikasi, atribut gambar, serta ukuran CSS, JS, dan line art per halaman.

```sh
git worktree add ../braincore-base <ref-dasar>
(cd ../braincore-base && npm ci && npm run build)
npm run build
python3 scripts/check_revamp.py ../braincore-base/dist <ref-dasar>
python3 scripts/check_revamp.py ../braincore-base/dist <ref-dasar> --prove   # rusak satu kalimat, satu harga, satu URL dan pastikan tertangkap
```

Perbedaan yang disengaja (perbaikan typo, banner OG FDE, teks yang dihapus) tercatat beserta alasannya di `scripts/revamp-exceptions.json`.
