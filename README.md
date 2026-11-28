# Kiwify — Pemutar Musik ala Spotify

Aplikasi web pemutar musik dengan HTML, CSS, JavaScript, dan PHP (tanpa database, data disimpan di file JSON).

## Struktur folder

```
kiwify/
├── index.html        Halaman utama (struktur tampilan)
├── css/style.css     Semua gaya tampilan (tema gelap & terang, responsif HP)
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

## API (`api/api.php?action=...`)

| Aksi     | Metode | Keterangan                                              |
|----------|--------|---------------------------------------------------------|
| `ping`   | GET    | Cek server hidup                                        |
| `state`  | GET    | Ambil playlist, lagu disukai, riwayat, pengaturan       |
| `save`   | POST   | Simpan state (body JSON)                                |
| `songs`  | GET    | Daftar lagu unggahan                                    |
| `upload` | POST   | Unggah lagu (multipart: `file`, `title`, `artist`, `duration`) |
| `delete` | POST   | Hapus lagu unggahan (body JSON `{"id":"..."}`)          |

## Catatan
- Kalau unggahan gagal karena ukuran file, naikkan `upload_max_filesize` dan `post_max_size` di `php.ini`
  (XAMPP: `C:\xampp\php\php.ini`), lalu restart Apache.
- Folder `data/` dan `music/` harus bisa ditulis oleh PHP.
- Font diambil dari Google Fonts; tanpa internet, tampilan memakai font sistem.
- Nama file `Artis - Judul.mp3` otomatis dipecah menjadi artis dan judul.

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
