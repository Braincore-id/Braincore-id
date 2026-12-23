# Braincore

Kode sumber situs [braincore.id](https://braincore.id). Situs dibuat dengan [Astro](https://astro.build) 7 sebagai situs statis dan di-deploy ke Netlify.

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
| `src/layouts/Base.astro` | Kerangka HTML: head, meta SEO, JSON-LD organisasi, Google Tag Manager |
| `src/components/` | Navbar, footer, header dan footer `/fde`, kartu blog, meta SEO, JSON-LD, tag analitik |
| `src/data/` | Menu navbar dan footer per varian halaman, data organisasi, portofolio, entri sitemap halaman non-blog |
| `src/pages/` | Halaman. `blog/[slug].astro` dan `portfolio/[slug].astro` membuat halaman dari data |
| `src/content/blog/` | Artikel blog, satu file Markdown per artikel |
| `public/` | File statis yang disalin apa adanya: `static/`, `assets/`, `public/` lama, `robots.txt`, `llms.txt`, file verifikasi |

URL halaman tetap memakai berkas `.html` (`build.format: "preserve"`), jadi `dist/` punya bentuk yang sama dengan situs HTML statis sebelumnya. Folder `public/public/` adalah folder `public/` lama dan tetap tersaji di `/public/...`.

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

<h2 class="h4 mt-4">Subjudul</h2>

Isi dengan Markdown biasa: **tebal**, *miring*, [tautan](/consultation), daftar `-` atau `1.`.
```

- Simpan gambar di `public/static/images/blog/`.
- `variant: "current"` memakai navbar, footer, kartu, dan baris "Dipost" gaya artikel terbaru (penulis Braincore.id). Tanpa field ini artikel memakai gaya lama dan butuh `author: { name, url, newTab }`.
- Subjudul ditulis sebagai HTML `<h2 class="h4 mt-4">` agar tampil sama dengan artikel lain. HTML lain, misalnya blok kode `<pre class="article-code">`, boleh langsung ditulis di dalam file.
- `/blog` mengurutkan artikel dari `published` terbaru. Untuk beberapa artikel di tanggal yang sama, isi `order` (angka kecil tampil lebih dulu).
- `sitemap: false` mengeluarkan artikel dari sitemap.
- Field opsional lain (`headline`, `metaTitle`, `ogTitle`, `twitterTitle`, `articleContent`, `card.title`, `card.shortTitle`, `card.lazy`) dijelaskan oleh skema di `src/content.config.ts`.

Setelah menambah artikel, jalankan `npm run build` dan `npm run check`.

## Membandingkan dengan situs lama

`scripts/compare_pages.py` membandingkan `dist/` dengan HTML di sebuah commit Git: title, meta, canonical, Open Graph, Twitter, JSON-LD, heading, teks yang terlihat, tautan, gambar, stylesheet, skrip, DOM body, sitemap, dan hash setiap file statis.

```sh
npm run build
python3 scripts/compare_pages.py 90ed1c4
```

Perbedaan yang disengaja tercatat di `scripts/compare-allowlist.json`.
