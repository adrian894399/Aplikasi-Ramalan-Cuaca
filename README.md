# Aplikasi Ramalan Cuaca (`Cek Cuaca`)

Aplikasi mobile pemantau cuaca real-time berbasis **React Native (Expo)**, **Expo Router**, **TypeScript**, dan **Open-Meteo API** (gratis tanpa API key) untuk mengecek suhu, kondisi cuaca, dan kecepatan angin di berbagai kota di seluruh dunia secara cepat dengan antarmuka berbahasa Indonesia.

- **Nama:** Adrian Akbar Firdaus
- **NIM:** 41155050240017
- **Repository:** [Aplikasi-Ramalan-Cuaca](https://github.com/adrian894399/Aplikasi-Ramalan-Cuaca)

### Download Aplikasi (Android APK)

[![Download APK v1.0.0](https://img.shields.io/badge/Download_APK-v1.0.0_(Android)-0284c7?style=for-the-badge&logo=android&logoColor=white)](https://github.com/adrian894399/Aplikasi-Ramalan-Cuaca/releases/download/v1.0.0/Cek-Cuaca-v1.0.0.apk)

- **Unduh Langsung APK:** [Cek-Cuaca-v1.0.0.apk (`v1.0.0`)](https://github.com/adrian894399/Aplikasi-Ramalan-Cuaca/releases/download/v1.0.0/Cek-Cuaca-v1.0.0.apk)
- **Halaman GitHub Releases:** [Releases `v1.0.0`](https://github.com/adrian894399/Aplikasi-Ramalan-Cuaca/releases/tag/v1.0.0)

---

## 1. Latar Belakang Aplikasi

Perubahan cuaca yang dinamis sering kali memengaruhi aktivitas harian masyarakat, mulai dari perjalanan ke kampus atau tempat kerja, kegiatan luar ruangan, hingga perencanaan mobilitas antar kota. Banyak layanan prakiraan cuaca yang tersedia saat ini memiliki tampilan yang terlalu padat, memerlukan proses konfigurasi *API key* berbayar saat pengembangan, atau membebani perangkat dengan fitur yang tidak dibutuhkan.

Berdasarkan kebutuhan tersebut, **Aplikasi Ramalan Cuaca (`Cek Cuaca`)** dibangun sebagai aplikasi mobile satu layar (*single-screen*) yang ringan, modern, dan mudah digunakan. Aplikasi ini mengintegrasikan **Open-Meteo Geocoding API** dan **Open-Meteo Forecast API** yang bersifat gratis serta tidak memerlukan *API key*, sehingga pengguna cukup mengetikkan nama kota (baik di Indonesia maupun luar negeri) untuk langsung memperoleh:

- Nama kota dan negara hasil pelokalan bahasa Indonesia (`language=id`).
- Suhu udara terkini dalam derajat Celsius (`°C`).
- Deskripsi kondisi cuaca berbahasa Indonesia (*Cerah*, *Berawan*, *Berkabut*, *Hujan*, *Badai Petir*) yang dipetakan dari standar kode cuaca **WMO (World Meteorological Organization)** lengkap dengan ikon visualnya.
- Kecepatan angin terkini dalam satuan `km/j`.

Selain itu, aplikasi menerapkan tampilan *dark theme* berbasis palet slate (`#0f172a` & `#1e293b`), status indikator pemuatan (*loading*), penanganan kesalahan yang informatif, serta identitas *splash screen* dan *watermark* khusus pengembang.

---

## 2. Teknologi, Alat, dan Library yang Digunakan

### A. Platform & Perangkat Pendukung
- **Expo Go** — Aplikasi klien di Android / iOS untuk menjalankan, meninjau (*live reload*), dan menguji aplikasi secara langsung melalui pemindaian QR Code tanpa perlu kompilasi native secara manual.
- **Node.js & npm / npx** — Runtime JavaScript dan pengelola paket untuk inisialisasi proyek serta instalasi dependensi.
- **Metro Bundler** — Bundler bawaan React Native / Expo yang mengompilasi kode TypeScript/TSX dan aset ikon untuk Android, iOS, dan Web.
- **Android Studio / Emulator & Browser Web** — Lingkungan alternatif untuk pengujian di emulator Android maupun browser desktop/mobile.

### B. Framework, Bahasa, dan Library Utama

| Teknologi / Package | Versi | Kegunaan |
| :--- | :--- | :--- |
| **React Native** | `0.88.1` | Framework pembangunan antarmuka aplikasi mobile lintas platform (Android & iOS) |
| **Expo** | `~58.1.1` | Toolchain, runtime, konfigurasi metadata/splash (`app.json`), dan ekosistem pengembangan React Native |
| **Expo Router** | `~58.0.34` | Sistem navigasi berbasis struktur file (*file-based routing*) pada `src/app/` |
| **React** | `19.3.0` | Library UI berbasis komponen fungsional dan hooks (`useState`, `useEffect`) |
| **TypeScript** | `~6.0.3` | Static typing (`interface WeatherData`, *strict mode*) untuk mencegah kesalahan tipe data saat kompilasi |
| **@expo/vector-icons** | `^15.0.2` | Pustaka ikon **Ionicons** (`search`, `speedometer-outline`, `sunny`, `partly-sunny`, `cloudy`, `rainy`, `thunderstorm`, `cloud`) |
| **react-native-safe-area-context** | `~5.11.1` | Menjaga tata letak layar tetap aman dari status bar Android dan *notch* / *safe area* iOS |
| **expo-status-bar** | `~58.0.5` | Mengatur tampilan ikon status bar menjadi terang (`light`) agar serasi dengan tema gelap |
| **expo-splash-screen** | `~58.0.15` | Mendukung konfigurasi *splash screen* kustom bertema gelap (`#0f172a`) |
| **react-dom** & **react-native-web** | `19.3.0` / `~0.21.4` | Menjalankan dan menguji antarmuka React Native secara langsung di browser Web |

### C. Layanan API Eksternal (Gratis, Tanpa API Key)
1. **Open-Meteo Geocoding API**
   `https://geocoding-api.open-meteo.com/v1/search?name={city}&count=1&language=id&format=json`
   Digunakan untuk menerjemahkan input nama kota menjadi koordinat `latitude` & `longitude` beserta nama kota dan negara dalam bahasa Indonesia.
2. **Open-Meteo Forecast API**
   `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true`
   Digunakan untuk mengambil data cuaca real-time (`temperature`, `windspeed`, dan `weathercode`) berdasarkan koordinat kota.

### D. Pemetaan Kode Cuaca WMO (`getWeatherInfo`)

| Rentang Kode WMO | Label Bahasa Indonesia | Ikon (`Ionicons`) |
| :---: | :--- | :--- |
| `0` | Cerah | `sunny` |
| `1 – 3` | Berawan | `partly-sunny` |
| `4 – 48` | Berkabut | `cloudy` |
| `49 – 67` | Hujan | `rainy` |
| `68 – 99` | Badai Petir | `thunderstorm` |
| Lainnya | Tidak Diketahui | `cloud` |

### E. Struktur Proyek

```text
weather-app/
├── services/
│   └── weatherApi.ts              # Interface WeatherData & fungsi fetchWeatherByCity (Open-Meteo API)
├── src/
│   └── app/
│       ├── _layout.tsx            # Root layout single-screen Expo Router & StatusBar
│       └── index.tsx              # Layar utama WeatherScreen (pencarian, kartu cuaca, mapping WMO, watermark)
├── assets/
│   └── images/
│       └── splash-custom.png      # Splash screen kustom bertema gelap dengan watermark pengembang
├── screenshots/                   # Dokumentasi screenshot lengkap hasil pengujian aplikasi
├── app.json                       # Konfigurasi Expo (nama aplikasi, splash screen, branding)
├── tsconfig.json                  # Konfigurasi TypeScript & path alias @/services/*
├── package.json                   # Daftar dependensi dan skrip npm
└── README.md                      # Dokumentasi proyek
```

---

## 3. Cara Menjalankan dan Memakai Aplikasi

### A. Install Langsung via File APK (Direkomendasikan untuk HP Android)
Anda dapat langsung menginstal aplikasi di HP Android tanpa perlu memasang Node.js atau Expo Go:
1. Unduh file **`Cek-Cuaca-v1.0.0.apk`** melalui link berikut:
   - Link langsung: [Download `Cek-Cuaca-v1.0.0.apk`](https://github.com/adrian894399/Aplikasi-Ramalan-Cuaca/releases/download/v1.0.0/Cek-Cuaca-v1.0.0.apk)
   - Atau buka tab **[Releases](https://github.com/adrian894399/Aplikasi-Ramalan-Cuaca/releases)** pada repository GitHub ini.
2. Buka file APK yang sudah terunduh di perangkat Android (minimal **Android 7.0 / API 24**, arsitektur `arm64-v8a` / `armeabi-v7a`).
3. Ketuk **Instal**. *(Jika muncul peringatan keamanan, aktifkan izin **Instal dari sumber tidak dikenal / Unknown sources**.)*
4. Setelah selesai, buka aplikasi **Cek Cuaca • by Adrian Akbar Firdaus** langsung dari layar utama HP Anda.

### B. Menjalankan dari Source Code (Pengembangan / Expo Go)

#### Prasyarat
Pastikan perangkat komputer sudah terpasang:
- **Node.js** (disarankan versi LTS) beserta **npm / npx**
- Salah satu perangkat uji berikut:
  - **HP Android / iOS** dengan aplikasi **Expo Go** (tersedia di Google Play Store / Apple App Store), atau
  - **Android Emulator** (melalui Android Studio), atau
  - **Browser Web** (Chrome / Edge / Firefox)

#### Instalasi & Menjalankan Server Expo
1. Clone repository ini lalu masuk ke folder proyek:
   ```bash
   git clone https://github.com/adrian894399/Aplikasi-Ramalan-Cuaca.git
   cd Aplikasi-Ramalan-Cuaca
   ```
2. Install seluruh dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan Expo sesuai target perangkat:
   - **Di HP (Android / iOS) dengan Expo Go:**
     Pastikan HP dan komputer berada pada jaringan Wi-Fi yang sama, lalu jalankan:
     ```bash
     npx expo start
     ```
     Pindai **QR Code** yang muncul di terminal menggunakan aplikasi **Expo Go** (Android) atau kamera bawaan iPhone (iOS).
   - **Di Android Emulator:**
     Jalankan AVD di Android Studio, lalu jalankan `npm run android` (atau tekan tombol `a` di terminal `npx expo start`).
   - **Di Browser Web:**
     Jalankan `npm run web`, lalu buka URL lokal (misalnya `http://localhost:8081`) yang ditampilkan Metro.

> **Catatan untuk Windows PowerShell:** Apabila muncul error *Execution Policy* terkait `npm.ps1` atau `npx.ps1`, gunakan `npm.cmd` / `npx.cmd` (contoh: `npm.cmd install`, `npx.cmd expo start`) atau jalankan perintah lewat **Command Prompt (CMD)**.

### C. Panduan Memakai Aplikasi
1. **Tampilan Awal Otomatis (Default Bandung)**
   Saat aplikasi pertama kali dibuka, layar menampilkan *splash screen* kustom lalu otomatis memuat data cuaca terkini untuk kota **Bandung** (`Kota Bandung, Indonesia`).
2. **Mencari Cuaca Kota Lain**
   - Ketuk kolom pencarian bertuliskan **"Masukkan nama kota..."**.
   - Ketik nama kota yang ingin dicek, misalnya `Jakarta`, `Surabaya`, `Tokyo`, `Dubai`, atau `London`.
   - Tekan **tombol ikon kaca pembesar biru** di sebelah kanan kolom input, **atau** tekan tombol **Enter / Search** pada keyboard ponsel.
3. **Memantau Indikator Loading & Membaca Kartu Cuaca**
   - Selama pengambilan data berlangsung, indikator *loading* berwarna biru muda (`#38bdf8`) akan tampil dan keyboard otomatis tertutup (`Keyboard.dismiss()`).
   - Setelah data diterima, kartu cuaca menampilkan: **Nama Kota & Negara**, **Ikon Kondisi Cuaca**, **Suhu (`°C`)**, **Label Kondisi Cuaca**, serta **Kecepatan Angin (`Angin: X km/j`)**.
4. **Validasi Input & Penanganan Error**
   - Jika kolom pencarian kosong atau hanya berisi spasi, penekanan tombol cari tidak akan mengirim permintaan.
   - Jika nama kota tidak ditemukan di database Geocoding Open-Meteo, aplikasi menampilkan pesan merah **"Kota tidak ditemukan."**.
   - Jika terjadi kendala koneksi atau gagal mengambil data, aplikasi menampilkan pesan **"Gagal memuat data cuaca."**.

---

## 4. Hasil Screenshot Aplikasi

Berikut dokumentasi lengkap hasil pengujian langsung **Aplikasi Ramalan Cuaca (`Cek Cuaca`)** pada berbagai skenario — mulai dari proses pemuatan (*bundling*) di **Expo Go** dengan branding pengembang, muat otomatis kota default, pencarian kota dalam & luar negeri dengan variasi kondisi cuaca (**Berawan**, **Hujan**, **Cerah**), hingga penanganan error:

| 1. Loading / Bundling di Expo Go | 2. Tampilan Awal (Auto-Load Bandung) |
| :---: | :---: |
| <img src="./screenshots/01-loading-expo-go.png" alt="Loading Bundling Expo Go Cek Cuaca by Adrian Akbar Firdaus" width="250" /> | <img src="./screenshots/02-cuaca-bandung.png" alt="Tampilan Awal Cuaca Bandung" width="250" /> |
| *Tampilan proses bundling langsung di HP Android melalui **Expo Go** dengan branding **Cek Cuaca • by Adrian Akbar Firdaus**.* | *Saat aplikasi dibuka, cuaca **Kota Bandung, Indonesia** otomatis dimuat (`25°C`, kondisi **Berawan**, angin `2.1 km/j`).* |

| 3. Pencarian Kota Indonesia (Kondisi Hujan) | 4. Pencarian Kota Internasional (Kondisi Cerah) |
| :---: | :---: |
| <img src="./screenshots/03-cuaca-jakarta.png" alt="Pencarian Cuaca Jakarta Hujan" width="250" /> | <img src="./screenshots/04-cuaca-dubai.png" alt="Pencarian Cuaca Dubai Cerah" width="250" /> |
| *Pencarian **Jakarta** via tombol Enter menampilkan `Jakarta, Indonesia` (`28°C`, ikon & label **Hujan**, angin `7.4 km/j`).* | *Pencarian **Dubai** menampilkan `Dubai, Uni Emirat Arab` (`28°C`, ikon matahari & label **Cerah**, angin `11.5 km/j`).* |

| 5. Pencarian Kota Internasional Lain (Tokyo) | 6. Penanganan Error (Kota Tidak Ditemukan) |
| :---: | :---: |
| <img src="./screenshots/05-cuaca-tokyo.png" alt="Pencarian Cuaca Tokyo" width="250" /> | <img src="./screenshots/06-error-kota-tidak-ditemukan.png" alt="Pesan Error Kota Tidak Ditemukan" width="250" /> |
| *Pencarian **Tokyo** menampilkan nama negara terlokalisasi (`Tokyo, Jepang`, `12°C`, **Berawan**, angin `4.7 km/j`).* | *Input nama kota yang tidak valid (`KotaTidakAda123`) menampilkan pesan merah **"Kota tidak ditemukan."**.* |
