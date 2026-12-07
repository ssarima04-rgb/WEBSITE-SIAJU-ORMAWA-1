# SiAju Ormawa — Repository siap GitHub Pages

## Isi repository
- `index.html` — halaman awal (Dashboard Pengurus)
- `dashboard-pengurus.html` — dashboard
- `pengajuan.html` — formulir pengajuan
- `ringkasan.html` — ringkasan pengajuan
- `status.html` — status pengajuan
- `inbox.html` — inbox pembina
- `css/style.css` — stylesheet
- `js/app.js` — JavaScript

## Cara memasang di GitHub
1. Buat repository baru di GitHub (disarankan Public).
2. Ekstrak ZIP ini di laptop.
3. Buka folder hasil ekstrak. Pilih SEMUA ISI folder ini, bukan folder luarnya dan bukan file ZIP.
4. Di halaman utama repository, pilih **Add file → Upload files**.
5. Seret semua file dan folder ke halaman upload. Pastikan `index.html`, `css`, dan `js` terlihat pada root repository.
6. Klik **Commit changes**.
7. Buka **Settings → Pages**.
8. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/(root)`, lalu **Save**.
9. Tunggu deployment selesai, lalu buka alamat yang ditampilkan GitHub Pages.

## Catatan prototipe
Ini prototipe frontend. Data demo disimpan di `localStorage` browser dan tidak tersinkron antar pengguna/perangkat. Lampiran pada formulir belum diunggah ke server. Belum ada autentikasi sungguhan atau database.
