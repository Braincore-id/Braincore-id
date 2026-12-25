---
title: "Analisis Sentimen Python: Contoh untuk Skripsi"
seoTitle: "Analisis Sentimen Python: Contoh untuk Skripsi"
description: "Contoh analisis sentimen Python untuk ulasan bahasa Indonesia: pelabelan, stopword Sastrawi, TF-IDF, Naive Bayes, dan SVM, lengkap dengan kodenya."
keywords: "analisis sentimen python, analisis sentimen, analisis sentimen skripsi, analisis sentimen naive bayes, stopword bahasa indonesia"
published: "2026-12-24"
cover:
  src: "/static/images/blog/analisis-sentimen-python.webp"
  width: 1200
  height: 630
  alt: "Garis mendatar yang diurutkan dari kata berbobot positif ke negatif di kedua sisi sebuah sumbu"
ogImage:
  src: "/static/images/blog/analisis-sentimen-python.webp"
  alt: "Garis mendatar yang diurutkan dari kata berbobot positif ke negatif di kedua sisi sebuah sumbu"
author:
  name: "Eric Julianto"
  url: "https://algonacci.github.io/"
  newTab: true
variant: "current"
articleContent: true
card:
  image:
    src: "/static/images/blog/analisis-sentimen-python.webp"
    width: 1200
    height: 630
    alt: "Garis mendatar yang diurutkan dari kata berbobot positif ke negatif di kedua sisi sebuah sumbu"
  shortTitle: "Analisis Sentimen dengan Python"
  excerpt: "Contoh analisis sentimen ulasan bahasa Indonesia: pelabelan, jebakan stopword Sastrawi, TF-IDF, serta perbandingan Naive Bayes dan SVM."
order: 1
sitemap:
  lastmod: "2026-12-24T00:00:00+00:00"
  changefreq: "monthly"
  priority: "0.8"
---

Analisis sentimen dengan Python bisa dikerjakan dengan empat langkah: memberi label pada ulasan, membersihkan teks, mengubah teks menjadi angka dengan TF-IDF, lalu melatih model klasifikasi seperti Naive Bayes atau SVM. Untuk bahasa Indonesia, langkah yang perlu diwaspadai adalah penghapusan stopword. Daftar stopword bawaan Sastrawi memuat kata "tidak" dan "belum", sehingga "pelayanan belum memuaskan" berubah menjadi "pelayanan memuaskan".

Artikel ini menunjukkan masalah itu dengan kode yang bisa Anda jalankan, lalu memberi susunan pipeline yang lebih aman untuk skripsi.

## Memberi label sebelum menyentuh model

Model belajar dari label, jadi kualitas label membatasi hasil akhirnya. Rating bintang bisa dipakai sebagai label awal, tetapi periksa contohnya. Ulasan bintang lima berisi "tolong diperbaiki, sering keluar sendiri" tidak cocok diberi label positif.

Cara yang lebih mudah dipertahankan saat sidang adalah melibatkan dua pelabel yang bekerja terpisah. Tulis aturan pelabelan satu halaman, lalu ukur kesepakatannya dengan Cohen's kappa. Contoh berikut memakai 100 ulasan rekaan. Kedua pelabel sepakat pada 80 ulasan.

```python
from sklearn.metrics import cohen_kappa_score

pelabel_a = ["positif"] * 45 + ["negatif"] * 35 + ["positif"] * 12 + ["negatif"] * 8
pelabel_b = ["positif"] * 45 + ["negatif"] * 35 + ["negatif"] * 12 + ["positif"] * 8
print(round(cohen_kappa_score(pelabel_a, pelabel_b), 3))
```

Hasilnya 0,597, jauh di bawah angka kesepakatan 80 persen, karena kappa mengurangi kesepakatan yang bisa terjadi secara kebetulan. [Dokumentasi scikit-learn](https://scikit-learn.org/stable/modules/model_evaluation.html) menyebut nilai di atas 0,8 umumnya dianggap kesepakatan yang baik. Kalau nilai Anda rendah, baca bersama ulasan yang berbeda label, perjelas aturannya, lalu labeli ulang. Laporkan nilai kappa sebelum dan sesudah perbaikan.

## Menguji stopword Sastrawi pada kalimat ingkar

[Sastrawi untuk Python](https://github.com/har07/PySastrawi) banyak dipakai untuk mengembalikan kata berimbuhan ke kata dasarnya. Pustaka ini juga membawa penghapus stopword. Pasang paketnya lebih dulu.

```bash
python -m pip install scikit-learn Sastrawi
```

Lalu jalankan penghapus stopword pada beberapa kalimat pendek.

```python
from Sastrawi.StopWordRemover.StopWordRemoverFactory import StopWordRemoverFactory

pabrik = StopWordRemoverFactory()
daftar = pabrik.get_stop_words()
print([k for k in ["tidak", "belum", "tanpa", "bukan", "kurang"] if k in daftar])

penghapus = pabrik.create_stop_word_remover()
for kalimat in [
    "pelayanan belum memuaskan",
    "barang tidak rusak",
    "aplikasi ini tidak bagus",
]:
    print(kalimat, "->", penghapus.remove(kalimat))
```

Keluaran dari Sastrawi 1.0.1:

```text
['tidak', 'belum', 'tanpa']
pelayanan belum memuaskan -> pelayanan memuaskan
barang tidak rusak -> barang rusak
aplikasi ini tidak bagus -> aplikasi tidak bagus
```

Dua kalimat pertama berbalik makna. Kalimat ketiga memperlihatkan masalah lain: ketika dua stopword berurutan, di sini "ini tidak", hanya kata pertama yang terhapus. Artinya, perlakuan terhadap kata "tidak" bergantung pada kata di depannya. Hasil seperti itu sulit dijelaskan di bab metode.

### Periksa juga hasil pemotongan imbuhan

Pemotongan imbuhan atau stemming membuat beberapa bentuk kata dihitung sebagai satu fitur. Sastrawi mengubah "mengecewakan" dan "kekecewaan" menjadi "kecewa", dan itu membantu. Namun, versi yang sama mengubah "memuaskan" menjadi "muas" dan "kepuasan" menjadi "puas", sehingga dua kata yang semakna tetap terpisah.

Contoh yang lebih berisiko adalah "diperbaiki" yang menjadi "baik". Ulasan "tolong diperbaiki" kemudian ikut menyumbang kata yang biasanya muncul di ulasan positif. Cobalah kata-kata yang paling sering muncul di data Anda sebelum memutuskan memakai stemming.

```python
from Sastrawi.Stemmer.StemmerFactory import StemmerFactory

pemotong = StemmerFactory().create_stemmer()
for kata in ["mengecewakan", "kekecewaan", "memuaskan", "kepuasan", "diperbaiki"]:
    print(kata, "->", pemotong.stem(kata))
```

### Lisensi kamus Sastrawi

Kode PySastrawi berlisensi MIT, tetapi kamus kata dasarnya berasal dari Kateglo dengan lisensi CC-BY-NC-SA 3.0. Periksa syarat nonkomersial itu sebelum memakai Sastrawi di produk komersial.

## Membandingkan tiga cara menyiapkan fitur

Kode berikut membuat 300 ulasan pendek yang semuanya berbeda. Sekitar 40 persen memakai kata "tidak", dan kata itu membalik makna kata sifat sesudahnya. Data buatan dipilih agar jawaban yang benar diketahui pasti dan Anda bisa mengulang percobaan ini tanpa mengunduh apa pun.

```python
import random

from Sastrawi.StopWordRemover.StopWordRemoverFactory import StopWordRemoverFactory
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline
from sklearn.svm import LinearSVC

random.seed(42)
topik = ["aplikasi", "pengiriman", "admin", "kemasan", "pembayaran", "tampilan"]
baik = ["bagus", "cepat", "rapi", "ramah", "mudah", "memuaskan"]
buruk = ["jelek", "lambat", "berantakan", "kasar", "sulit", "mengecewakan"]
pembuka = ["", "menurut saya ", "sejauh ini ", "jujur saja "]


def ulasan(label):
    ingkar = random.random() < 0.3
    kata = baik if (label == "positif") != ingkar else buruk
    isi = f"{random.choice(topik)} {'tidak ' if ingkar else ''}{random.choice(kata)}"
    return random.choice(pembuka) + isi


data = {}
while len(data) < 300:
    label = random.choice(["positif", "negatif"])
    data[ulasan(label)] = label
teks, label = list(data), list(data.values())

stopword = StopWordRemoverFactory().get_stop_words()
aman = [k for k in stopword if k not in {"tidak", "belum", "tanpa", "nggak"}]
fitur = {
    "stopword Sastrawi": dict(stop_words=stopword),
    "negasi dipertahankan": dict(stop_words=aman),
    "negasi + bigram": dict(stop_words=aman, ngram_range=(1, 2)),
}
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
print(label.count("positif"), "positif,", label.count("negatif"), "negatif")
print(sum("tidak" in t.split() for t in teks), "kalimat memakai kata tidak")
for nama, opsi in fitur.items():
    for model in (MultinomialNB(), LinearSVC()):
        pipa = make_pipeline(TfidfVectorizer(**opsi), model)
        skor = cross_val_score(pipa, teks, label, cv=cv, scoring="f1_macro")
        print(f"{nama:22}{type(model).__name__:15}{skor.mean():.3f}")
```

Data yang terbentuk berisi 140 ulasan positif dan 160 negatif, dengan 119 kalimat memakai kata "tidak". Rata-rata F1 makro dari lima lipatan, dijalankan dengan Python 3.13.17 dan scikit-learn 1.10.0:

| Fitur | Naive Bayes | SVM linear |
|---|---|---|
| Stopword Sastrawi apa adanya | 0,520 | 0,548 |
| Kata ingkar dipertahankan, kata tunggal | 0,538 | 0,548 |
| Kata ingkar dipertahankan, ditambah bigram | 0,949 | 0,997 |

### Mengapa mempertahankan kata "tidak" saja belum cukup

Baris kedua hampir tidak berubah dari baris pertama. TF-IDF dengan kata tunggal menghitung "tidak" dan "bagus" secara terpisah, tanpa tahu bahwa keduanya bersebelahan. Bigram menambahkan pasangan "tidak bagus" sebagai satu fitur, sehingga model bisa memberi bobot negatif pada pasangan itu. Panduan scikit-learn menjelaskan bigram sebagai cara [mempertahankan sebagian informasi urutan kata](https://scikit-learn.org/stable/modules/feature_extraction.html).

### Batas dari percobaan ini

Skor 0,997 berasal dari kalimat pendek dengan kosakata terbatas. Ulasan asli memuat salah ketik, singkatan, sindiran, dan dua pendapat dalam satu kalimat, jadi jangan menargetkan angka tersebut. Selisih antarbaris pada data Anda juga bisa jauh lebih kecil. Yang perlu ditiru adalah cara membandingkannya: data sama, lipatan sama, dan hanya satu hal yang diubah.

## Mengganti data contoh dengan data sendiri

Simpan ulasan dalam berkas CSV dengan kolom `teks` dan `label`, lalu ganti bagian pembuat data dengan kode berikut. Potongan ini membuang teks yang sama persis setelah huruf kecil dan spasi diseragamkan.

```python
import csv

data = {}
with open("ulasan.csv", encoding="utf-8", newline="") as berkas:
    for baris in csv.DictReader(berkas):
        kunci = " ".join(baris["teks"].lower().split())
        if kunci:
            data[kunci] = baris["label"].strip()
teks, label = list(data), list(data.values())
```

Ulasan kembar perlu dibuang karena salinan yang sama bisa masuk ke data latih dan data uji sekaligus. Model lalu terlihat pintar padahal hanya mengingat. Kalau dua ulasan kembar memiliki label berbeda, kode di atas menyimpan label terakhir, jadi periksa kasus itu secara manual.

Biarkan `TfidfVectorizer` tetap di dalam `make_pipeline`. Dengan begitu kosakata dan bobot TF-IDF dihitung ulang hanya dari data latih pada setiap lipatan.

## Memilih Naive Bayes atau SVM

Jalankan keduanya dan laporkan keduanya. Naive Bayes multinomial [memang lazim dipakai untuk klasifikasi teks](https://scikit-learn.org/stable/modules/naive_bayes.html) dan cepat dilatih, sehingga cocok sebagai pembanding awal. Pada percobaan di atas SVM linear sedikit lebih tinggi, tetapi itu hanya berlaku untuk data buatan tersebut.

Judul skripsi yang membandingkan dua algoritma menjadi lebih kuat bila Anda juga membahas jenis kesalahannya. Ambil 20 ulasan yang salah ditebak, kelompokkan penyebabnya, misalnya ingkar, sindiran, atau label yang keliru, lalu hitung jumlah tiap kelompok. Panduan [membaca confusion matrix 2x2 dan 3x3](/blog/cara-membaca-confusion-matrix) membantu bila Anda memakai kelas netral.

## Daftar periksa untuk bab metode

- Sumber ulasan, rentang tanggal, dan jumlah sebelum serta sesudah penyaringan
- Aturan pelabelan, jumlah pelabel, dan nilai kappa
- Daftar stopword yang dipakai, termasuk kata ingkar yang dikeluarkan dari daftar
- Rentang n-gram, versi pustaka, dan `random_state`
- F1 makro per lipatan beserta hasil model pembanding

Braincore mengerjakan [proyek machine learning](/jasa-machine-learning), mulai dari pembuatan model sampai deployment. Untuk penelitian, pendampingannya mencakup olah data dan metode, dan kami tidak mengerjakan skripsi atas nama mahasiswa.
