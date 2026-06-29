# 📖 Berbagi Cerita

Aplikasi **Single Page Application (SPA)** untuk berbagi cerita lengkap dengan foto dan lokasi pada peta interaktif. Dibangun dengan **JavaScript murni (Vanilla JS)** memakai pola arsitektur **Model-View-Presenter (MVP)**, build tool **Vite**, peta **Leaflet**, dan data dari **Story API Dicoding**.

Proyek ini merupakan submission kelas _Belajar Pengembangan Web Intermediate_ (Dicoding Indonesia) yang dirancang untuk memenuhi seluruh kriteria pada level tertinggi (Advance).

---

## ✨ Fitur Utama

- 🔐 **Autentikasi** — registrasi & login dengan token, lengkap dengan proteksi rute (halaman data hanya bisa diakses setelah masuk).
- 🗺️ **Peta interaktif** — daftar cerita tersinkronisasi dengan peta; klik kartu untuk menyorot marker dan membuka popup-nya.
- 🧭 **Multiple tile layer** — beralih antara OpenStreetMap, CartoDB Positron, dan OpenTopoMap melalui _layer control_ (tanpa API key).
- 📷 **Tambah cerita** — unggah foto dari berkas **atau** ambil langsung dari **kamera**, pilih lokasi dengan klik pada peta, lalu kirim secara asynchronous.
- ♿ **Aksesibilitas (WCAG)** — HTML semantik, label pada tiap input, alt text, _skip to content_, dan navigasi penuh dengan keyboard.
- 🎞️ **Custom View Transition** — animasi perpindahan halaman memakai View Transition API dengan _fallback_ aman.
- 📱 **Responsif** — tata letak rapi pada mobile (375px), tablet (768px), dan desktop (1024px).

---

## 🛠️ Teknologi

| Kategori    | Teknologi                                   |
| ----------- | ------------------------------------------- |
| Bahasa      | HTML5, CSS3, JavaScript (ES Modules)        |
| Build Tool  | [Vite](https://vitejs.dev/)                 |
| Peta        | [Leaflet](https://leafletjs.com/)           |
| Arsitektur  | Model-View-Presenter (MVP)                  |
| Routing     | Hash-based routing (SPA)                     |
| Sumber Data | [Story API Dicoding](https://story-api.dicoding.dev/v1) |
| Font        | Inter & Poppins (Google Fonts)              |

---

## 🏗️ Arsitektur (MVP)

Tanggung jawab dipisah dengan tegas agar kode mudah dirawat dan diuji:

- **Model** (`scripts/data/api.js`) — seluruh komunikasi dengan API; tidak menyentuh DOM.
- **View** (`*-page.js`) — merender UI dan menangkap interaksi pengguna; tidak memanggil API langsung.
- **Presenter** (`*-presenter.js`) — penghubung Model dan View; mengatur alur tiap halaman.

Router (`scripts/pages/app.js`) memetakan setiap _hash_ ke pasangan View+Presenter, menerapkan proteksi rute, dan memanggil _lifecycle_ `destroy()` pada halaman lama (membersihkan peta Leaflet & mematikan kamera) sebelum berpindah.

---

## 📂 Struktur Proyek

```
src/
├── index.html                 # Kerangka HTML (header, main, footer, skip link)
├── public/                    # Aset statis (favicon, gambar)
├── scripts/
│   ├── config.js              # BASE_URL API & konstanta peta
│   ├── index.js               # Entry point: inisialisasi App + listener hashchange
│   ├── data/
│   │   └── api.js             # Model — seluruh pemanggilan Story API
│   ├── pages/
│   │   ├── app.js             # Router, route guard, navigasi, view transition
│   │   ├── home/              # View + Presenter daftar cerita & peta
│   │   ├── add-story/         # View + Presenter form tambah cerita + kamera
│   │   ├── auth/              # View + Presenter login & register
│   │   ├── about/             # Halaman tentang
│   │   └── not-found/         # Halaman 404
│   ├── routes/
│   │   ├── routes.js          # Pemetaan hash route ke halaman
│   │   └── url-parser.js      # Parsing hash URL
│   ├── templates/
│   │   └── templates.js       # Builder markup yang dipakai bersama (kartu, loader, dsb.)
│   └── utils/
│       ├── auth.js            # Pengelolaan token & nama pengguna
│       ├── camera.js          # Pembungkus media stream (start/capture/stop)
│       ├── map.js             # Tile layer & perbaikan ikon marker Leaflet
│       └── index.js           # Helper umum (format tanggal, escape HTML)
└── styles/                    # Design system CSS modular
    ├── styles.css             # Entry (@import seluruh partial)
    ├── variables.css          # Design token (warna, radius, font)
    ├── base.css               # Reset, tipografi, helper aksesibilitas
    ├── layout.css             # Header, navigasi, footer
    ├── components.css         # Tombol, form, kartu, loader, peta
    └── pages.css              # Layout per halaman & view transition
```

---

## 🚀 Cara Menjalankan

### Prasyarat

- [Node.js](https://nodejs.org/) versi 18 atau lebih baru
- npm (terpasang bersama Node.js)

### Instalasi

```bash
# 1. Klon repositori
git clone https://github.com/<username>/<nama-repo>.git
cd <nama-repo>

# 2. Pasang dependency
npm install
```

### Menjalankan (mode pengembangan)

```bash
npm run dev
```

Buka URL yang ditampilkan di terminal (umumnya `http://localhost:5173`).

### Build untuk produksi

```bash
npm run build     # Hasil build ada di folder dist/
npm run preview   # Menjalankan pratinjau hasil build
```

---

## 📜 Skrip yang Tersedia

| Perintah          | Keterangan                                |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Menjalankan server pengembangan Vite      |
| `npm run build`   | Membangun aplikasi untuk produksi         |
| `npm run preview` | Pratinjau hasil build produksi secara lokal |

---

## 🗺️ Catatan Peta

Aplikasi memakai tile layer **gratis tanpa API key** (OpenStreetMap, CartoDB Positron, OpenTopoMap), sehingga tidak diperlukan kunci layanan peta apa pun untuk menjalankannya.

---

## 🙌 Kredit

- Data cerita: [Story API Dicoding](https://story-api.dicoding.dev/v1)
- Peta & tile: OpenStreetMap, CARTO, OpenTopoMap
- Library peta: Leaflet

---

> Dibuat sebagai bagian dari pembelajaran pengembangan web front-end modern.
