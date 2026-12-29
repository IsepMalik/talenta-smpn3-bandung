# TALENTA — Portal Ujian Terpadu TO TKA & Penjaringan OSN
**SMP Negeri 3 Kota Bandung** (NPSN `20219404` · Jl. Raden Dewi Sartika No. 96)

Portal CBT berbasis **GitHub Pages + Firebase Firestore (Spark / Gratis)** untuk mendukung **~900 siswa serentak**:
- **Kelas 9 — TO TKA**: 4 gelombang (`TO 1`–`TO 4`), Matematika & Bahasa Indonesia (default 75 menit)
- **Kelas 7 & 8 — Penjaringan Talenta OSN**: 4 gelombang (`OSN 1`–`OSN 4`), IPA, IPS, Matematika (default 60 menit)
- **Survei Rapor Pendidikan 2026**: Survei Karakter (`A.3`) & Survei Lingkungan Belajar / Sulingjar (`D`)

## Isi Paket
- `index.html` — Aplikasi web SPA (Siswa CBT mirip ANBK/Pusmendik + Panel Admin)
- `styles.css` — Tampilan bersih responsif laptop lab & HP
- `app.js` — Logika CBT, auto-save `localStorage`, jitter auto-submit (0–45 detik), grading, CSV export, dan Panel Admin
- `firebase-config.js` — Konfigurasi project Firebase (otomatis masuk **Mode Demo Lokal** jika belum diisi)
- `firestore.rules` — Aturan keamanan Firestore (Admin-only config/rekap, anti dobel submit)
- `soal/` — Contoh file JSON soal & survei sesuai kisi-kisi resmi & Rapor Pendidikan 2026

## Cara Deploy ke GitHub Pages + Firebase (Gratis)

### 1. Buat Project Firebase (Spark Plan — Gratis)
1. Buka [Firebase Console](https://console.firebase.google.com/) → **Add project** (matikan Google Analytics agar cepat).
2. Di menu kiri, pilih **Build → Firestore Database → Create database** → pilih **Start in production mode** dan lokasi terdekat (`asia-southeast2` Jakarta).
3. Masuk tab **Rules**, salin seluruh isi file `firestore.rules`, ganti daftar email admin di dalam `isAdmin()`, lalu klik **Publish**.
4. Di menu kiri, pilih **Build → Authentication → Get started → Email/Password → Enable**. Tambahkan akun email & password admin/proktor di tab **Users**.
5. Buka **Project Settings (ikon gerigi) → Your apps → Web (`</>`)**, daftarkan aplikasi web, lalu salin objek `firebaseConfig` ke dalam file `firebase-config.js`.

### 2. Upload Logo Sekolah (Opsional)
Letakkan logo transparan SMP Negeri 3 Kota Bandung di `assets/logo-smpn3.png` (jika belum ada, portal otomatis mengambil logo resmi dari `smpn3bandung.sch.id`).

### 3. Upload ke GitHub Pages
1. Buat repository baru di GitHub (misal `talenta-smpn3`).
2. Upload seluruh file & folder proyek ini (`index.html`, `styles.css`, `app.js`, `firebase-config.js`, `firestore.rules`, `soal/`, dan `assets/`).
3. Masuk **Settings → Pages → Build and deployment → Source: Deploy from a branch** → pilih `main` / `/ (root)` → **Save**.
4. Akses portal di `https://<username>.github.io/talenta-smpn3/`.

### 4. Uji Coba Cepat (Mode Demo Lokal)
Sebelum Firebase diisi, kamu tetap bisa mencoba seluruh tampilan siswa & admin dengan membuka lewat server lokal (`python3 -m http.server 8000`) lalu login Admin memakai PIN demo: **`admin123`**.

## Menambah / Mengganti Bank Soal
Simpan file JSON di folder `soal/` dengan penamaan:
- TO TKA: `to1_matematika.json`, `to1_bindo.json`, ..., `to4_bindo.json`
- OSN: `osn1_ipa.json`, `osn1_ips.json`, `osn1_matematika.json`, ..., `osn4_matematika.json`
- Survei: `survei_karakter.json`, `survei_sulingjar.json`
