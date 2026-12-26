# Undangan Digital Adat Minangkabau

Website undangan pernikahan digital responsif (mobile-first + split-screen desktop) bertema adat **Minangkabau** dengan palet bangsawan **Marawa** (Hitam Obsidian, Merah Marun Songket, Emas Antikan, dan Gading Hangat).

## Fitur Utama
- **Gerbang Cover Tabir Songket** — Tirai kiri/kanan terbelah halus saat tombol **Buka Undangan** ditekan.
- **Personalisasi Nama Tamu via URL** — Tambahkan `?to=Nama+Tamu` (contoh: `index.html?to=Bpk.+Ahmad+%26+Keluarga`).
- **Musik Latar Otomatis** — Menggunakan sintesis pentatonik lembut bernuansa *Saluang & Talempong* melalui Web Audio API (tanpa ketergantungan file eksternal), atau bisa diganti MP3 Anda sendiri lewat `data.js`.
- **Hitung Mundur Live** & **Simpan ke Kalender (.ics)**.
- **Pasambahan & Pantun Minang**, **Anak Daro & Marapulai**, **Malam Bainai · Akad Nikah · Baralek Gadang**, **Nuansa Busana Marawa**, **Kisah Kami**.
- **Galeri Foto dengan Lightbox** (dukungan tombol panah keyboard & Escape).
- **Amplop Digital / Tanda Kasih** — Tab Transfer Bank (salin rekening sekali klik), QRIS, dan Kirim Kado Fisik.
- **RSVP & Untaian Doa Tamu** — Tersimpan di `localStorage`, dilengkapi statistik kehadiran, tombol suka, dan kirim konfirmasi ke WhatsApp.
- **Generator Link Tamu (Khusus Tuan Rumah)** — Klik tautan di footer atau buka `?admin=1` untuk membuat daftar link personal & pesan WhatsApp siap kirim.

## Cara Mengganti Data
1. Buka file [`data.js`](data.js).
2. Sesuaikan:
   - Nama mempelai, gelar, suku/asal, dan nama orang tua di bagian `couple`.
   - Tanggal, jam, lokasi, dan link Google Maps di bagian `events`.
   - Nomor rekening, QRIS (`meta.qrisImageUrl`), dan alamat kado di bagian `gifts`.
   - Nomor WhatsApp tujuan RSVP di `meta.whatsappNumber` (format `628...`).
   - Musik latar kustom di `meta.audioUrl` (misalnya `"assets/musik.mp3"`).
3. Ganti gambar di folder `assets/` dengan foto asli (nama file yang sama agar langsung terhubung).

## Cara Menjalankan Lokal
Cukup buka `index.html` di browser modern, atau jalankan server lokal:
```powershell
npx serve undangan-minang
```

## Catatan Publikasi Gratis
Folder `undangan-minang` bersifat statis murni (`HTML` + `CSS` + `JS` + `assets/`), sehingga dapat langsung di-upload ke **Netlify Drop**, **Vercel**, atau **GitHub Pages** tanpa konfigurasi build tambahan.
