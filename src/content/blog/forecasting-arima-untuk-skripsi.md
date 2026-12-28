---
title: "Forecasting dengan ARIMA untuk Skripsi: Contoh Python"
seoTitle: "Forecasting dengan ARIMA untuk Skripsi: Contoh Python"
description: "Contoh forecasting dengan ARIMA untuk skripsi: memeriksa stasioneritas, membagi data waktu, mengevaluasi MAE dan RMSE, serta membaca hasil ramalan Python."
keywords: "forecasting skripsi, arima untuk skripsi, contoh python forecasting, metode forecasting skripsi"
published: "2026-12-20"
cover:
  src: "/static/images/blog/forecasting-arima-untuk-skripsi.webp"
  width: 1200
  height: 630
  alt: "Infografik grafik deret waktu dengan garis histori dan garis ramalan ARIMA"
ogImage:
  src: "/static/images/blog/forecasting-arima-untuk-skripsi.webp"
  alt: "Forecasting dengan ARIMA untuk skripsi, dengan grafik evaluasi ramalan"
author:
  name: "Safrizal Ardana Ardiyansa"
  url: "https://www.linkedin.com/in/safrizal"
  newTab: true
variant: "current"
articleContent: true
card:
  image:
    src: "/static/images/blog/forecasting-arima-untuk-skripsi.webp"
    width: 1200
    height: 630
    alt: "Infografik grafik deret waktu dengan garis histori dan garis ramalan ARIMA"
  shortTitle: "Forecasting dengan ARIMA untuk Skripsi"
  excerpt: "Contoh forecasting untuk skripsi: membagi data waktu, memeriksa stasioneritas, membandingkan baseline, dan membaca MAE serta RMSE."
order: 3
sitemap:
  lastmod: "2026-12-20T00:00:00+00:00"
  changefreq: "monthly"
  priority: "0.8"
---

Forecasting adalah metode untuk memperkirakan nilai di masa depan berdasarkan data yang tercatat secara berurutan. Dalam skripsi, forecasting cocok untuk pertanyaan penelitian tentang tren penjualan, jumlah kunjungan, konsumsi energi, atau indikator lain yang diukur berkala. ARIMA menjadi salah satu metode klasik untuk data deret waktu yang memiliki autokorelasi.

ARIMA adalah singkatan dari AutoRegressive Integrated Moving Average. Artikel ini memakai contoh data CO2 mingguan yang disertakan paket statsmodels, lalu meresample data tersebut menjadi bulanan untuk menunjukkan alur forecasting dengan ARIMA untuk skripsi. Data ini hanya bahan latihan. Ganti dengan data penelitian Anda setelah memahami urutan pemeriksaan dan evaluasinya.

<h2>Mengenal orde ARIMA</h2>

ARIMA(p, d, q) memiliki tiga komponen. p adalah jumlah lag nilai sebelumnya dalam model autoregresif, d adalah jumlah differencing untuk membuat data lebih stasioner, dan q adalah jumlah lag kesalahan perkiraan dalam komponen moving average. Orde musiman dapat ditambahkan bila pola berulang setiap 12 bulan, seperti pada data bulanan. Dalam kode di bawah, seasonal\_order=(1, 1, 1, 12) menandai pola tahunan.

ARIMA mengasumsikan hubungan antarnilai dari waktu ke waktu. Model ini tidak secara otomatis menangkap perubahan kebijakan atau kejadian luar biasa yang tidak tercermin di data historis. Jika data memiliki heteroskedastisitas atau outlier besar, transformasi atau model lain mungkin lebih tepat.

<h2>Urutan kerja forecasting yang dapat dipertanggungjawabkan</h2>

1. Tentukan target, frekuensi data, dan horizon ramalan. Ramalan 12 bulan dari data bulanan tidak sama dengan 12 hari dari data harian.
2. Periksa grafik dan nilai hilang. Jangan mengisi semua nilai hilang tanpa menjelaskan alasannya.
3. Uji stasioneritas, misalnya dengan augmented Dickey-Fuller (ADF). Jika p-value tinggi, differencing dapat diperlukan. Uji dilakukan pada data latih, bukan seluruh data.
4. Pilih orde p, d, q menggunakan ACF, PACF, informasi AIC, atau pencarian grid pada data latih. Jangan memilih orde berdasarkan skor data uji.
5. Periksa residual melalui grafik, autokorelasi, dan uji yang relevan. Residual yang masih berpola menunjukkan model belum menangkap informasi.
6. Bagi data secara kronologis. Data terakhir menjadi data uji. Hitung MAE, RMSE, dan bandingkan dengan baseline seperti naive musiman.

<h2>Contoh kode forecasting dengan ARIMA</h2>

Pasang paket yang diperlukan di lingkungan Python Anda.

<pre class="article-code" tabindex="0" role="region" aria-label="Perintah pemasangan scikit-learn dan statsmodels"><code class="language-bash">python -m pip install scikit-learn statsmodels
</code></pre>

Kode berikut meresample data CO2 mingguan menjadi bulanan, menginterpolasi bulan yang kosong, lalu memakai 24 bulan terakhir sebagai data uji. Data latih dipakai untuk melatih model dan data uji hanya dipakai untuk evaluasi akhir.

<pre class="article-code" tabindex="0" role="region" aria-label="Contoh kode Python forecasting dengan ARIMA"><code class="language-python">import numpy as np
from sklearn.metrics import mean_absolute_error, mean_squared_error
from statsmodels.datasets import co2
from statsmodels.tsa.arima.model import ARIMA
from statsmodels.tsa.stattools import adfuller

seri = (
    co2.load_pandas()
    .data["co2"]
    .resample("MS")
    .mean()
    .interpolate()
)

train, test = seri.iloc[:-24], seri.iloc[-24:]
p_value = adfuller(train)[1]
print("p-value ADF (data latih):", round(p_value, 3))

model = ARIMA(
    train,
    order=(1, 1, 1),
    seasonal_order=(1, 1, 1, 12),
)
fit = model.fit()
pred = fit.forecast(steps=len(test))

naive = np.tile(train.iloc[-12:].to_numpy(), 2)
rmse_naive = np.sqrt(mean_squared_error(test, naive))
print("RMSE naive musiman:", round(rmse_naive, 2))

mae = mean_absolute_error(test, pred)
rmse = np.sqrt(mean_squared_error(test, pred))
print("MAE:", round(mae, 2))
print("RMSE:", round(rmse, 2))
print("Ramalan 3 bulan pertama:")
print(pred.head(3).round(1).to_string())
</code></pre>

Hasil yang kami dapatkan saat menjalankan kode dengan Python 3.13.18, scikit-learn 1.10.0, dan statsmodels 0.14.6 maupun 0.15.0:

<pre class="article-code article-output" tabindex="0" role="region" aria-label="Output contoh forecasting dengan ARIMA"><code>p-value ADF (data latih): 0.999
RMSE naive musiman: 2.07
MAE: 0.33
RMSE: 0.41
Ramalan 3 bulan pertama:
2000-01-01    369.0
2000-02-01    369.8
2000-03-01    370.7
Freq: MS
</code></pre>

<h2>Membaca hasil dan membandingkan baseline</h2>

p-value ADF data latih 0,999 berarti data CO2 bulanan pada periode latih belum stasioner pada bentuk aslinya. Nilai ini konsisten dengan adanya tren naik. Differencing d=1 dan D=1 dipakai agar model bekerja pada perubahan data. Keputusan itu tidak cukup hanya dari satu uji; grafik dan perilaku residual tetap perlu diperiksa.

Pada data uji 24 bulan, MAE 0,33 dan RMSE 0,41. RMSE naive musiman 2,07 dihitung dengan mengulang pola 12 bulan terakhir data latih. ARIMA menghasilkan kesalahan lebih kecil pada pembagian data contoh ini, tetapi bukan bukti bahwa metode itu selalu lebih baik. Hasil dapat berubah bila periode latih, orde, atau versi pustaka berbeda.

MAE mudah dibaca karena memiliki satuan yang sama dengan data. RMSE memberi bobot lebih besar pada kesalahan besar. Laporkan keduanya bila relevan dan jelaskan mengapa keduanya dipakai. Jika nilai aktual dekat nol, MAPE dapat meledak sehingga tidak selalu cocok. Tampilkan juga grafik ramalan beserta interval prediksi bila tersedia.

<h2>Menghindari kesalahan yang sering muncul</h2>

Jangan mengacak data waktu saat membagi latih dan uji. Jika data bulan terakhir masuk ke data latih dan bulan sebelumnya masuk ke uji, model mendapat informasi dari masa depan. Kesalahan ini membuat evaluasi terlalu tinggi dan tidak mewakili penggunaan nyata.

Jangan memilih orde ARIMA berulang kali berdasarkan skor data uji. Data uji sebaiknya disimpan untuk evaluasi akhir setelah kandidat dipilih melalui data latih dan validasi. Untuk skripsi, catat semua kandidat dan alasan pemilihannya agar proses dapat direproduksi.

Model pada kode ini sudah merupakan SARIMA dengan orde (1, 1, 1)(1, 1, 1, 12). Jika pola musiman belum tertangkap dengan baik atau residual masih berpola, coba orde lain dan bandingkan hasilnya pada data latih atau validasi. LSTM dapat menjadi alternatif, terutama untuk data besar dan pola non-linear, tetapi memerlukan arsitektur, normalisasi, dan tuning yang lebih panjang. LSTM tidak otomatis lebih baik dari ARIMA.

Untuk label kategori yang tidak terikat urutan waktu, baca [contoh klasifikasi Random Forest untuk skripsi](/blog/klasifikasi-random-forest-untuk-skripsi). Pilih metode berdasarkan pertanyaan penelitian dan struktur data, bukan karena satu model sedang populer.

<h2>Pendampingan olah data dan metode</h2>

Braincore membantu pendampingan olah data dan metode penelitian, termasuk penyusunan evaluasi model forecasting. Kami tidak mengerjakan skripsi atas nama mahasiswa. Jika Anda perlu membahas data penelitian dan rencana analisisnya, gunakan layanan konsultasi Braincore untuk mendiskusikan ruang lingkup pendampingan.

<a class="article-cta" href="/consultation">Diskusikan pendampingan forecasting skripsi</a>
