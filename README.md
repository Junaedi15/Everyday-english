# Everyday English

Aplikasi web untuk belajar bahasa Inggris bagi penutur bahasa Indonesia. Bisa dipasang seperti aplikasi di HP (PWA), tetap jalan tanpa internet, gratis, dan tanpa akun.

**Coba sekarang:** https://junaedi15.github.io/Everyday-english/

## Fitur

**Kosakata**
- 5.431 kata umum dengan cara baca ala Indonesia, arti, contoh kalimat, dan bentuk V2/V3/V-ing untuk kata kerja. Daftar kata disusun dengan mengacu pada daftar Oxford 3000 dan 5000.
- Pencarian, filter kelas kata, lompat huruf A–Z, kata tersimpan, dan kata sulit.
- Suara dari browser (kecepatan normal atau lambat) dan latihan ucapan (butuh Chrome dan mikrofon).

**Harian**
- Rencana 15 kata baru per hari (bisa diatur 5–30) dengan cincin progres, kalender, dan hitungan target beruntun.
- Satu hari ulangan tiap pekan tanpa kata baru (hari bisa dipilih atau dimatikan).
- Empat tab: Hafalan, Kartu, Kuis (arti, ketik, dengar, dikte), dan Kalimat (isi titik, bentuk kata kerja).
- Ulangan berjarak untuk kata yang sudah hafal, ditambah pengingat harian.

**Tata bahasa**
- 74 pelajaran level A1–C1: penjelasan, rumus, contoh dwibahasa, kesalahan umum, dan 5 soal tiap pelajaran.
- Latihan campuran dan per level, mode ketik jawaban, susun kalimat, dan latihan ulang soal yang pernah salah.
- 30 bacaan dan dialog pendek A1–C1 dengan soal pemahaman. Terjemahan bisa disembunyikan, dan kata di dalam teks bisa diketuk.

**Lainnya**
- Statistik belajar: kata hafal per minggu, peta hari belajar, dan kemajuan per kelas kata dan level.
- Cadangan dan pemulihan progres lewat berkas atau teks.
- Bekerja offline setelah dibuka sekali.

## Memasang di HP

1. Buka tautan di atas dengan Chrome atau Samsung Internet.
2. Buka menu ⋮, lalu pilih **Instal aplikasi** (atau **Tambahkan ke layar utama**).

## Data dan privasi

- Progres tersimpan hanya di browser perangkatmu. Tidak ada server, akun, atau pelacakan.
- Tiap perangkat punya progres sendiri. Untuk memindahkan, pakai **Pengaturan → Unduh cadangan**, lalu **Pulihkan dari berkas** di perangkat lain.
- Menghapus data situs atau memakai alamat yang berbeda akan memulai dari nol, jadi unduh cadangan lebih dulu.
- Satu-satunya permintaan ke luar adalah font dari Google Fonts saat online. Latihan ucapan memakai pengenalan suara bawaan browser, dan di Chrome audionya diproses oleh layanan Google.
- Notifikasi pengingat tidak dijamin tepat waktu saat aplikasi tertutup, karena tidak ada server yang mengirimnya.

## Isi repositori

Hanya berkas yang dibutuhkan untuk menayangkan situs, semuanya di akar tanpa folder:

| Berkas | Fungsi |
| --- | --- |
| `index.html` | Aplikasi lengkap. Data kosakata, pelajaran, dan bacaan sudah tertanam di dalamnya |
| `app.css` | Gaya tampilan |
| `sw.js` | Service worker untuk offline, cache, dan pengingat. Nomor versi `ee-vNN` dinaikkan tiap pembaruan |
| `manifest.webmanifest` | Data pemasangan sebagai aplikasi |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Ikon aplikasi |
| `README.md` | Berkas ini |

## Memperbarui situs

1. Di GitHub, pilih **Add file → Upload files** dan unggah berkas yang berubah (biasanya `index.html`, `app.css`, dan `sw.js`) dengan nama yang persis sama. Berkas lama akan tertimpa.
2. Pastikan nama berkasnya `index.html`, bukan `index (2).html`. HP sering menambahkan angka pada unduhan kedua. Kalau terlanjur ada `index (2).html`, hapus berkas itu setelah `index.html` terunggah.
3. Tunggu sekitar 1–2 menit sampai GitHub Pages selesai. Di aplikasi yang sudah terpasang, buka lalu tutup sekali supaya versi baru aktif.

## Catatan teknis

JavaScript murni tanpa framework, Tailwind CSS yang dikompilasi menjadi `app.css`, dan service worker untuk mode offline. Data kosakata, tata bahasa, dan bacaan ditulis sebagai berkas teks lalu digabung menjadi satu `index.html` saat build, dengan pengujian otomatis sebelum rilis. Kode sumber dan skrip build tidak disertakan di repositori ini.

Proyek pribadi untuk belajar. Tidak berafiliasi dengan Oxford University Press.
