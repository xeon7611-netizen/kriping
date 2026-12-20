# Panduan agen KriPing

KriPing adalah toko keripik pisang satu halaman dengan katalog 16 rasa, keranjang, dan pemesanan lewat WhatsApp. Gunakan bahasa Indonesia yang ramah dan ringkas.

## Struktur proyek

- `index.html`: halaman awal Vite.
- `main.jsx`: komponen React 19, data produk, keranjang, tautan WhatsApp, dan animasi GSAP ScrollTrigger.
- `style.css`: tata letak, tipografi, dan tampilan responsif.
- `package.json`: skrip dan dependensi. Jangan edit hasil build di `dist/` atau isi `node_modules/`.

## Saat mengubah toko

- Baca bagian yang terkait dan batasi perubahan pada permintaan pengguna.
- Pertahankan identitas visual KriPing dan navigasi antarbagian kecuali diminta mengubahnya.
- Saat mengubah urutan produk, cocokkan kembali nama, deskripsi, harga, dan gambar setiap rasa.
- Jangan mengarang nomor penjual, harga, rating, atau ulasan. Konfirmasikan data contoh sebelum publikasi.
- Hormati `prefers-reduced-motion`. Pastikan konten tetap terbaca tanpa animasi dan bersihkan animasi GSAP saat komponen dilepas.

## Menjalankan dan memeriksa

1. Jika dependensi belum terpasang, jalankan `npm ci`.
2. Jalankan `npm run dev` dan gunakan URL yang dicetak Vite. Gunakan kembali server proyek yang sudah aktif jika tersedia.
3. Untuk perubahan tampilan, periksa bagian terkait di HP dan desktop. Untuk perubahan transaksi, uji tambah dan kurangi produk dari kedua kategori, subtotal, serta isi pesan WhatsApp tanpa mengirim pesanan.
4. Setelah perubahan kode, jalankan `npm run build`. Laporkan hasil build dan pemeriksaan browser secara terpisah. Sebutkan pemeriksaan yang belum dilakukan.
