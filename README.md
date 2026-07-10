# Divino — Service Charge & KPI Suite

Aplikasi internal Divino Gili Air untuk menghitung Service Charge & KPI staff.
Single-file (HTML + vanilla JS, tanpa build step). Bisa dipakai **offline** (data
di browser) atau **online** dengan sinkron cloud lewat Supabase.

## Struktur file

| File                  | Fungsi                                                        |
|-----------------------|--------------------------------------------------------------|
| `index.html`          | Aplikasinya. Buka file ini = jalanin app-nya.                |
| `config.js`           | Koneksi Supabase (URL + anon key). Kamu isi sendiri.         |
| `supabase_schema.sql` | SQL untuk bikin tabel + kebijakan akses di Supabase.         |
| `SUPABASE_SETUP.md`   | Panduan langkah demi langkah nyambungin ke Supabase.         |

## Hosting di GitHub Pages

Repo ini sudah siap dihosting sebagai situs statis:

1. Push repo ke GitHub (di org **Divino Project**).
2. Buka **Settings → Pages**.
3. **Source**: `Deploy from a branch` → Branch `main` → folder `/ (root)` → **Save**.
4. Tunggu ~1 menit. URL situs live:
   **https://divino-group.github.io/divino-sc-suite/**

Karena `index.html` ada di root repo, situsnya langsung tampil di URL itu.

## Mode offline vs cloud

- **Offline (default):** kalau `config.js` masih kosong, app jalan penuh tapi
  data cuma tersimpan di browser yang dipakai. Setiap perangkat punya datanya
  sendiri.
- **Cloud sync:** isi `config.js` dengan koneksi Supabase (lihat
  `SUPABASE_SETUP.md`). Semua perangkat berbagi satu dataset yang sama. Status
  koneksi muncul di pojok kanan atas (**Cloud ✓**), dan ada tombol **↻** untuk
  menarik data terbaru.

## Keamanan (baca ini)

App ini jalan sepenuhnya di browser, jadi kode + kunci anon Supabase bisa
dibaca siapa pun yang membuka situsnya. Pada mode "Sinkron cloud cepat",
siapa pun yang tahu URL situs secara teknis bisa membaca/menulis data.
Perlakukan URL-nya seperti rahasia internal. Lihat bagian keamanan di
`SUPABASE_SETUP.md` untuk detail & opsi upgrade ke login Supabase betulan.
