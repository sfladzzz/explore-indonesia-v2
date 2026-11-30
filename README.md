# Explore Indonesia

Website frontend untuk mengenal destinasi wisata Indonesia: cari, saring, lihat lokasi di peta, cek biaya masuk, dan baca rating.

Proyek belajar frontend oleh Usep Saeful Adzkia.

## Fitur

- Pencarian destinasi lewat nama, kota, dan provinsi.
- Filter wilayah dan kategori, dengan tombol reset.
- Peta interaktif (Leaflet + OpenStreetMap) yang mengikuti hasil filter.
- Halaman detail: ringkasan fakta, biaya masuk, rating, galeri, dan lokasi.
- **Biaya masuk** selalu menampilkan sumber dan tanggal pengecekan, dan ditandai kalau bukan situs resmi.
- **Rating** dipisah: rating dari sumber luar (belum terisi) dan rating pengunjung (disimpan di browser).
- Mode terang dan gelap, mengikuti pengaturan perangkat dan bisa diganti manual.
- Formulir saran pengunjung (tugas JavaScript: `alert`, `prompt`, `confirm`, `preventDefault`).
- Dapat dioperasikan dengan keyboard. Hasil audit otomatis axe-core (WCAG 2.1 AA): 0 pelanggaran di Home, Jelajahi, Detail, dan halaman error.

## Teknologi

React 19, TypeScript, Vite, Tailwind CSS 4, React Router 7, React Leaflet, Framer Motion, Lucide React.
TypeScript adalah JavaScript dengan sistem tipe data, jadi semua konsep JavaScript berlaku.

## Menjalankan

```bash
npm install
npm run dev      # server pengembangan
npm run build    # cek tipe (tsc) lalu build produksi ke dist/
npm run lint     # oxlint
npm run preview  # coba hasil build
```

## Struktur

```
src/
  components/   komponen UI (Navbar, DestinationCard, ExploreMap, FilterChips, ...)
  data/         data destinasi dan wilayah
  pages/        Home, Explore, DestinationDetail, NotFound
  types/        tipe TypeScript (Destination, Ticket, ExternalRating)
  utils/        format rupiah/tanggal, ikon Leaflet
docs/DESIGN.md  audit tampilan, design system, rencana halaman
```

## Menambah destinasi

Tambahkan objek baru di `src/data/destination.ts`. Aturan data:

- `slug` unik, huruf kecil dengan tanda hubung.
- `region` harus salah satu nama di `src/data/region.ts`.
- `ticket` (opsional) wajib punya `source` dan `checkedAt`. Jangan mengisi harga tanpa sumber.
- `rating` (opsional) hanya diisi dari sumber yang bisa dicek, lengkap dengan `source` dan `checkedAt`.
- Koordinat diperiksa di peta sebelum dipakai.

## Status data

Data berisi 12 destinasi, masih perlu diperiksa sebelum publikasi:

- Nama file foto, penulis, dan lisensi (semua dari Wikimedia Commons) sudah dicocokkan pemilik proyek ke halaman file di Commons pada 30 November 2026.
- Harga memuat sumber, status resmi/bukan resmi, dan tanggal cek. Kawah Putih dan Raja Ampat masih bersumber dari situs non-resmi.
- Rating Google Maps ada untuk semua destinasi (Raja Ampat memakai titik Piaynemo).
- Belum ada destinasi di Sumatra dan Kalimantan.

## Deployment

Build: `npm run build`. Folder publikasi: `dist`.
File `public/_redirects` mengatur Netlify agar semua alamat (misalnya `/destination/kawah-putih`) tetap membuka aplikasi saat halaman dimuat ulang.

## Kredit

- Peta: kontributor [OpenStreetMap](https://www.openstreetmap.org/copyright).
- Pustaka peta: [Leaflet](https://leafletjs.com).
- Font: Plus Jakarta Sans (Tokotype).
