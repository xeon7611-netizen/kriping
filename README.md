# KriPing

Toko keripik pisang satu halaman dengan katalog 16 rasa, keranjang, dan pemesanan lewat WhatsApp.

Dibuat dengan Vite + React 19, animasi GSAP ScrollTrigger, dan ikon Lucide. Tanpa backend — pesanan dikirim lewat tautan WhatsApp.

## Menjalankan

```bash
npm ci        # pasang dependensi (sekali saja)
npm run dev   # server pengembangan, buka URL yang dicetak Vite
npm run build # build produksi ke dist/
```

## Konfigurasi

Satu environment variable opsional:

| Variabel | Fungsi | Contoh |
| --- | --- | --- |
| `VITE_WHATSAPP` | Nomor WhatsApp penjual (format internasional tanpa `+`) | `6281234567890` |

Buat file `.env` di root:

```
VITE_WHATSAPP=6281234567890
```

Jika kosong, tombol pesan akan mengarahkan pembeli membuka keranjang untuk konfirmasi kontak manual.

## Struktur proyek

| File | Isi |
| --- | --- |
| [index.html](index.html) | Halaman awal Vite, memuat `main.jsx`. |
| [main.jsx](main.jsx) | Komponen React, data produk, keranjang, tautan WhatsApp, animasi GSAP. |
| [style.css](style.css) | Tata letak, tipografi, warna, tampilan responsif. |
| [package.json](package.json) | Skrip dan dependensi. |
| [kripang_render.py](kripang_render.py) | Skrip Blender untuk render 3D gerobak KriPing (terpisah dari web). |

Jangan edit hasil build di `dist/` atau isi `node_modules/`.

## Dokumentasi lain

- [Arsitektur](docs/ARSITEKTUR.md) — alur data dan struktur kode.
- [Panduan pemilik toko](docs/PANDUAN-PEMILIK-TOKO.md) — mengubah harga, rasa, dan kontak.
- [Katalog rasa](docs/KATALOG-RASA.md) — tabel lengkap 16 rasa.

## Catatan kejujuran data

Rating, ulasan, dan angka penjual di halaman ini adalah **contoh**. Konfirmasi data asli sebelum publikasi. Jangan mengarang nomor penjual, harga, rating, atau ulasan.
