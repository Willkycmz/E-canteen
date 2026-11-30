# E-Canteen Unpam Viktor

Platform pemesanan makanan dan minuman digital berbasis web (PWA) untuk civitas akademika Universitas Pamulang Kampus 2 (Viktor), Jl. Raya Puspitek No. 46, Tangerang Selatan.

## Fitur Utama

- **Identitas Kampus 2 UNPAM Viktor:** Menggunakan dokumentasi visual Gedung Kampus 2 Viktor, Taman Kampus, serta area dan kios Kantin UNPAM Viktor.
- **Katalog Menu & Filter Stan:** Pencarian real-time, filter kategori (`Makanan Utama`, `Minuman`, `Cemilan`), filter per stan (`A-01` s.d. `B-05`), dan status ketersediaan (`Ready` / `Habis`).
- **Keranjang Persisten & Pelacakan Antrean:** Keranjang disimpan di `localStorage` via `Zustand`, lengkap dengan catatan khusus, pilihan `Dine-in` atau `Takeaway`, metode `QRIS` atau `Tunai di Kasir`, serta pelacakan antrean digital (`V-043`, dst.).
- **Dukungan PWA Dasar:** Dilengkapi `manifest.webmanifest`, service worker (`public/sw.js`), dan halaman fallback offline (`/offline`).

## Tech Stack

- Next.js 16 (App Router) & React 19
- TypeScript
- Tailwind CSS v4
- Zustand (persistent cart state)

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

Untuk build produksi:

```bash
npm run lint
npm run build
npm run start
```
