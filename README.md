# Kiwify — Pemutar Musik ala Spotify

Aplikasi web pemutar musik dengan HTML, CSS, JavaScript, dan PHP (tanpa database, data disimpan di file JSON).

## Struktur folder

```
kiwify/
├── index.html        Halaman utama (struktur tampilan)
├── css/style.css     Gaya dasar tampilan (responsif HP)
├── css/calm.css      Skin aktif "Kalem": mode malam & siang
├── css/edit.css      Gaya modal edit nama/foto + transisi ganti mode
├── supabase-meta.sql SQL tabel edit bersama (khusus mode Supabase)
├── js/app.js         Logika aplikasi: synthesizer musik, pemutar, playlist, antrean, jam
├── api/api.php       Backend: simpan playlist/lagu disukai, unggah & hapus lagu
├── data/             Dibuat otomatis: state.json (playlist dll) & songs.json (daftar unggahan)
└── music/            File lagu yang diunggah
```

## Cara menjalankan

### Opsi 1 — XAMPP (Windows)
1. Salin folder `kiwify` ke `C:\xampp\htdocs\`.
2. Buka XAMPP Control Panel, klik **Start** pada **Apache**.
3. Buka browser ke `http://localhost/kiwify/`.

### Opsi 2 — Server bawaan PHP
Dari dalam folder `kiwify`, jalankan:

```
php -S localhost:8000 -d upload_max_filesize=50M -d post_max_size=55M
```

Lalu buka `http://localhost:8000/`.

### Tanpa PHP
`index.html` juga bisa dibuka langsung (klik dua kali). Aplikasi tetap jalan dalam **mode offline**:
playlist tersimpan di localStorage browser dan lagu yang diunggah hilang saat halaman ditutup.
Status mode terlihat di bagian bawah sidebar.

## Fitur
- 19 lagu bawaan yang disintesis langsung di browser (Web Audio API), 6 genre
- Play/pause, next/prev, seek, volume, mute, acak (shuffle), ulangi (semua / satu)
- Beranda, pencarian, halaman album, artis, dan mix per genre
- Lagu yang disukai, playlist (buat, edit, hapus, tambah/hapus lagu)
- Antrean: "Putar berikutnya" dan "Tambahkan ke antrean"
- Panel "Sedang diputar" dengan visualizer
- Unggah lagu sendiri (MP3, WAV, OGG, M4A, AAC, FLAC, OPUS, WEBM; maks. 50 MB), bisa drag & drop
- Jam real time dan tanggal dalam bahasa Indonesia
- Pintasan keyboard: Spasi, ← →, N, P, L, /, **Ctrl/⌘+K** (pencarian cepat), **F** (mode imersif)
- Lapisan tampilan (`css/polish.css`, `js/fx.js`): aurora yang mengikuti warna lagu, transisi bertahap, spotlight & tilt 3D, banner Pilihan Hari Ini, chip mood, pencarian cepat, mode imersif dengan visualizer melingkar

## Desain "Kalem" — mode siang & malam
- Palet lembut: **malam** = arang kebiruan + putih hangat + hijau sage; **siang** = krem kertas + teks arang + sage tua. Tanpa langit animasi atau efek neon.
- Tombol matahari/bulan di bilah atas mengganti mode. Pilihan tersimpan di state dan `localStorage` (`kiwify.theme`).
- Warna ada di `css/calm.css` (ubah `--accent` / `--accent2` untuk mengganti warna utama). Mode diatur lewat `data-theme="light|dark"` pada `<html>`.

## Edit nama & foto (lagu, artis, album) — terlihat semua pengguna
- **Lagu**: menu ⋯ pada baris lagu → *Edit nama & foto*, atau ikon pensil di panel "Sedang diputar". **Album / Artis**: ikon pensil di halamannya.
- Harus login untuk mengedit. Perubahan disimpan di server dan dilihat semua pengguna (termasuk tamu); tampilan pengguna lain diperbarui otomatis tiap ±20 detik.
- Mode PHP: disimpan di `data/meta.json` (API `meta` dan `meta_set`).
- Mode Supabase: jalankan sekali `supabase-meta.sql` di SQL Editor Supabase (membuat tabel `kiwify_meta`).
- Tanpa server (offline): perubahan hanya tersimpan di browser.
- File lagu asli tidak diubah. Mengganti nama artis/album berlaku ke semua lagunya; "Pakai foto bawaan" mengembalikan sampul otomatis.

## Profil & foto terlihat semua pengguna
- **Profil sendiri** (bio + foto): klik nama akun di bilah atas. Pengguna lain bisa melihatnya lewat ikon/nama di Pesan atau dengan mengetuk `@nama` pengunggah pada baris lagu. Daftar profil diperbarui otomatis tiap ±20 detik.
- **Foto lagu, artis, album**: lihat bagian Edit nama & foto di atas.
- Mode PHP: profil disimpan di `data/users.json` (aksi `update_profile`, dibaca lewat `users`).
- Mode Supabase: jalankan `supabase-meta.sql` sekali (membuat `kiwify_meta` dan kolom `bio`, `avatar` pada `gelombang_users`).

## Chat ala Telegram + stiker kustom
- **Daftar chat**: pencarian, tab Semua / Belum dibaca / Online, pratinjau pesan terakhir, jam, centang baca, lencana belum dibaca. Di HP tampil satu panel dengan tombol kembali.
- **Menu ☰**: Profil saya, Kontak, Stiker saya, Latar chat (6 pilihan), Unggah & kirim lagu, Tandai semua dibaca, Muat ulang.
- **Menu chat ⋮**: Lihat profil, Cari di chat, Bisukan, Kirim lagu, Bersihkan riwayat.
- **Pesan**: gelembung bergrup dengan ekor, pemisah hari, balas (kutipan), salin, teruskan, hapus untuk saya / untuk semua (klik kanan atau tombol ⋯ pada pesan), emoji besar, tautan aktif, kartu lagu.
- **Stiker kustom**: tombol 😊 → tab Stiker → **Buat**. Pilih gambar, geser/zoom, tambah teks, pilih bentuk (kotak membulat, lingkaran, bebas transparan) dan garis tepi putih. Stiker tersimpan di server (maks. 60 per pengguna) dan tampil di chat penerima; tab *Komunitas* menampilkan stiker pengguna lain.
- Data stiker: tabel `kiwify_stickers` (Supabase, lihat `supabase-meta.sql`) atau `data/stickers.json` (PHP). Balasan dan stiker dikodekan di awal teks pesan (`⟦r:id⟧`, `⟦s:id⟧`), jadi tabel pesan tidak perlu diubah.

## API (`api/api.php?action=...`)

| Aksi     | Metode | Keterangan                                              |
|----------|--------|---------------------------------------------------------|
| `ping`   | GET    | Cek server hidup                                        |
| `state`  | GET    | Ambil playlist, lagu disukai, riwayat, pengaturan       |
| `save`   | POST   | Simpan state (body JSON; termasuk `theme`)            |
| `songs`  | GET    | Daftar lagu unggahan                                    |
| `users`  | GET    | Daftar pengguna + bio & foto profil (semua pengguna)    |
| `update_profile` | POST | Ubah bio & foto profil sendiri (wajib login)       |
| `stickers` | POST | Ambil stiker (`ids`, `scope`: mine / community)        |
| `sticker_add` / `sticker_delete` | POST | Buat / hapus stiker sendiri (wajib login) |
| `delete_msg` | POST | Hapus pesan milik sendiri untuk semua pihak          |
| `meta`   | GET    | Edit nama/foto lagu, artis, album (semua pengguna)      |
| `meta_set` | POST | Ubah/hapus satu edit (wajib login)                      |
| `upload` | POST   | Unggah lagu (multipart: `file`, `title`, `artist`, `duration`) |
| `delete` | POST   | Hapus lagu unggahan (body JSON `{"id":"..."}`)          |

## Catatan
- Kalau unggahan gagal karena ukuran file, naikkan `upload_max_filesize` dan `post_max_size` di `php.ini`
  (XAMPP: `C:\xampp\php\php.ini`), lalu restart Apache.
- Folder `data/` dan `music/` harus bisa ditulis oleh PHP.
- Font diambil dari Google Fonts; tanpa internet, tampilan memakai font sistem.
- Nama file `Artis - Judul.mp3` otomatis dipecah menjadi artis dan judul.
- Saat mengunggah, muncul form untuk mengisi **nama lagu**, **nama artis**, dan **foto** (opsional); isian awal diambil dari nama file. Batal = file itu tidak diunggah. Foto disimpan sebagai edit bersama (lihat bagian Edit nama & foto).

## mofusand (peliharaan)
- Tanpa sistem koin: semua makanan & minuman gratis, tapi punya efek berbeda (kenyang, hidrasi, senang, energi, bersih, sehat).
- 13 makanan dan 7 minuman; makanan manis/berminyak menurunkan kebersihan & kesehatan.
- Dua pet: mofusand dan Sharky (kucing berkostum hiu). Ganti lewat dua tombol bulat di atas; status masing-masing tersimpan terpisah.
- Ruangan berganti otomatis dengan transisi: dapur (makan/minum), ruang main (mini-game), kamar mandi (mandi), kamar tidur (tidur).
- Gerakan: berjalan dengan percepatan halus + goyang langkah, peregangan, menguap, melihat sekitar, perut bunyi saat lapar.
- Interaksi: ketuk untuk melompat, usap/geser di badannya untuk dielus (mata menutup, hati muncul), menari mengikuti dentuman lagu yang diputar.

## Tampilan
- `css/skin.css`: palet "Apricot × Shark Blue" (apricot hangat + biru-abu hiu di atas dasar tinta; mode terang berwarna krem). Semua warna dikelola lewat variabel di bagian atas file itu, ganti `--accent` dan `--accent2` untuk mengubah seluruh tema.
- Warna lagu tidak lagi mengubah aksen aplikasi; hanya memengaruhi cahaya latar.
