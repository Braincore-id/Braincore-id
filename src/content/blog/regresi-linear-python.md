---
title: "Regresi Linear dengan Python dan Cara Membacanya"
seoTitle: "Regresi Linear dengan Python dan Cara Membacanya"
description: "Regresi linear dengan Python: hitung manual, regresi berganda memakai statsmodels, lalu cara membaca koefisien, p-value, R kuadrat, VIF, dan residual."
keywords: "regresi linear python, regresi linear, regresi linear berganda, cara membaca hasil regresi linear, multikolinearitas"
published: "2026-12-24"
cover:
  src: "/static/images/blog/regresi-linear-python.webp"
  width: 1200
  height: 630
  alt: "Sebaran titik dengan garis regresi dan jarak residual tiap titik"
ogImage:
  src: "/static/images/blog/regresi-linear-python.webp"
  alt: "Sebaran titik dengan garis regresi dan jarak residual tiap titik"
author:
  name: "Dian Alhusari"
  url: "https://www.linkedin.com/in/dian-alhusari-2500b71b6"
  newTab: true
variant: "current"
articleContent: true
card:
  image:
    src: "/static/images/blog/regresi-linear-python.webp"
    width: 1200
    height: 630
    alt: "Sebaran titik dengan garis regresi dan jarak residual tiap titik"
  shortTitle: "Regresi Linear dengan Python"
  excerpt: "Menghitung regresi linear dengan tangan dan Python, lalu membaca koefisien, p-value, R kuadrat, VIF, dan residual pada contoh yang jawabannya sudah diketahui."
order: 3
sitemap:
  lastmod: "2026-12-24T00:00:00+00:00"
  changefreq: "monthly"
  priority: "0.8"
---

Regresi linear dengan Python bisa dijalankan dalam satu baris memakai `statsmodels`, dan hasilnya adalah persamaan garis yang memperkirakan satu angka dari angka lain. Bagian yang menentukan nilai skripsi atau laporan Anda adalah cara membaca hasilnya: seberapa besar koefisiennya, seberapa lebar rentang ketidakpastiannya, dan apakah variabel bebasnya saling tumpang tindih.

Artikel ini mulai dari hitungan tangan dengan lima data, lalu beralih ke regresi berganda dengan 120 data buatan. Karena data itu kami buat sendiri, jawaban yang benar sudah diketahui, dan Anda bisa melihat kapan regresi menebaknya dengan tepat dan kapan ia menyesatkan.

## Rumus regresi linear sederhana

Regresi linear sederhana memakai satu variabel bebas. Bentuknya y = a + bx. Nilai b adalah kemiringan garis, yaitu perubahan y ketika x naik satu satuan, sedangkan a adalah nilai y saat x sama dengan nol.

Misalkan sebuah toko mencatat biaya iklan dan jumlah penjualan selama lima minggu. Angkanya contoh.

| Minggu | Iklan (juta rupiah) | Penjualan (unit) |
|---|---|---|
| 1 | 1 | 13 |
| 2 | 2 | 15 |
| 3 | 3 | 20 |
| 4 | 4 | 21 |
| 5 | 5 | 26 |

Rata-rata iklan adalah 3 dan rata-rata penjualan 19. Untuk setiap minggu, kalikan selisih iklan dari rata-ratanya dengan selisih penjualan dari rata-ratanya, lalu jumlahkan: 12 + 4 + 0 + 2 + 14 = 32. Jumlah kuadrat selisih iklan adalah 4 + 1 + 0 + 1 + 4 = 10. Kemiringannya 32 / 10 = 3,2 dan titik potongnya 19 - 3,2 x 3 = 9,4.

Persamaannya menjadi penjualan = 9,4 + 3,2 x iklan. Pada data ini, tambahan iklan satu juta rupiah berkaitan dengan tambahan penjualan sekitar 3,2 unit. Kode berikut memeriksa hitungan tersebut.

```python
import numpy as np

iklan = np.array([1, 2, 3, 4, 5])
penjualan = np.array([13, 15, 20, 21, 26])

dx = iklan - iklan.mean()
dy = penjualan - penjualan.mean()
b = (dx * dy).sum() / (dx**2).sum()
a = penjualan.mean() - b * iklan.mean()
sisa = penjualan - (a + b * iklan)
r2 = 1 - (sisa**2).sum() / (dy**2).sum()
print(round(a, 2), round(b, 2), round(r2, 3))
```

Keluarannya `9.4 3.2 0.966`. Angka terakhir adalah R kuadrat, yang dibahas di bawah.

## Regresi linear berganda dengan statsmodels

Regresi berganda memakai lebih dari satu variabel bebas. Pasang dulu paketnya.

```bash
python -m pip install statsmodels scikit-learn
```

Data contoh berisi 120 baris dengan iklan dalam juta rupiah, diskon dalam persen, dan pengunjung dalam orang. Penjualan dibentuk dari rumus 20 + 3 x iklan + 0,8 x diskon, ditambah gangguan acak. Kolom pengunjung sengaja dibuat mengikuti iklan dan tidak dipakai dalam rumus penjualan.

```python
import numpy as np
import pandas as pd
import statsmodels.formula.api as smf
from statsmodels.stats.outliers_influence import variance_inflation_factor

rng = np.random.default_rng(42)
n = 120
iklan = rng.uniform(1, 10, n)
diskon = rng.uniform(0, 30, n)
pengunjung = 100 * iklan + rng.normal(0, 40, n)
penjualan = 20 + 3 * iklan + 0.8 * diskon + rng.normal(0, 5, n)
data = pd.DataFrame(
    dict(iklan=iklan, diskon=diskon, pengunjung=pengunjung, penjualan=penjualan)
)

for rumus in [
    "penjualan ~ pengunjung",
    "penjualan ~ iklan + diskon + pengunjung",
    "penjualan ~ iklan + diskon",
]:
    hasil = smf.ols(rumus, data).fit()
    tabel = hasil.conf_int()
    tabel.columns = ["bawah", "atas"]
    tabel.insert(0, "koef", hasil.params)
    tabel["p"] = hasil.pvalues
    X = hasil.model.exog
    tabel["vif"] = [variance_inflation_factor(X, i) for i in range(X.shape[1])]
    print(rumus, "| R2 =", round(hasil.rsquared, 3))
    print(tabel.drop(index="Intercept").round(3).to_string())
```

Untuk ringkasan lengkap seperti di SPSS, panggil `print(hasil.summary())`. Tabel berikut merangkum tiga model tadi, dijalankan dengan Python 3.13.17 dan statsmodels 0.15.0.

| Model | Variabel | Koefisien | Rentang 95% | p-value | VIF | R kuadrat |
|---|---|---|---|---|---|---|
| 1 | pengunjung | 0,031 | 0,024 sampai 0,037 | < 0,001 | 1,0 | 0,432 |
| 2 | iklan | 4,093 | 1,856 sampai 6,331 | < 0,001 | 37,6 | 0,834 |
| 2 | diskon | 0,837 | 0,737 sampai 0,938 | < 0,001 | 1,0 | 0,834 |
| 2 | pengunjung | -0,011 | -0,032 sampai 0,011 | 0,333 | 37,6 | 0,834 |
| 3 | iklan | 3,009 | 2,643 sampai 3,375 | < 0,001 | 1,0 | 0,832 |
| 3 | diskon | 0,833 | 0,733 sampai 0,933 | < 0,001 | 1,0 | 0,832 |

## Cara membaca hasil regresi linear

### Koefisien dan rentangnya

Koefisien diskon 0,833 pada model 3 berarti kenaikan diskon satu persen berkaitan dengan tambahan penjualan 0,833 unit, dengan iklan dianggap tetap. Rentang 95 persennya 0,733 sampai 0,933 dan memuat nilai asli 0,8. Tulis koefisien beserta rentangnya, karena rentang memberi tahu pembaca seberapa teliti taksiran itu.

Satuan ikut menentukan besar koefisien. Koefisien 0,031 untuk pengunjung bukan berarti pengaruhnya lebih kecil daripada diskon, sebab satu pengunjung dan satu persen diskon adalah satuan yang berbeda.

### P-value

P-value kecil menunjukkan bahwa data sulit dijelaskan bila koefisien sebenarnya nol. Nilai itu tidak mengukur besarnya pengaruh dan tidak membuktikan sebab akibat. Model 1 adalah contohnya. Pengunjung tampak sangat signifikan, padahal kolom itu tidak pernah masuk ke rumus penjualan. Ia hanya ikut naik saat iklan naik. Begitu iklan dimasukkan pada model 2, p-value pengunjung menjadi 0,333.

### R kuadrat

R kuadrat menunjukkan bagian variasi y yang dijelaskan model. Menambahkan pengunjung ke model 3 menaikkan R kuadrat dari 0,832 menjadi 0,834 walaupun variabel itu tidak berguna. Karena R kuadrat pada data latih tidak pernah turun saat variabel ditambah, jangan memilih model hanya dari angka ini.

[Buku pegangan statistik NIST](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd44.htm) juga mengingatkan bahwa R kuadrat yang tinggi tidak menjamin model cocok dengan data, dan menyarankan pemeriksaan grafik residual sebagai alat utama.

## Memeriksa multikolinearitas

Multikolinearitas terjadi ketika variabel bebas saling menjelaskan. Pada model 2, iklan dan pengunjung membawa informasi yang hampir sama, sehingga regresi kesulitan membagi pengaruhnya. Akibatnya koefisien pengunjung menjadi negatif dan rentang koefisien iklan melebar dari sekitar 0,7 menjadi 4,5.

Ukuran yang lazim dipakai adalah VIF. Batasnya berbeda antarrujukan. [Dokumentasi statsmodels](https://www.statsmodels.org/stable/generated/statsmodels.stats.outliers_influence.variance_inflation_factor.html) menyebut salah satu anjuran, yaitu nilai di atas 5 menandakan variabel sangat berkorelasi dengan variabel bebas lain. Sebutkan batas yang Anda pakai beserta sumbernya.

Bila VIF tinggi, tentukan variabel mana yang menjawab pertanyaan penelitian lalu keluarkan yang lain, seperti model 3. Kalau tujuan Anda hanya memprediksi dan pola hubungan antarvariabel tidak berubah, multikolinearitas lebih jarang menjadi masalah.

## Memeriksa residual

Residual adalah selisih antara nilai asli dan tebakan. Residual yang baik tersebar acak di sekitar nol. Pola yang teratur menandakan ada hubungan yang belum tertangkap.

Contoh sederhananya adalah data y = x kuadrat untuk x dari 1 sampai 10. Hubungannya jelas melengkung, tetapi garis lurus tetap mendapat R kuadrat 0,950.

```python
from sklearn.linear_model import LinearRegression

x = np.arange(1, 11).reshape(-1, 1)
y = x.ravel() ** 2
garis = LinearRegression().fit(x, y)
print(round(garis.score(x, y), 3))
print((y - garis.predict(x)).round().astype(int))
```

Residualnya `[12 4 -2 -6 -8 -8 -6 -2 4 12]`, positif di kedua ujung dan negatif di tengah. Pola huruf U seperti itu langsung terlihat di grafik, sedangkan R kuadrat menyembunyikannya.

Untuk data sendiri, gambar residual terhadap nilai tebakan. Kalau sebarannya melebar seperti corong, ragam residual tidak seragam. Kalau datanya berurutan menurut waktu dan residual yang berdekatan mirip, pertimbangkan metode deret waktu seperti pada [contoh forecasting dengan ARIMA](/blog/forecasting-arima-untuk-skripsi).

## Menguji kemampuan prediksi

Bila regresi dipakai untuk memprediksi, ukur kesalahannya pada data yang tidak dipakai melatih model. Bandingkan dengan tebakan paling sederhana, yaitu selalu menjawab rata-rata.

```python
from sklearn.dummy import DummyRegressor
from sklearn.model_selection import KFold, cross_val_score

X, y = data[["iklan", "diskon"]], data["penjualan"]
cv = KFold(n_splits=5, shuffle=True, random_state=42)
for nama, model in {"rata-rata": DummyRegressor(), "regresi": LinearRegression()}.items():
    skor = cross_val_score(model, X, y, cv=cv, scoring="neg_mean_absolute_error")
    print(nama, round(-skor.mean(), 2))
```

Pada data contoh, tebakan rata-rata meleset 10,04 unit dan regresi 4,00 unit. Dua angka ini lebih mudah dipahami pembaca laporan daripada R kuadrat, karena satuannya sama dengan penjualan.

## Yang perlu ditulis di bab hasil

- Persamaan regresi lengkap dengan satuan setiap variabel
- Koefisien, rentang 95 persen, dan p-value
- VIF setiap variabel bebas beserta batas yang dipakai
- Grafik residual dan penjelasan polanya
- Kesalahan prediksi dibandingkan tebakan rata-rata, bila tujuannya memprediksi

Kalau variabel yang ingin ditebak berupa kategori, misalnya lulus atau tidak lulus, regresi linear bukan pilihan yang tepat. Mulailah dari [contoh klasifikasi dengan Random Forest](/blog/klasifikasi-random-forest-untuk-skripsi). Untuk membahas rancangan variabel atau hasil yang janggal, tersedia [konsultasi Braincore](/consultation) lewat chat dan konferensi video.
