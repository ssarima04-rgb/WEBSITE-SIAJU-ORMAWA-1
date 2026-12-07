# SiAju Ormawa — Prototipe Frontend

## Isi folder
- `dashboard-pengurus.html` — dashboard pengurus mahasiswa
- `pengajuan.html` — formulir pengajuan kegiatan
- `ringkasan.html` — daftar pengajuan lokal
- `status.html` — status awal pengajuan
- `inbox.html` — tampilan inbox pembina (placeholder)
- `css/style.css` — stylesheet bersama
- `js/app.js` — validasi formulir dan penyimpanan LocalStorage

## Cara menjalankan
1. Ekstrak ZIP ini.
2. Buka folder `siaj u-ormawa-vscode` melalui Visual Studio Code.
3. Pasang ekstensi **Live Server** jika belum ada.
4. Klik kanan `dashboard-pengurus.html` → **Open with Live Server**.
5. Buka menu Ajukan Kegiatan, isi formulir, lalu kirim.
6. Lihat hasilnya pada Ringkasan Pengajuan dan Status Pengajuan.

## Catatan prototipe
Ini adalah frontend demo. Data teks disimpan di `localStorage` browser yang sama. File yang dipilih hanya divalidasi nama/ukuran dan **belum diunggah**. Belum ada login sungguhan, database, sinkronisasi antar pengguna, atau panel admin. Untuk penggunaan nyata, backend, autentikasi, penyimpanan file, dan kontrol akses perlu ditambahkan.
