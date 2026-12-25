---
title: "K-Means Clustering: Cara Menentukan Jumlah Cluster"
seoTitle: "K-Means Clustering: Cara Menentukan Jumlah Cluster"
description: "Cara menentukan jumlah cluster pada K-Means clustering dengan elbow, silhouette, dan pembanding data acak, lengkap dengan kode Python dan hasil aslinya."
keywords: "k-means clustering, cara menentukan jumlah cluster pada k means, metode elbow, silhouette score, segmentasi pelanggan"
published: "2026-12-24"
cover:
  src: "/static/images/blog/k-means-clustering-jumlah-cluster.webp"
  width: 1200
  height: 630
  alt: "Tiga kelompok titik yang masing-masing terhubung ke titik pusatnya"
ogImage:
  src: "/static/images/blog/k-means-clustering-jumlah-cluster.webp"
  alt: "Tiga kelompok titik yang masing-masing terhubung ke titik pusatnya"
author:
  name: "Dian Alhusari"
  url: "https://www.linkedin.com/in/dian-alhusari-2500b71b6"
  newTab: true
variant: "current"
articleContent: true
card:
  image:
    src: "/static/images/blog/k-means-clustering-jumlah-cluster.webp"
    width: 1200
    height: 630
    alt: "Tiga kelompok titik yang masing-masing terhubung ke titik pusatnya"
  shortTitle: "K-Means: Menentukan Jumlah Cluster"
  excerpt: "Metode elbow, silhouette, dan pembanding data acak untuk memilih jumlah cluster K-Means, dengan contoh segmentasi pelanggan di Python."
order: 4
sitemap:
  lastmod: "2026-12-24T00:00:00+00:00"
  changefreq: "monthly"
  priority: "0.8"
---

Jumlah cluster pada K-Means clustering ditentukan dengan menjalankan algoritma untuk beberapa nilai k, lalu membandingkan inertia (metode elbow) dan silhouette score setiap hasil. Pilih k dengan silhouette tertinggi yang masih masuk akal bagi orang yang akan memakai kelompoknya. Sebelum itu, samakan skala setiap fitur, karena skala yang berbeda bisa membuat kedua metode menunjuk angka yang salah.

Artikel ini memakai contoh segmentasi 300 pelanggan. Datanya buatan dengan tiga kelompok yang sudah kami ketahui, sehingga setiap metode bisa dinilai benar atau tidaknya.

## Cara kerja K-Means clustering

K-Means membagi data ke dalam k kelompok. Setiap kelompok diwakili titik tengahnya, disebut centroid. Algoritma menempatkan setiap data ke centroid terdekat, menghitung ulang titik tengah, dan mengulang dua langkah itu sampai posisinya tidak banyak berubah.

Nilai k harus Anda berikan sejak awal. Hasil akhirnya juga bergantung pada posisi awal centroid, dan [panduan clustering scikit-learn](https://scikit-learn.org/stable/modules/clustering.html) menjelaskan bahwa proses ini bisa berhenti di titik minimum lokal. Karena itu perhitungan biasanya diulang dari beberapa posisi awal. Pada kode di bawah, `n_init=10` meminta sepuluh kali percobaan dan mengambil yang terbaik.

## Dua ukuran untuk memilih jumlah cluster

Inertia adalah jumlah kuadrat jarak setiap data ke centroid kelompoknya. Nilainya hampir selalu mengecil saat k bertambah, jadi inertia terkecil tidak bisa dijadikan patokan. Metode elbow mencari titik ketika penurunannya mulai melandai.

Silhouette score membandingkan dua jarak untuk setiap data: rata-rata jarak ke anggota kelompok sendiri (a) dan rata-rata jarak ke kelompok tetangga terdekat (b).

Rumusnya s = (b - a) / nilai terbesar di antara a dan b.

Misalkan sebuah data berjarak rata-rata 2 dari kelompoknya dan 5 dari kelompok tetangga. Nilainya (5 - 2) / 5 = 0,6. Skor akhir adalah rata-rata semua data. Nilainya berada di antara -1 dan 1, dan [nilai di sekitar nol menandakan kelompok yang tumpang tindih](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.silhouette_score.html).

## Kode Python untuk membandingkan nilai k

Pasang scikit-learn dengan `python -m pip install scikit-learn`, lalu jalankan kode ini. Setiap pelanggan memiliki dua fitur: jumlah transaksi per bulan dan rata-rata belanja dalam rupiah.

```python
import numpy as np
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(42)
segmen = [(2, 150_000), (9, 200_000), (3, 900_000)]
X = np.vstack([
    np.column_stack([rng.normal(f, 1.0, 100), rng.normal(b, 60_000, 100)])
    for f, b in segmen
])
acak = rng.uniform(X.min(axis=0), X.max(axis=0), size=X.shape)


def skala(data):
    return StandardScaler().fit_transform(data)


for nama, data in {
    "belum diskalakan": X,
    "sudah diskalakan": skala(X),
    "data acak": skala(acak),
}.items():
    print(nama)
    for k in range(2, 8):
        km = KMeans(n_clusters=k, n_init=10, random_state=42).fit(data)
        sil = silhouette_score(data, km.labels_)
        print(f"  k={k}  inertia={km.inertia_:.4g}  silhouette={sil:.3f}")
```

Hasil dengan Python 3.13.17 dan scikit-learn 1.10.0 kami susun menjadi satu tabel.

| k | Inertia (sudah diskalakan) | Silhouette (sudah diskalakan) | Silhouette (belum diskalakan) | Silhouette (data acak) |
|---|---|---|---|---|
| 2 | 270,9 | 0,587 | 0,895 | 0,369 |
| 3 | 34,43 | 0,804 | 0,702 | 0,394 |
| 4 | 28,5 | 0,665 | 0,591 | 0,424 |
| 5 | 22,66 | 0,515 | 0,550 | 0,405 |
| 6 | 18,71 | 0,377 | 0,540 | 0,395 |
| 7 | 16,12 | 0,390 | 0,536 | 0,387 |

## Membaca hasilnya

### Skala fitur menentukan jawaban

Pada data yang belum diskalakan, silhouette tertinggi jatuh di k = 2 dengan skor 0,895. Angka itu sangat tinggi dan jawabannya keliru, karena data ini dibuat dari tiga kelompok. Belanja bernilai ratusan ribu, sedangkan jumlah transaksi hanya satuan. Jarak antardata praktis ditentukan oleh rupiah saja, sehingga pelanggan yang sering bertransaksi dan yang jarang bertransaksi tergabung.

Setelah `StandardScaler` menyamakan rentang kedua fitur, silhouette tertinggi pindah ke k = 3 dengan skor 0,804. Skor sebelum dan sesudah penskalaan tidak boleh diadu, karena jaraknya dihitung di ruang yang berbeda. Bandingkan hanya nilai k di dalam data yang sama.

### Membaca metode elbow

Dari k = 2 ke k = 3, inertia turun 87 persen. Dari k = 3 ke k = 4, penurunannya hanya 17 persen. Titik sikunya jelas berada di 3.

Data penelitian jarang setegas ini. Dalam makalah tahun 2022, Erich Schubert [mengajak peneliti berhenti memakai elbow](https://arxiv.org/abs/2212.12189) karena dasar teorinya lemah dan mudah menghasilkan kesimpulan yang keliru. Kalau pembimbing tetap meminta grafik elbow, tampilkan bersama silhouette dan jangan menjadikannya satu-satunya alasan.

### Memakai data acak sebagai pembanding

K-Means selalu mengembalikan kelompok, termasuk pada data yang tidak memiliki kelompok. Kolom terakhir pada tabel berasal dari titik acak yang tersebar merata, dan silhouette-nya tetap mencapai 0,424 di k = 4.

Buat pembanding seperti ini untuk data Anda sendiri dengan rentang fitur yang sama. Kalau skor data asli hanya sedikit di atas skor data acak, kelompoknya mungkin tidak nyata. Pada contoh ini jaraknya lebar, yaitu 0,804 berbanding 0,424.

## Mengubah cluster menjadi keterangan yang bisa dipakai

Nomor cluster tidak berarti apa-apa bagi tim pemasaran. Hitung rata-rata setiap kelompok dalam satuan aslinya.

```python
km = KMeans(n_clusters=3, n_init=10, random_state=42).fit(skala(X))
for c in range(3):
    anggota = X[km.labels_ == c]
    f, b = anggota.mean(axis=0)
    print(f"cluster {c}: {len(anggota)} pelanggan, {f:.1f} kali, Rp{b:,.0f}")
```

```text
cluster 0: 100 pelanggan, 8.9 kali, Rp206,149
cluster 1: 100 pelanggan, 3.0 kali, Rp894,518
cluster 2: 100 pelanggan, 1.9 kali, Rp149,362
```

Sekarang setiap kelompok punya cerita. Cluster 0 sering datang dengan belanja kecil, cluster 1 jarang datang tetapi belanjanya besar, dan cluster 2 jarang datang dengan belanja kecil. Tanyakan kepada orang yang mengelola pelanggan apakah ketiganya akan diperlakukan berbeda. Kalau dua kelompok akan mendapat perlakuan yang sama, k yang lebih kecil sudah cukup walaupun skornya sedikit lebih rendah.

## Ketika metode dan pengetahuan bidang tidak sejalan

Dataset iris bawaan scikit-learn berisi [tiga spesies bunga](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_iris.html), tetapi silhouette memilih dua kelompok.

```python
from sklearn.datasets import load_iris

iris = load_iris().data
for k in range(2, 5):
    km = KMeans(n_clusters=k, n_init=10, random_state=42).fit(iris)
    print(k, round(silhouette_score(iris, km.labels_), 3))
```

Skornya 0,681 untuk k = 2, 0,553 untuk k = 3, dan 0,498 untuk k = 4. Dua dari tiga spesies memang berdekatan ukurannya, sehingga secara jarak keduanya terlihat sebagai satu kelompok. Kalau Anda punya alasan dari bidang ilmu untuk memakai k tertentu, tulis alasan itu dan laporkan skornya apa adanya.

## Kapan K-Means kurang cocok

K-Means mengandalkan jarak ke titik tengah, jadi kelompok yang memanjang atau melengkung sering terpotong. Pencilan juga menarik centroid ke arahnya. Untuk data kategori seperti jenis kelamin atau kota, rata-rata tidak bermakna, dan metode yang dibuat untuk data kategori lebih pantas dicoba.

Kalau setiap data sudah punya label, Anda tidak memerlukan clustering. Gunakan klasifikasi, misalnya dengan [Random Forest untuk skripsi](/blog/klasifikasi-random-forest-untuk-skripsi).

## Yang perlu dicatat di laporan

- Fitur yang dipakai dan cara penskalaannya
- Rentang k yang diuji, nilai `n_init`, dan `random_state`
- Tabel inertia dan silhouette untuk setiap k
- Silhouette pada data acak sebagai pembanding
- Rata-rata setiap kelompok dalam satuan asli dan alasan memilih k

Braincore mengerjakan clustering data numerik dan kategorik sebagai bagian dari layanannya. Kalau Anda ingin segmentasi ini berjalan pada data perusahaan, lihat [jasa machine learning Braincore](/jasa-machine-learning) untuk pilihan pembuatan model dan deployment.
