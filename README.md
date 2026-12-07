# Simulasi Keuangan & Pinjaman Pribadi

Aplikasi web simulasi lokal untuk menguji alur anggaran bulanan (*read-only* dari `Keuangan_Pintasan_v4` via iPhone Shortcuts), 4 dompet (**BRI**, **ShopeePay**, **SeaBank**, **Bank Jago**), pinjaman member dengan bunga otomatis **12%** (`Pjmn fix`), jadwal cicilan pinjol, **Dana Kesenangan** di **SeaBank**, serta **Total Tabungan** (**Shopee** + rollover tutup buku).

## Struktur Folder
- `index.html` — Halaman utama / indeks aplikasi
- `assets/styles.css` — Gaya tema gelap emerald dan tata letak responsif
- `assets/app.js` — Logika simulasi dan penyimpanan lokal (`localStorage`)

## Cara Menjalankan di GitHub Pages
1. Unggah `index.html` serta folder `assets/` (`assets/styles.css` dan `assets/app.js`) ke repositori GitHub.
2. Buka **Settings > Pages** pada repositori.
3. Pilih branch utama (misalnya `main`) dan folder `/ (root)`, lalu simpan.
4. Buka tautan GitHub Pages yang muncul untuk langsung menguji simulasi di browser atau HP.
