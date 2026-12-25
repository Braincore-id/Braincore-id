---
title: "Cara Membaca Confusion Matrix 2x2 dan 3x3"
seoTitle: "Cara Membaca Confusion Matrix 2x2 dan 3x3"
description: "Cara membaca confusion matrix 2x2 dan 3x3, menghitung TP, FP, FN, presisi, dan recall per kelas, lengkap dengan kode scikit-learn dan contoh laporannya."
keywords: "cara membaca confusion matrix, confusion matrix, confusion matrix 3x3, confusion matrix adalah, presisi dan recall"
published: "2026-12-24"
cover:
  src: "/static/images/blog/cara-membaca-confusion-matrix.webp"
  width: 1200
  height: 630
  alt: "Matriks tiga kali tiga dengan garis rapat di diagonal dan garis jarang di luar diagonal"
ogImage:
  src: "/static/images/blog/cara-membaca-confusion-matrix.webp"
  alt: "Matriks tiga kali tiga dengan garis rapat di diagonal dan garis jarang di luar diagonal"
author:
  name: "Dian Alhusari"
  url: "https://www.linkedin.com/in/dian-alhusari-2500b71b6"
  newTab: true
variant: "current"
articleContent: true
card:
  image:
    src: "/static/images/blog/cara-membaca-confusion-matrix.webp"
    width: 1200
    height: 630
    alt: "Matriks tiga kali tiga dengan garis rapat di diagonal dan garis jarang di luar diagonal"
  shortTitle: "Cara Membaca Confusion Matrix"
  excerpt: "Menghitung TP, FP, FN, presisi, dan recall dari confusion matrix 2x2 dan 3x3, dengan kode scikit-learn dan contoh kalimat laporan."
order: 2
sitemap:
  lastmod: "2026-12-24T00:00:00+00:00"
  changefreq: "monthly"
  priority: "0.8"
---

Cara membaca confusion matrix dimulai dari diagonalnya. Angka di diagonal adalah prediksi yang benar, sedangkan angka di luar diagonal adalah kesalahan. Pada keluaran scikit-learn, baris menunjukkan kelas sebenarnya dan kolom menunjukkan kelas hasil prediksi. Aturan ini berlaku sama untuk matriks 2x2, 3x3, atau lebih besar. Yang berubah hanya cara menghitung TP, FP, FN, dan TN, karena pada tiga kelas atau lebih keempat angka itu dihitung ulang untuk setiap kelas.

Periksa dulu arah sumbunya sebelum menghitung apa pun. [Panduan evaluasi model scikit-learn](https://scikit-learn.org/stable/modules/model_evaluation.html) menaruh kelas sebenarnya di baris, tetapi mengingatkan bahwa Wikipedia dan rujukan lain bisa memakai susunan sebaliknya. Kalau sumbu tertukar, nilai presisi dan recall Anda ikut tertukar.

## Membaca matriks 2x2

Misalkan sebuah model menyaring 200 pesan pelanggan. Sebanyak 40 pesan memang keluhan dan 160 bukan keluhan. Angka ini contoh buatan supaya mudah dihitung dengan tangan.

| | Diprediksi bukan keluhan | Diprediksi keluhan |
|---|---|---|
| Sebenarnya bukan keluhan | 140 (TN) | 20 (FP) |
| Sebenarnya keluhan | 10 (FN) | 30 (TP) |

Kelas yang ingin ditemukan disebut kelas positif, di sini "keluhan". True positive (TP) adalah 30 keluhan yang tertangkap. False negative (FN) adalah 10 keluhan yang lolos. False positive (FP) adalah 20 pesan biasa yang salah ditandai, dan true negative (TN) adalah 140 pesan biasa yang dibiarkan lewat dengan benar.

Dari empat angka itu Anda bisa menghitung metrik berikut.

- Akurasi = (TP + TN) / semua data = 170 / 200 = 0,850
- Presisi = TP / (TP + FP) = 30 / 50 = 0,600
- Recall = TP / (TP + FN) = 30 / 40 = 0,750
- F1 = 2 x presisi x recall / (presisi + recall) = 0,667

Presisi 0,600 berarti dari 10 pesan yang ditandai sebagai keluhan, 6 memang keluhan. Recall 0,750 berarti dari 4 keluhan yang masuk, 3 tertangkap.

Akurasi 0,850 terdengar tinggi sampai Anda membandingkannya dengan model yang selalu menjawab "bukan keluhan". Model malas itu benar pada 160 dari 200 pesan, jadi akurasinya 0,800 tanpa menemukan satu keluhan pun. Selisihnya hanya 0,050. Karena itu, tulis akurasi bersama pembanding kelas mayoritas, terutama bila jumlah data antarkelas timpang.

## Urutan label yang sering membuat salah baca

Kalau Anda tidak menyebut urutan label, scikit-learn [mengurutkannya sendiri](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html). Untuk teks, urutannya alfabetis. Label "bukan" dan "keluhan" kebetulan menghasilkan urutan negatif lalu positif. Label "ada" dan "tidak ada" menghasilkan kebalikannya, sehingga sel kiri atas berisi TP, padahal banyak tutorial menyebut sel itu TN.

Tulis parameter `labels` secara eksplisit agar urutannya tidak bergantung pada ejaan.

```python
from sklearn.metrics import classification_report, confusion_matrix

aktual = ["keluhan"] * 40 + ["bukan"] * 160
prediksi = (
    ["keluhan"] * 30 + ["bukan"] * 10
    + ["keluhan"] * 20 + ["bukan"] * 140
)
label = ["bukan", "keluhan"]

cm = confusion_matrix(aktual, prediksi, labels=label)
tn, fp, fn, tp = cm.ravel()
print(cm)
print("TN", tn, "FP", fp, "FN", fn, "TP", tp)
print(classification_report(aktual, prediksi, labels=label, digits=3))
```

Kode ini mencetak matriks `[[140 20] [10 30]]` dan nilai yang sama dengan hitungan tangan di atas. Perintah `ravel()` membuka matriks baris demi baris, jadi urutan `tn, fp, fn, tp` hanya benar bila kelas negatif ditulis lebih dulu di `labels`.

## Membaca matriks 3x3

Untuk contoh tiga kelas, kami memakai dataset wine bawaan scikit-learn. Isinya [178 sampel dalam tiga kelas](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_wine.html), masing-masing 59, 71, dan 48 sampel. Modelnya K-Nearest Neighbors yang sengaja dijalankan tanpa penskalaan fitur supaya kesalahannya cukup banyak untuk dibaca.

```python
from sklearn.datasets import load_wine
from sklearn.metrics import classification_report, confusion_matrix
from sklearn.model_selection import StratifiedKFold, cross_val_predict
from sklearn.neighbors import KNeighborsClassifier

X, y = load_wine(return_X_y=True)
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
pred = cross_val_predict(KNeighborsClassifier(n_neighbors=5), X, y, cv=cv)

cm = confusion_matrix(y, pred)
print(cm)
for k in range(3):
    tp = cm[k, k]
    fp = cm[:, k].sum() - tp
    fn = cm[k, :].sum() - tp
    tn = cm.sum() - tp - fp - fn
    print(k, "TP", tp, "FP", fp, "FN", fn, "TN", tn)
print(classification_report(y, pred, digits=3))
```

Hasilnya dengan Python 3.13.17 dan scikit-learn 1.10.0:

| | Prediksi 0 | Prediksi 1 | Prediksi 2 | Jumlah |
|---|---|---|---|---|
| Sebenarnya 0 | 55 | 0 | 4 | 59 |
| Sebenarnya 1 | 6 | 48 | 17 | 71 |
| Sebenarnya 2 | 6 | 24 | 18 | 48 |

### Menghitung TP, FP, FN, dan TN per kelas

Pilih satu kelas, anggap kelas itu positif, lalu gabungkan dua kelas lain sebagai negatif. Untuk kelas 2, langkahnya seperti ini.

1. TP adalah sel diagonal kelas 2, yaitu 18.
2. FN adalah sisa baris kelas 2, yaitu 6 + 24 = 30.
3. FP adalah sisa kolom kelas 2, yaitu 4 + 17 = 21.
4. TN adalah semua sel yang tidak berada di baris maupun kolom kelas 2, yaitu 55 + 0 + 6 + 48 = 109.

Presisi kelas 2 menjadi 18 / 39 = 0,462 dan recall-nya 18 / 48 = 0,375. Ulangi langkah yang sama untuk kelas lain.

| Kelas | TP | FP | FN | TN | Presisi | Recall | F1 |
|---|---|---|---|---|---|---|---|
| 0 | 55 | 12 | 4 | 107 | 0,821 | 0,932 | 0,873 |
| 1 | 48 | 24 | 23 | 83 | 0,667 | 0,676 | 0,671 |
| 2 | 18 | 21 | 30 | 109 | 0,462 | 0,375 | 0,414 |

Akurasi keseluruhan adalah jumlah diagonal dibagi semua data, yaitu 121 / 178 = 0,680. Angka tunggal itu menyembunyikan fakta bahwa kelas 2 lebih sering salah daripada benar.

### Mencari pasangan kelas yang tertukar

Sel di luar diagonal menunjukkan ke mana kesalahan pergi. Dari 48 sampel kelas 2, sebanyak 24 ditebak sebagai kelas 1. Arah sebaliknya juga terjadi pada 17 sampel. Jadi masalah model ini terpusat pada batas antara kelas 1 dan 2, sementara kelas 0 relatif aman.

Temuan seperti ini memberi arah perbaikan. KNN bekerja dengan jarak, dan fitur wine memiliki rentang angka yang sangat berbeda. Setelah kami menambahkan `StandardScaler` di dalam pipeline dengan pembagian data yang sama, matriksnya berubah menjadi `[[59 0 0] [2 66 3] [0 0 48]]` dan akurasinya 0,972. Kesalahan kelas 2 menjadi kelas 1 hilang.

## Memilih rata-rata makro atau berbobot

Laporan scikit-learn menampilkan dua rata-rata. Rata-rata makro memberi bobot sama untuk setiap kelas, sedangkan rata-rata berbobot mengikuti jumlah sampel per kelas. Pada contoh wine tanpa penskalaan, F1 makro 0,653 dan F1 berbobot 0,669.

Gunakan F1 makro bila kelas kecil sama pentingnya dengan kelas besar. Rata-rata berbobot cocok bila Anda ingin gambaran untuk sebaran data yang sama. Rata-rata mikro tidak perlu dilaporkan terpisah pada kasus seperti ini, karena [nilainya identik dengan akurasi](https://scikit-learn.org/stable/modules/model_evaluation.html) ketika semua label disertakan.

## Menentukan kesalahan mana yang lebih mahal

Presisi dan recall jarang bisa dinaikkan bersamaan tanpa memperbaiki data atau model. Tentukan dulu akibat setiap kesalahan. Pada penyaring keluhan, FN berarti pelanggan marah tidak dilayani, sedangkan FP berarti petugas membaca pesan yang tidak perlu.

Beri taksiran biaya, misalnya Rp50.000 untuk keluhan yang lolos dan Rp2.000 untuk pesan yang dibaca sia-sia. Dengan 10 FN dan 20 FP, biayanya 10 x Rp50.000 + 20 x Rp2.000 = Rp540.000. Model lain dengan 4 FN dan 80 FP hanya berbiaya Rp360.000, walaupun akurasinya turun ke 0,580. Angka rupiah di sini contoh. Untuk proyek sungguhan, minta tim yang menangani keluhan mengisinya.

## Contoh kalimat untuk bab hasil

Templat berikut bisa Anda sesuaikan untuk skripsi atau laporan proyek.

> Model memperoleh akurasi [nilai], dibandingkan [nilai] bila seluruh data diprediksi sebagai kelas mayoritas. Recall terendah terdapat pada kelas [nama], yaitu [nilai]. Dari [jumlah] data kelas tersebut, [jumlah] diprediksi sebagai kelas [nama]. Kesalahan ini diduga berkaitan dengan [alasan yang diperiksa pada data].

Sertakan matriksnya dalam bentuk jumlah, bukan hanya persentase, supaya penguji bisa menghitung ulang. Contoh lengkap dari pelatihan sampai evaluasi ada di artikel [klasifikasi Random Forest untuk skripsi](/blog/klasifikasi-random-forest-untuk-skripsi). Kalau data Anda berupa teks, lanjutkan ke [contoh analisis sentimen dengan Python](/blog/analisis-sentimen-python).

Bila hasil evaluasi Anda sulit dijelaskan, bawa matriks dan contoh data yang salah tebak ke [konsultasi Braincore](/consultation). Tersedia pilihan lewat chat dan konferensi video.
