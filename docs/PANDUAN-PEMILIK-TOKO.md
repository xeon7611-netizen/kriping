# Panduan Pemilik Toko

Panduan ini untuk mengubah isi toko **tanpa perlu jago coding**. Semua perubahan ada di file [main.jsx](../main.jsx). Setelah mengubah, simpan file — server `npm run dev` akan memuat ulang halaman otomatis.

## Mengubah harga

Harga ditulis dalam **ribuan** di dalam array `groups`. Contoh baris:

```js
['Original Manis', 'sugar crystals', 15],
```

Angka `15` berarti **Rp15.000**. Untuk menaikkan jadi Rp16.000, ubah `15` menjadi `16`. Jangan tambahkan titik atau "Rp" — hanya angka.

## Mengubah nama rasa

Ganti teks pertama pada baris rasa:

```js
['Original Manis', 'sugar crystals', 15],
```

menjadi, misalnya:

```js
['Manis Klasik', 'sugar crystals', 15],
```

Nama ini juga menjadi kunci di keranjang, jadi jangan gunakan nama yang sama dua kali.

## Menambah rasa baru

Tambahkan satu baris baru di dalam kategori yang sesuai, lalu:

1. Tambahkan deskripsi satu baris di array `desc` pada **urutan yang sama**.
2. Bagian `'sugar crystals'` adalah frasa bahasa Inggris untuk menggambarkan tampilan rasa pada gambar produk. Ganti sesuai rasa (mis. `'chili flakes'`, `'cheese powder'`).

Contoh menambah satu rasa manis:

```js
['Pandan', 'pandan extract and green coconut flakes', 18],
```

## Menghapus rasa

Hapus barisnya dari `groups` **dan** hapus deskripsi yang bersesuaian di array `desc`. Jika tidak, deskripsi rasa lain akan bergeser dan tidak cocok.

## Menyetel nomor WhatsApp

Nomor disimpan lewat environment variable. Buat file `.env` di folder proyek:

```
VITE_WHATSAPP=6281234567890
```

- Gunakan format internasional tanpa tanda `+` (awali `62`).
- Setelah mengubah `.env`, hentikan lalu jalankan ulang `npm run dev`.
- Jika dibiarkan kosong, pembeli diarahkan untuk menghubungi penjual secara manual.

## Mengganti ulasan pelanggan

Ulasan contoh ada di array `reviews`. Setiap entri:

```js
['Dina', '12 Des 2026', 5, 'Cokelat Lumer', 'Teks ulasan...'],
```

Urutan: **nama, tanggal, bintang (1–5), rasa yang dipesan, teks ulasan**.

**Penting:** ulasan dan rating saat ini adalah **contoh**. Ganti dengan ulasan asli pelanggan sebelum toko dipublikasikan. Jangan mengarang penjual, harga, rating, atau ulasan.

## Aturan penting

- Jangan mengubah file di `dist/` atau `node_modules/` — itu hasil build dan dependensi.
- Pertahankan identitas visual (hijau, krem, kuning) dan navigasi antarbagian kecuali memang ingin diubah.
- Setelah perubahan besar, jalankan `npm run build` untuk memastikan tidak ada error.

## Menjalankan di komputer sendiri

```bash
npm ci        # sekali saja, memasang dependensi
npm run dev   # jalankan, lalu buka URL yang muncul
npm run build # bikin versi siap-unggah ke hosting
```
