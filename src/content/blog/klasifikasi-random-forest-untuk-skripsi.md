---
title: "Klasifikasi dengan Random Forest untuk Skripsi: Contoh Python"
seoTitle: "Klasifikasi dengan Random Forest untuk Skripsi: Contoh Python"
description: "Contoh klasifikasi dengan Random Forest untuk skripsi memakai Python: menyiapkan data, cross-validation, membaca confusion matrix, dan mengevaluasi model."
keywords: "klasifikasi skripsi, random forest untuk skripsi, contoh python klasifikasi, metode klasifikasi skripsi"
published: "2026-12-20"
cover:
  src: "/static/images/blog/klasifikasi-random-forest-untuk-skripsi.webp"
  width: 1200
  height: 630
  alt: "Infografik tiga pohon keputusan dalam Random Forest yang memberi suara untuk menentukan kelas"
ogImage:
  src: "/static/images/blog/klasifikasi-random-forest-untuk-skripsi.webp"
  alt: "Random Forest untuk klasifikasi skripsi, dengan ilustrasi voting pohon"
author:
  name: "Safrizal Ardana Ardiyansa"
  url: "https://www.linkedin.com/in/safrizal"
  newTab: true
variant: "current"
articleContent: true
card:
  image:
    src: "/static/images/blog/klasifikasi-random-forest-untuk-skripsi.webp"
    width: 1200
    height: 630
    alt: "Infografik tiga pohon keputusan dalam Random Forest yang memberi suara untuk menentukan kelas"
  shortTitle: "Klasifikasi dengan Random Forest untuk Skripsi"
  excerpt: "Contoh klasifikasi untuk skripsi: menyiapkan data, cross-validation, membaca confusion matrix, dan mengevaluasi Random Forest dengan Python."
order: 2
sitemap:
  lastmod: "2026-12-20T00:00:00+00:00"
  changefreq: "monthly"
  priority: "0.8"
---

Klasifikasi adalah metode machine learning untuk menempatkan data ke dalam kelas yang sudah ditentukan. Dalam skripsi, pertanyaan seperti apakah data ini termasuk kategori A atau B dapat dijawab dengan klasifikasi bila tersedia data berlabel. Random Forest dapat menjadi pilihan awal untuk data tabular karena mampu memodelkan hubungan non-linear dan menyediakan ukuran kontribusi fitur.

Artikel ini menunjukkan contoh kerja klasifikasi dengan Random Forest untuk skripsi memakai Python. Data yang dipakai adalah data bawaan scikit-learn, bukan data penelitian Anda. Alurnya dapat diganti dengan dataset sendiri setelah Anda memahami arti setiap langkah.

<h2>Cara kerja Random Forest</h2>

Random Forest membangun banyak pohon keputusan. Setiap pohon dilatih pada sampel bootstrap, yaitu sampel acak dengan pengembalian dari data latih. Saat membagi simpul, pohon hanya mempertimbangkan sebagian fitur acak. Untuk klasifikasi, hasil akhir ditentukan melalui voting mayoritas dari pohon-pohon tersebut.

Karena setiap pohon melihat sampel dan fitur yang sedikit berbeda, kesalahan satu pohon dapat diredam oleh pohon lain. Random Forest biasanya tidak memerlukan penskalaan fitur. Praproses tetap diperlukan: nilai hilang, kategori, duplikat, dan fitur yang tidak relevan perlu diperiksa sebelum model dilatih.

<h2>Kapan metode ini cocok untuk skripsi?</h2>

Pilih Random Forest jika label terdefinisi jelas, data tersedia dalam bentuk tabel, dan hubungan antara fitur dan kelas mungkin tidak linear. Model ini juga berguna ketika Anda perlu memahami fitur mana yang paling berkontribusi melalui feature importance. Feature importance bukan bukti kausalitas, jadi tafsirkan sebagai petunjuk, bukan sebab.

Jika tujuan penelitian menuntut interpretasi koefisien atau arah pengaruh, regresi logistik dapat lebih sesuai. SVM dapat menjadi pembanding jika Anda ingin menguji batas keputusan dengan margin. Keduanya perlu dievaluasi dengan pembagian data yang sama agar perbandingan adil.

Untuk data deret waktu yang pertanyaannya memperkirakan nilai mendatang, forecasting lebih tepat. Anda dapat membaca [contoh forecasting dengan ARIMA untuk skripsi](/blog/forecasting-arima-untuk-skripsi) setelah menyelesaikan contoh klasifikasi ini.

<h2>Menyiapkan data tanpa bocor ke data uji</h2>

Pisahkan data latih dan data uji sebelum melakukan pemilihan fitur, imputasi, atau penanganan ketidakseimbangan kelas. Jika langkah tersebut dihitung dari seluruh data, informasi dari data uji masuk ke pelatihan dan skor evaluasi menjadi terlalu optimistis. Keadaan itu disebut data leakage.

Gunakan pembagian berstrata agar proporsi kelas pada data latih dan uji tetap mirip. Pada contoh ini pembagian dilakukan 80 persen latih dan 20 persen uji dengan random\_state tetap. Random\_state membuat hasil dapat direproduksi. Proporsi tersebut bukan aturan mutlak; pada data kecil, cross-validation dapat memberi gambaran yang lebih stabil.

<h2>Contoh kode klasifikasi Random Forest</h2>

Pasang scikit-learn terlebih dahulu di lingkungan Python Anda.

<pre class="article-code" tabindex="0" role="region" aria-label="Perintah pemasangan scikit-learn"><code class="language-bash">python -m pip install scikit-learn
</code></pre>

Kode berikut dapat dijalankan dari awal. Data breast cancer bawaan scikit-learn dipakai sebagai contoh karena sudah berlabel dan tersedia setelah paket terpasang. Kelasnya adalah malignant dan benign.

<pre class="article-code" tabindex="0" role="region" aria-label="Contoh kode Python klasifikasi Random Forest"><code class="language-python">from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
)
from sklearn.model_selection import (
    StratifiedKFold,
    cross_val_score,
    train_test_split,
)

data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data,
    data.target,
    test_size=0.2,
    stratify=data.target,
    random_state=42,
)

model = RandomForestClassifier(
    n_estimators=200,
    class_weight="balanced",
    random_state=42,
)

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
scores = cross_val_score(
    model, X_train, y_train, cv=cv, scoring="f1_macro"
)
print(
    "F1 makro CV:",
    round(scores.mean(), 3),
    "+/-",
    round(scores.std(), 3),
)

model.fit(X_train, y_train)
pred = model.predict(X_test)
print("Akurasi:", round(accuracy_score(y_test, pred), 3))
print("Confusion matrix:")
print(confusion_matrix(y_test, pred))
print(
    classification_report(
        y_test,
        pred,
        target_names=data.target_names,
        digits=3,
    )
)
</code></pre>

Hasil ringkas yang kami dapatkan saat menjalankan kode dengan Python 3.13.18 dan scikit-learn 1.10.0:

<pre class="article-code article-output" tabindex="0" role="region" aria-label="Output ringkas contoh klasifikasi Random Forest"><code>F1 makro CV: 0.958 +/- 0.016
Akurasi: 0.947
Confusion matrix:
[[40  2]
 [ 4 68]]
</code></pre>

<h2>Cara membaca hasil evaluasi</h2>

F1 makro pada cross-validation memberi rata-rata keseimbangan presisi dan recall untuk setiap kelas. Nilai 0,958 dengan simpangan 0,016 menunjukkan performa yang cukup konsisten pada lima lipatan data latih contoh. Data uji kemudian dipakai sekali untuk mengukur akurasi akhir 0,947.

Confusion matrix menunjukkan 40 data kelas malignant diprediksi benar dan 2 salah menjadi benign. Sebanyak 4 data benign diprediksi salah menjadi malignant, sedangkan 68 lainnya benar. Laporan lengkap dari kode juga menampilkan presisi 0,909 dan recall 0,952 untuk kelas malignant, serta presisi 0,971 dan recall 0,944 untuk kelas benign.

Angka tersebut berlaku untuk data dan pembagian contoh di atas. Jangan menjadikannya klaim umum tentang performa Random Forest atau menggantikannya sebagai kesimpulan skripsi tanpa menjalankan data penelitian sendiri. Hasil dapat berubah menurut versi pustaka, pembagian data, dan hyperparameter.

Perhatikan jenis kesalahan yang lebih merugikan penelitian Anda. Akurasi tinggi dapat menutupi recall rendah pada kelas minoritas. Laporkan presisi, recall, F1, dan confusion matrix agar pembaca dapat menilai model secara utuh. Bandingkan juga dengan baseline, misalnya model yang selalu memprediksi kelas mayoritas, agar skor model memiliki pembanding yang bermakna.

<h2>Menyusun metode untuk bab 3</h2>

Bagian metode sebaiknya menjelaskan sumber data, definisi label, jumlah sampel per kelas, fitur, praproses, pembagian data, hyperparameter, dan metrik evaluasi. Sebutkan alasan memilih Random Forest dan cantumkan versi pustaka yang dipakai. Nilai n\_estimators=200, class\_weight="balanced", dan random\_state=42 adalah keputusan yang harus dijelaskan, bukan sekadar disalin.

Jika Anda memilih SVM sebagai pembanding, ingat bahwa SVM berbasis jarak sehingga fitur numerik biasanya perlu distandardisasi. Scaling harus dipasang di dalam pipeline agar dihitung hanya dari data latih pada setiap lipatan. Laporkan hasil kedua model dengan skema validasi yang sama. Keterbatasan data, ketidakseimbangan kelas, dan risiko bias juga perlu dibahas di bab pembahasan.

<h2>Pendampingan olah data dan metode</h2>

Braincore menyediakan pendampingan olah data dan metode untuk penelitian, termasuk membantu memeriksa rancangan evaluasi dan menjalankan analisis pada data penelitian Anda. Kami tidak mengerjakan skripsi atas nama mahasiswa. Jika Anda membutuhkan bantuan membaca hasil, menyusun rancangan evaluasi, atau menjalankan analisis data sendiri, diskusikan kebutuhannya melalui konsultasi Braincore.

<a class="article-cta" href="/consultation">Diskusikan pendampingan olah data skripsi</a>
