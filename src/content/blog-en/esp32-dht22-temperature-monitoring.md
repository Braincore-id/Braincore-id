---
source: "monitoring-suhu-esp32"
title: "ESP32 and DHT22 Temperature Monitoring with an Alarm"
seoTitle: "ESP32 DHT22 Temperature Monitoring with an Alarm"
description: "ESP32 and DHT22 temperature monitoring: wiring, Arduino code, a Python server that stores data, and an alarm that ignores brief spikes and spots a dead device."
keywords: "esp32 temperature monitoring, esp32 dht22, esp32 project, iot temperature and humidity monitoring, temperature monitoring device"
excerpt: "Wiring, Arduino code, and a Python server for monitoring temperature with an ESP32, including an alarm that ignores brief spikes and notices when the device stops sending."
coverAlt: "A day's temperature curve with one brief spike and one stretch that stays above the limit"
ogImageAlt: "A day's temperature curve with one brief spike and one stretch that stays above the limit"
---

Temperature monitoring with an ESP32 needs three parts: a DHT22 sensor that reads the temperature, a program on the ESP32 that sends the result over WiFi, and a server that stores the data and decides when the alarm goes off. People often skip the third part. Without a server that checks incoming data, the screen keeps showing the last number even after the device has died.

This tutorial builds all three for one measuring point in an example warehouse. We have run the server program with simulated readings. We have compiled the ESP32 program and run it in the Wokwi simulator, but not yet on a physical board.

## Parts and wiring

You need an ESP32 board, a DHT22 or AM2302 sensor, a 10 kiloohm resistor, and a few wires. The DHT22 [reads -40 to 80 degrees Celsius with an accuracy of about 0.5 degrees](https://learn.adafruit.com/dht), at most once every two seconds. The DHT11 is cheaper, but its accuracy is about 2 degrees and its range is only 0 to 50 degrees. For a warehouse with tight limits, that difference matters.

| DHT22 pin | Connect to |
|---|---|
| 1 (VCC) | 3V3 on the ESP32 |
| 2 (data) | GPIO4 |
| 3 | Leave unconnected |
| 4 (GND) | GND on the ESP32 |

Place the 10 kiloohm resistor between VCC and the data pin, following [Adafruit's wiring guide](https://learn.adafruit.com/dht/connecting-to-a-dhtxx-sensor). Some DHT22 modules already include this resistor.

Do not use GPIO34 through GPIO39 for the data pin. Espressif explains that [these pins can only be inputs](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/peripherals/gpio.html), while the DHT library needs to send a signal to the sensor before reading its response.

## ESP32 program

Install ESP32 board support in the Arduino IDE through the [Boards Manager](https://docs.espressif.com/projects/arduino-esp32/en/latest/installing.html), then install Adafruit's "DHT sensor library" through the Library Manager. Replace the WiFi name, password, and server address before uploading. The variable names in the code are Indonesian: `suhu` means temperature, `lembap` humidity, and `alat` device.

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
    Serial.println("Sensor read failed");
  } else if (WiFi.status() != WL_CONNECTED) {
    Serial.println("WiFi not connected yet");
  } else {
    char isi[96];
    snprintf(isi, sizeof(isi),
             "{\"alat\":\"gudang-1\",\"suhu\":%.1f,\"lembap\":%.1f}",
             suhu, lembap);
    HTTPClient http;
    http.begin(SERVER);
    http.addHeader("Content-Type", "application/json");
    int kode = http.POST(isi);
    Serial.printf("%s response %d\n", isi, kode);
    http.end();
  }
  delay(JEDA);
}
```

The program reads the sensor every ten seconds. If a reading fails, `isnan` returns true and the program sends nothing. Sending zero when the sensor fails would make the chart look like the warehouse had frozen.

### Trying it without a physical board

You can run the same program in the [Wokwi simulator](https://docs.wokwi.com/guides/esp32-wifi) with the WiFi name `Wokwi-GUEST` and no password. Its free internet gateway cannot reach your local network, so point `SERVER` at a test address on the internet. With a simulated temperature of 28.4 degrees and the test address `http://httpbin.org/post`, our serial monitor showed these lines.

```text
WiFi not connected yet
{"alat":"gudang-1","suhu":28.4,"lembap":61.0} response 200
```

The first line appears because the first reading finished before WiFi connected. The server below replies with code 204, not 200, when it receives data.

## Server for storing data and raising alarms

This server uses only Python's standard library. Save it as `server.py` on a computer on the same WiFi network, then run it with `python server.py`. That computer's IP address is the one you put in the ESP32 program.

```python
import json
import sqlite3
import threading
import time
from http.server import BaseHTTPRequestHandler, HTTPServer

ALAT = ["gudang-1"]
BATAS = 30.0    # above this temperature counts as high
AMAN = 29.0     # the alarm clears only after dropping to this point
BERTURUT = 3    # consecutive high readings before the alarm
DIAM = 60       # seconds without data before the device counts as disconnected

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
        beri_tahu(f"{alat} sending again")
    k["terakhir"], k["putus"] = waktu, False
    k["tinggi"] = k["tinggi"] + 1 if suhu > BATAS else 0
    if not k["alarm"] and k["tinggi"] >= BERTURUT:
        k["alarm"] = True
        beri_tahu(f"ALARM {alat} {suhu} C")
    elif k["alarm"] and suhu <= AMAN:
        k["alarm"] = False
        beri_tahu(f"{alat} back to safe {suhu} C")


def penjaga():
    while True:
        for alat, k in keadaan.items():
            if not k["putus"] and time.time() - k["terakhir"] > DIAM:
                k["putus"] = True
                beri_tahu(f"{alat} stopped sending data")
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

The `http.server` module [is not recommended for production](https://docs.python.org/3/library/http.server.html), and this program does not check who the sender is. Use it only on a local network for experiments. An installation connected to the internet needs HTTPS, a key for each device, and a server built for that load.

## Setting up the alarm so it does not go off for no reason

An alarm that fires every time a single number crosses the limit will often be wrong. Opening the warehouse door briefly can raise the temperature near the sensor while the goods inside are not yet affected. The server above uses three rules.

1. The temperature must exceed `BATAS` (the limit) three times in a row. With a ten-second interval, a spike has to last about 20 seconds before the alarm fires.
2. The alarm clears only after the temperature drops to `AMAN` (the safe level), one degree below the limit. This gap keeps the alarm from switching on and off repeatedly when the temperature hovers around 30 degrees.
3. A device that sends no data for 60 seconds is reported as stopped. A device that is dead from the start is also detected, because its name is already registered in `ALAT`.

The values of 30 and 29 degrees are only examples. Take the limit from the storage label on the goods or from your warehouse procedure. Also remember that the sensor can be off by about 0.5 degrees, so set the alarm limit slightly below the limit for the goods.

## Testing the server with simulated data

Test the alarm rules before installing the sensor. Run `server.py` in one terminal and this code in another.

```python
import json
import time
import urllib.request

for suhu in [28.4, 31.2, 28.6, 30.4, 30.9, 31.3, 29.6, 28.9]:
    isi = json.dumps({"alat": "gudang-1", "suhu": suhu, "lembap": 61}).encode()
    urllib.request.urlopen("http://127.0.0.1:8000/suhu", isi)
    time.sleep(1)
```

The second reading, 31.2 degrees, crosses the limit but drops right back down. The alarm fires only on the sixth reading, after three high values in a row. A temperature of 29.6 does not clear the alarm yet because it is still above `AMAN`. After we stopped sending for more than a minute and then resumed, the server printed the following log.

```text
01:37:27 ALARM gudang-1 31.3 C
01:37:29 gudang-1 back to safe 28.9 C
01:38:31 gudang-1 stopped sending data
01:38:38 gudang-1 sending again
```

A malformed request, for example one without a temperature field or from an unregistered device, gets code 400 and is not stored.

## Finding the cause when data does not arrive

Open the serial monitor at 115200 baud and match its messages against this table.

| Message in the serial monitor | What to check |
|---|---|
| Sensor read failed | The data wire, the 10 kiloohm resistor, and the pin number in `DHT dht(4, DHT22)` |
| WiFi not connected yet, repeating | The WiFi name and password, and the device's distance from the access point |
| response -1 | `server.py` is not running, the IP address is wrong, or the computer's firewall is blocking port 8000 |
| response 400 | The device name is not registered in `ALAT`, or the request body has changed |
| response 204 | Data received; look inside `suhu.db` |

Negative codes come from the HTTPClient library, not from the server. A value of -1 means [the connection was refused](https://github.com/espressif/arduino-esp32/blob/master/libraries/HTTPClient/src/HTTPClient.h). The computer's IP address can also change after the router restarts, so reserve a fixed address for that computer in the router settings.

## Checking the stored data

The data lives in the file `suhu.db`. You can get an hourly summary with this query.

```sql
SELECT strftime('%Y-%m-%d %H:00', waktu, 'unixepoch', 'localtime') AS jam,
       COUNT(*) AS jumlah, MIN(suhu), ROUND(AVG(suhu), 1), MAX(suhu)
FROM suhu
WHERE alat = 'gudang-1'
GROUP BY jam;
```

Watch the `jumlah` (count) column. With a ten-second interval, a full hour holds at most about 360 readings. A much smaller number means many readings were lost, and the maximum value for that hour may not reflect actual conditions. The ESP32 program above does not keep readings while WiFi is disconnected.

## Before installing on site

- Place the sensor next to a thermometer you trust for one day and record the difference
- Keep the sensor away from doors, lights, and air conditioner drafts
- Unplug the device on purpose to confirm that the stopped-sending warning really appears
- Decide who receives alarms outside working hours, then replace the body of `beri_tahu` with a channel that person reads

How to choose a measuring point and run side-by-side recording with staff is covered in [IoT in industry: an example and how to get started](/en/blog/iot-in-industry-examples). If you need devices that are assembled and maintained for you, Braincore offers [IoT development services](/en/iot-development) that cover both, as well as projects with special requirements.
