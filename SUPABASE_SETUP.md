# Nyambungin ke Supabase (panduan langkah demi langkah)

Tujuan: bikin database Supabase gratis, terus tempel 2 nilai ke `config.js`
supaya app-nya nyimpen data ke cloud dan bisa dipakai bareng lintas perangkat.

Estimasi waktu: ~10 menit. Nggak perlu skill coding.

---

## Langkah 1 — Bikin project Supabase

1. Buka https://supabase.com → **Sign in** (bisa pakai akun GitHub).
2. Klik **New project**.
3. Isi:
   - **Name**: `divino-sc-suite` (bebas).
   - **Database Password**: bikin password kuat, **simpan** (buat jaga-jaga,
     nggak dipakai app).
   - **Region**: pilih yang dekat, mis. **Southeast Asia (Singapore)**.
4. Klik **Create new project**. Tunggu ~1–2 menit sampai project siap.

## Langkah 2 — Bikin tabel + kebijakan akses

1. Di menu kiri, buka **SQL Editor**.
2. Klik **+ New query**.
3. Buka file `supabase_schema.sql` di repo ini, **copy semua isinya**, tempel
   ke editor.
4. Klik **Run** (atau Ctrl+Enter). Harusnya muncul "Success. No rows returned".

Ini bikin tabel `app_state` dan aturan aksesnya. Cukup dijalankan **sekali**.

## Langkah 3 — Ambil URL & anon key

1. Di menu kiri, buka **Project Settings** (ikon gerigi) → **API**.
2. Catat dua nilai ini:
   - **Project URL** — mis. `https://abcd1234.supabase.co`
   - **Project API keys → `anon` `public`** — kunci panjang diawali `eyJ...`

   > Jangan pakai kunci **`service_role`**. Itu kunci admin, bahaya kalau
   > dipasang di browser.

## Langkah 4 — Tempel ke config.js

Buka `config.js`, isi dua nilainya:

```js
window.DIVINO_CONFIG = {
  SUPABASE_URL: "https://abcd1234.supabase.co",   // Project URL kamu
  SUPABASE_ANON_KEY: "eyJhbGciOiJI......",          // anon public key kamu

  TABLE: "app_state",
  ROW_ID: "divino-sc-calculator-v1"
};
```

Simpan, lalu commit & push perubahan `config.js` ke GitHub. Setelah GitHub
Pages update (~1 menit), buka situsnya.

## Langkah 5 — Cek berhasil

1. Buka situs GitHub Pages kamu.
2. Login / bikin akun Master seperti biasa.
3. Di pojok kanan atas harus muncul **Cloud ✓**.
4. Buka situs yang sama dari HP / browser lain → data yang sama harus muncul.
   Kalau belum, klik tombol **↻** buat narik data terbaru.

Kalau ada tulisan **"Cloud offline (local only)"**, artinya URL/anon key salah
atau tabel belum dibuat — ulangi Langkah 2–4.

---

## Cara kerja penyimpanannya

Seluruh data app (staff, config, KPI bulanan, akun user) disimpan sebagai
**satu baris JSON** di tabel `app_state` (kolom `data`, `id =
divino-sc-calculator-v1`). Setiap ada perubahan, app menulis ulang baris itu;
saat dibuka, app membacanya.

**Konflik edit:** kalau dua orang mengedit di saat bersamaan, yang menyimpan
terakhir yang menang (last-write-wins). Untuk tim kecil biasanya aman. Biasakan
klik **↻** dulu sebelum mulai mengedit kalau app dipakai barengan.

**Backup:** tab **Backup** di app bisa export/import JSON kapan pun. Disarankan
export berkala.

---

## Keamanan — penting

Mode yang dipasang sekarang ("Sinkron cloud cepat") memakai kunci **anon**
dengan kebijakan yang mengizinkan baca/tulis publik. Karena app jalan penuh di
browser, kunci itu terlihat oleh siapa pun yang membuka situsnya. Artinya:

- Siapa pun yang **tahu URL situsnya** secara teknis bisa membaca/menulis data
  (termasuk data gaji). Login bawaan app hanya "penghalang" di sisi browser,
  bukan pengaman database.
- **Perlakukan URL situs sebagai rahasia internal.** Jangan sebar publik,
  jangan link dari tempat yang terindeks Google.

Kalau nanti butuh pengamanan sungguhan (data gaji tidak boleh terbaca tanpa
login), upgrade-nya adalah pindah ke **Supabase Auth + RLS** (login email/
password betulan yang dicek di server). Itu perubahan terpisah — bilang aja
kalau mau, nanti dibantu.

### Opsi mengurangi risiko tanpa ganti arsitektur
- Bikin repo GitHub-nya **privat** (kode tidak publik). Catatan: URL Pages-nya
  tetap bisa diakses kalau ketahuan, tapi kode & anon key tidak gampang
  ditemukan.
- Batasi domain lewat pengaturan Supabase, dan pantau pemakaian di dashboard.
