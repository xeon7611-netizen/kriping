# Arsitektur KriPing

Dokumen ini menjelaskan bagaimana kode di [main.jsx](../main.jsx) dan [style.css](../style.css) bekerja, untuk siapa pun yang akan mengubahnya.

## Gambaran besar

Proyek ini satu halaman React tanpa router. Semua bagian dirender sekali dari satu komponen `Shop`, navigasi memakai jangkar (`#manis`, `#faq`, dst.). Pemesanan **tidak** lewat API — keranjang dirangkai menjadi teks dan dikirim ke WhatsApp.

```
Data (groups)  →  State keranjang (cart)  →  Dialog keranjang  →  Pesan WhatsApp
                       ↑
                  tombol +/- (controls)
```

## Sumber data produk

Data rasa ada di konstanta `groups` di [main.jsx](../main.jsx#L8-L12), berbentuk:

```js
['manis', 'Manis & Cokelat', [
  ['Original Manis', 'sugar crystals', 15],
  ...
]]
```

Setiap rasa = `[nama, flavorPrompt, hargaRibuan]`:
- **nama** — teks yang tampil dan dipakai sebagai kunci keranjang.
- **flavorPrompt** — frasa bahasa Inggris untuk membangun prompt gambar produk.
- **hargaRibuan** — harga dikali 1000. `15` berarti Rp15.000 lewat fungsi `money()`.

Array `desc` (baris ~20) berisi deskripsi satu baris per rasa, **urutannya harus cocok** dengan urutan `groups`. Array `menu` = `groups.flatMap(g => g[2])` menyatukan semua rasa, dipakai untuk mencocokkan deskripsi.

## Gambar produk

Fungsi `photo(text)` merangkai prompt foto komersial ke endpoint text-to-image dan mengembalikan URL. Gambar di-*lazy load* di kartu produk, hero, dan section cerita. Untuk menambah rasa baru, cukup tambahkan entri di `groups` — gambar dibuat otomatis.

## State dan keranjang

- `cart` — objek `{ namaRasa: jumlah }`, di-*update* lewat fungsi `set`.
- `controls(name)` mengembalikan tombol **+/−**. Tombol **−** hanya muncul jika jumlah > 0.
- `items` menurunkan daftar rasa yang sudah dipilih; `count` total unit; `total` subtotal.
- Keranjang memakai elemen `<dialog>` bawaan browser (`dialog.current.showModal()`), jadi tidak perlu library modal.
- `message` menyusun teks pesanan: sapaan, daftar `nama x jumlah`, subtotal, dan permintaan konfirmasi stok/ongkir. Teks ini di-*encode* ke URL `https://wa.me/<nomor>?text=...`.

Nomor WhatsApp diambil dari `import.meta.env.VITE_WHATSAPP`. Jika kosong, tombol mengarah ke pembukaan keranjang untuk kontak manual.

## Animasi

Semua animasi GSAP dibungkus `gsap.matchMedia()` di dalam `useLayoutEffect`, dan dibersihkan dengan pengembalian `() => mm.revert()` saat komponen dilepas. Ada dua konteks:

1. **`(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)`** — efek tilt 3D gambar hero mengikuti gerakan kursor (`gsap.quickTo` untuk rotationX/rotationY).
2. **`(prefers-reduced-motion: no-preference)`** — animasi masuk hero, parallax scroll pada gambar tray, reveal judul/section saat scroll (`ScrollTrigger`), dan stagger pada daftar ulasan.

Karena animasi hidup di dalam `matchMedia`, pengguna yang memilih *reduced motion* otomatis mendapat tampilan statis tanpa kode tambahan. Konten tetap terbaca tanpa animasi.

Ada juga animasi CSS murni untuk logo di [style.css](../style.css) (putaran pisang dan naiknya teks brand), yang juga dibungkus `@media(prefers-reduced-motion:no-preference)`.

## Gaya visual

Token warna utama didefinisikan di `:root` efektif pada elemen `html` di [style.css](../style.css):

- `--ink` — hijau tua untuk teks dan tombol.
- `--paper` — krem sebagai latar.
- `--pad` — padding horizontal responsif berbasis lebar viewport.
- Kuning pisang `#ffcf35` dipakai di hero dan aksen `#tentang`.

Tipografi: **Bricolage Grotesque Variable** untuk judul/brand, **Plus Jakarta Sans Variable** untuk teks. Keduanya di-*self-host* lewat `@fontsource-variable`.

## Aksesibilitas

- Tombol keranjang: `aria-label="Buka keranjang, N produk"`.
- Bintang ulasan: `role="img"` + `aria-label="N dari 5 bintang"`.
- Ikon dekoratif: `aria-hidden="true"`.
- FAQ memakai `<details>`/`<summary>` bawaan.
- Tombol ulasan: `aria-expanded` + `aria-controls`.
- Konten tetap bisa dibaca tanpa animasi (dukungan `prefers-reduced-motion`).

## Catatan Blender

[kripang_render.py](../kripang_render.py) adalah skrip terpisah untuk Blender (bukan bagian dari build web). Menjalankannya menghasilkan `kripang_render.blend` dan `kripang_render.png` — render 3D gerobak KriPing beserta taman. Skrip ini tidak memengaruhi aplikasi web.
