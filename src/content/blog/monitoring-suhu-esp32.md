---
title: "Monitoring Suhu ESP32 dan DHT22 dengan Alarm"
seoTitle: "Monitoring Suhu ESP32 dan DHT22 dengan Alarm"
description: "Monitoring suhu ESP32 dan DHT22: rangkaian, kode Arduino, server Python penyimpan data, serta alarm yang tahan lonjakan sesaat dan tahu saat alat mati."
keywords: "monitoring suhu esp32, esp32 dht22, project esp32, monitoring suhu dan kelembaban berbasis iot, alat monitoring suhu"
published: "2026-12-24"
cover:
  src: "/static/images/blog/monitoring-suhu-esp32.webp"
  width: 1200
  height: 630
  alt: "Kurva suhu sehari dengan satu lonjakan sesaat dan satu bagian yang bertahan di atas batas"
ogImage:
  src: "/static/images/blog/monitoring-suhu-esp32.webp"
  alt: "Kurva suhu sehari dengan satu lonjakan sesaat dan satu bagian yang bertahan di atas batas"
author:
  name: "Azzar Budiyanto"
  url: "https://www.linkedin.com/in/azzar-budiyanto"
  newTab: true
variant: "current"
articleContent: true
card:
  image:
    src: "/static/images/blog/monitoring-suhu-esp32.webp"
    width: 1200
    height: 630
    alt: "Kurva suhu sehari dengan satu lonjakan sesaat dan satu bagian yang bertahan di atas batas"
  shortTitle: "Monitoring Suhu ESP32 dan DHT22"
  excerpt: "Rangkaian, kode Arduino, dan server Python untuk memantau suhu dengan ESP32, termasuk alarm yang tahan lonjakan sesaat dan tahu saat alat berhenti mengirim."
order: 5
sitemap:
  lastmod: "2026-12-24T00:00:00+00:00"
  changefreq: "monthly"
  priority: "0.8"
---

Monitoring suhu dengan ESP32 membutuhkan tiga bagian: sensor DHT22 yang membaca suhu, program di ESP32 yang mengirim hasilnya lewat WiFi, dan server yang menyimpan data serta memutuskan kapan alarm berbunyi. Bagian ketiga sering terlewat. Tanpa server yang memeriksa kiriman, layar akan menampilkan angka terakhir terus-menerus walaupun alatnya sudah mati.

Tutorial ini membangun ketiganya untuk satu titik ukur di sebuah gudang contoh. Program servernya sudah kami jalankan dengan pembacaan tiruan. Program ESP32 sudah kami kompilasi dan jalankan di simulator Wokwi, belum di papan fisik.

## Alat dan rangkaian

Siapkan papan ESP32, sensor DHT22 atau AM2302, resistor 10 kiloohm, dan beberapa kabel. DHT22 [membaca -40 sampai 80 derajat Celsius dengan ketelitian sekitar 0,5 derajat](https://learn.adafruit.com/dht), paling cepat sekali setiap dua detik. DHT11 lebih murah, tetapi ketelitiannya sekitar 2 derajat dan rentangnya hanya 0 sampai 50 derajat. Untuk gudang yang batasnya ketat, selisih itu berpengaruh.

| Kaki DHT22 | Sambungkan ke |
|---|---|
| 1 (VCC) | 3V3 pada ESP32 |
| 2 (data) | GPIO4 |
| 3 | Dibiarkan kosong |
| 4 (GND) | GND pada ESP32 |

Pasang resistor 10 kiloohm di antara VCC dan kaki data, sesuai [petunjuk pemasangan dari Adafruit](https://learn.adafruit.com/dht/connecting-to-a-dhtxx-sensor). Beberapa modul DHT22 sudah membawa resistor ini.

Jangan memakai GPIO34 sampai GPIO39 untuk kaki data. Espressif menjelaskan bahwa [pin tersebut hanya bisa menjadi masukan](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/peripherals/gpio.html), sedangkan pustaka DHT perlu mengirim sinyal ke sensor sebelum membaca jawabannya.

## Program ESP32

Pasang dukungan papan ESP32 di Arduino IDE melalui [Boards Manager](https://docs.espressif.com/projects/arduino-esp32/en/latest/installing.html), lalu pasang "DHT sensor library" buatan Adafruit lewat Library Manager. Ganti nama WiFi, sandi, dan alamat server sebelum mengunggah.

```cpp
#include <WiFi.h>
#include <HTTPClient.h>
#include <DHT.h>

const char* NAMA_WIFI = "NAMA_WIFI_ANDA";
const char* SANDI_WIFI = "SANDI_ANDA";
const char* SERVER = "http://192.168.1.10:8000/suhu";
const unsigned long JEDA = 10000;

DHT dht(4, DHT22);

void setup() {
  Serial.begin(115200);
  dht.begin();
  WiFi.setAutoReconnect(true);
  WiFi.begin(NAMA_WIFI, SANDI_WIFI);
}

void loop() {
  float suhu = dht.readTemperature();
  float lembap = dht.readHumidity();

  if (isnan(suhu) || isnan(lembap)) {
    Serial.println("Sensor gagal dibaca");
  } else if (WiFi.status() != WL_CONNECTED) {
    Serial.println("WiFi belum tersambung");
  } else {
    char isi[96];
    snprintf(isi, sizeof(isi),
             "{\"alat\":\"gudang-1\",\"suhu\":%.1f,\"lembap\":%.1f}",
             suhu, lembap);
    HTTPClient http;
    http.begin(SERVER);
    http.addHeader("Content-Type", "application/json");
    int kode = http.POST(isi);
    Serial.printf("%s balasan %d\n", isi, kode);
    http.end();
  }
  delay(JEDA);
}
```

Program membaca sensor setiap sepuluh detik. Kalau pembacaan gagal, `isnan` bernilai benar dan program tidak mengirim apa pun. Mengirim angka nol saat sensor gagal akan membuat grafik terlihat seperti gudang yang membeku.

### Mencoba tanpa papan fisik

Program yang sama bisa dijalankan di [simulator Wokwi](https://docs.wokwi.com/guides/esp32-wifi) dengan nama WiFi `Wokwi-GUEST` tanpa sandi. Gerbang internet gratisnya tidak menjangkau jaringan lokal Anda, jadi arahkan `SERVER` ke alamat uji di internet. Dengan suhu simulasi 28,4 derajat dan alamat uji `http://httpbin.org/post`, monitor serial kami menampilkan baris berikut.

```text
WiFi belum tersambung
{"alat":"gudang-1","suhu":28.4,"lembap":61.0} balasan 200
```

Baris pertama muncul karena pembacaan pertama selesai sebelum WiFi tersambung. Server di bawah membalas dengan kode 204, bukan 200, saat data diterima.

## Server penyimpan data dan alarm

Server ini hanya memakai pustaka bawaan Python. Simpan sebagai `server.py` di komputer yang berada di jaringan WiFi yang sama, lalu jalankan dengan `python server.py`. Alamat IP komputer itulah yang ditulis pada program ESP32.

```python
import json
import sqlite3
import threading
import time
from http.server import BaseHTTPRequestHandler, HTTPServer

ALAT = ["gudang-1"]
BATAS = 30.0    # di atas suhu ini dihitung tinggi
AMAN = 29.0     # alarm baru padam setelah turun sampai sini
BERTURUT = 3    # pembacaan tinggi berurutan sebelum alarm
DIAM = 60       # detik tanpa kiriman sebelum dianggap putus

db = sqlite3.connect("suhu.db")
db.execute("CREATE TABLE IF NOT EXISTS suhu (waktu REAL, alat TEXT, suhu REAL, lembap REAL)")
keadaan = {
    a: {"tinggi": 0, "alarm": False, "putus": False, "terakhir": time.time()}
    for a in ALAT
}


def beri_tahu(pesan):
    print(time.strftime("%H:%M:%S"), pesan, flush=True)


def periksa(alat, suhu, waktu):
    k = keadaan[alat]
    if k["putus"]:
        beri_tahu(f"{alat} mengirim lagi")
    k["terakhir"], k["putus"] = waktu, False
    k["tinggi"] = k["tinggi"] + 1 if suhu > BATAS else 0
    if not k["alarm"] and k["tinggi"] >= BERTURUT:
        k["alarm"] = True
        beri_tahu(f"ALARM {alat} {suhu} C")
    elif k["alarm"] and suhu <= AMAN:
        k["alarm"] = False
        beri_tahu(f"{alat} kembali aman {suhu} C")


def penjaga():
    while True:
        for alat, k in keadaan.items():
            if not k["putus"] and time.time() - k["terakhir"] > DIAM:
                k["putus"] = True
                beri_tahu(f"{alat} berhenti mengirim data")
        time.sleep(5)


class Penerima(BaseHTTPRequestHandler):
    def do_POST(self):
        kode = 204
        try:
            isi = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            alat, suhu, lembap = isi["alat"], float(isi["suhu"]), float(isi["lembap"])
            waktu = time.time()
            periksa(alat, suhu, waktu)
            db.execute("INSERT INTO suhu VALUES (?, ?, ?, ?)", (waktu, alat, suhu, lembap))
            db.commit()
        except (KeyError, TypeError, ValueError):
            kode = 400
        self.send_response(kode)
        self.end_headers()

    def log_message(self, *args):
        pass


threading.Thread(target=penjaga, daemon=True).start()
HTTPServer(("0.0.0.0", 8000), Penerima).serve_forever()
```

Pustaka `http.server` [tidak dianjurkan untuk produksi](https://docs.python.org/3/library/http.server.html) dan program ini tidak memeriksa siapa pengirimnya. Pakai hanya di jaringan lokal untuk percobaan. Pemasangan yang terhubung ke internet memerlukan HTTPS, kunci untuk setiap alat, dan server yang memang dibuat untuk beban tersebut.

## Mengatur alarm supaya tidak berbunyi tanpa alasan

Alarm yang menyala setiap kali satu angka melewati batas akan sering salah. Pintu gudang yang dibuka sebentar bisa menaikkan suhu di dekat sensor, padahal barang di dalam belum terpengaruh. Server di atas memakai tiga aturan.

1. Suhu harus melewati `BATAS` tiga kali berturut-turut. Dengan jeda sepuluh detik, lonjakan harus bertahan sekitar 20 detik sebelum alarm menyala.
2. Alarm baru padam setelah suhu turun sampai `AMAN`, satu derajat di bawah batas. Jarak ini mencegah alarm menyala dan padam berulang ketika suhu bergoyang di sekitar 30 derajat.
3. Alat yang tidak mengirim data selama 60 detik dilaporkan berhenti. Alat yang mati sejak awal juga terdeteksi karena namanya sudah terdaftar di `ALAT`.

Angka 30 dan 29 derajat hanya contoh. Ambil batas dari label penyimpanan barang atau prosedur gudang Anda. Ingat juga bahwa sensornya bisa meleset sekitar 0,5 derajat, jadi pasang batas alarm sedikit lebih rendah daripada batas barangnya.

## Menguji server dengan data tiruan

Uji aturan alarm sebelum memasang sensor. Jalankan `server.py` di satu terminal dan kode ini di terminal lain.

```python
import json
import time
import urllib.request

for suhu in [28.4, 31.2, 28.6, 30.4, 30.9, 31.3, 29.6, 28.9]:
    isi = json.dumps({"alat": "gudang-1", "suhu": suhu, "lembap": 61}).encode()
    urllib.request.urlopen("http://127.0.0.1:8000/suhu", isi)
    time.sleep(1)
```

Pembacaan kedua, 31,2 derajat, melewati batas tetapi langsung turun lagi. Alarm baru menyala pada pembacaan keenam setelah tiga angka tinggi berurutan. Suhu 29,6 belum memadamkan alarm karena masih di atas `AMAN`. Setelah kiriman kami hentikan lebih dari satu menit lalu dilanjutkan, server mencetak catatan berikut.

```text
01:37:27 ALARM gudang-1 31.3 C
01:37:29 gudang-1 kembali aman 28.9 C
01:38:31 gudang-1 berhenti mengirim data
01:38:38 gudang-1 mengirim lagi
```

Kiriman yang rusak, misalnya tanpa kolom suhu atau dari alat yang tidak terdaftar, dibalas dengan kode 400 dan tidak disimpan.

## Mencari penyebab saat data tidak masuk

Buka monitor serial pada kecepatan 115200 dan cocokkan pesannya dengan tabel ini.

| Pesan di monitor serial | Yang perlu diperiksa |
|---|---|
| Sensor gagal dibaca | Kabel data, resistor 10 kiloohm, dan nomor pin di `DHT dht(4, DHT22)` |
| WiFi belum tersambung, terus berulang | Nama dan sandi WiFi, serta jarak alat ke pemancar |
| balasan -1 | `server.py` belum berjalan, alamat IP salah, atau firewall komputer menutup port 8000 |
| balasan 400 | Nama alat belum terdaftar di `ALAT` atau isi kiriman berubah |
| balasan 204 | Data diterima, lihat isi `suhu.db` |

Kode negatif berasal dari pustaka HTTPClient, bukan dari server. Nilai -1 berarti [sambungan ditolak](https://github.com/espressif/arduino-esp32/blob/master/libraries/HTTPClient/src/HTTPClient.h). Alamat IP komputer juga bisa berubah setelah router dinyalakan ulang, jadi pesan alamat tetap untuk komputer itu di pengaturan router.

## Memeriksa data yang tersimpan

Data berada di berkas `suhu.db`. Ringkasan per jam bisa diambil dengan kueri ini.

```sql
SELECT strftime('%Y-%m-%d %H:00', waktu, 'unixepoch', 'localtime') AS jam,
       COUNT(*) AS jumlah, MIN(suhu), ROUND(AVG(suhu), 1), MAX(suhu)
FROM suhu
WHERE alat = 'gudang-1'
GROUP BY jam;
```

Perhatikan kolom jumlah. Dengan jeda sepuluh detik, satu jam penuh berisi paling banyak sekitar 360 pembacaan. Angka yang jauh lebih kecil berarti banyak kiriman hilang, dan nilai maksimum pada jam itu mungkin tidak mewakili keadaan sebenarnya. Program ESP32 di atas tidak menyimpan pembacaan saat WiFi terputus.

## Sebelum dipasang di lokasi

- Letakkan sensor di samping termometer yang dipercaya selama satu hari dan catat selisihnya
- Jauhkan sensor dari pintu, lampu, dan embusan pendingin udara
- Cabut daya alat dengan sengaja untuk memastikan peringatan berhenti mengirim benar-benar muncul
- Tentukan siapa yang menerima alarm di luar jam kerja, lalu ganti isi `beri_tahu` dengan saluran yang ia baca

Cara menentukan titik ukur dan menguji pencatatan berdampingan dengan petugas dibahas di [contoh penerapan IoT di industri](/blog/penerapan-iot-di-industri). Kalau Anda membutuhkan perangkat yang dirakit dan dipelihara, Braincore menyediakan [jasa pengembangan IoT](/jasa-pengembangan-iot) yang mencakup keduanya serta proyek dengan kebutuhan khusus.
