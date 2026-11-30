# Konsep Explore Indonesia v2

Dokumen ini menjelaskan cara kerja proyek, supaya kamu bisa menjelaskannya sendiri. Riwayat lengkap perubahan ada di `git log`.

## 1. Gambaran besar

Aplikasi React satu halaman (SPA). Tidak ada backend dan tidak ada database. Semua data destinasi ada di satu file TypeScript, dan tampilan dibuat dari data itu.

```
data/destination.ts  →  pages/ (Home, Explore, DestinationDetail)  →  components/
```

Alur: data → halaman mengambil dan menyaring data → komponen kecil menampilkannya.

## 2. Teknologi dan alasannya

| Alat | Fungsi |
| --- | --- |
| React 19 + TypeScript | Tampilan berbasis komponen, tipe data dicek saat build |
| Vite | Menjalankan dan membangun proyek (`npm run dev`, `npm run build`) |
| Tailwind CSS 4 | Gaya lewat kelas utilitas, warna lewat token |
| React Router | Pindah halaman tanpa memuat ulang (`/`, `/explore`, `/destination/:slug`) |
| React Leaflet + OpenStreetMap | Peta, gratis dan tanpa API key |
| Framer Motion | Animasi transisi halaman |
| lucide-react | Ikon (bintang, dll.) |

## 3. Data (paling penting dipahami)

Semua tipe ada di `src/types/destination.ts`. Satu destinasi memuat:

- **Identitas:** nama, `slug` (dipakai di alamat URL), provinsi, wilayah, kategori, kota.
- **Deskripsi + `descriptionSource`:** ringkasan dari Wikipedia, sumbernya ditautkan.
- **Foto:** `image` (alamat gambar) dan `photo` (kredit: file, penulis, lisensi).
- **Ticket:** daftar harga, catatan, **sumber, status resmi/bukan, dan tanggal cek**. Tiga hal itu wajib supaya harga bisa diverifikasi.
- **Rating:** nilai, jumlah ulasan, sumber, tanggal cek (opsional).

Aturan yang dipegang: harga dan rating tidak boleh tanpa sumber dan tanggal. Itu yang membuat data bisa dipertanggungjawabkan.

Hal kecil yang berguna:
- Harga `0` tampil "Gratis". Daftar harga kosong atau semua nol tampil "Tanpa tiket masuk" (`startingPrice` di `utils/format.ts`).
- Foto memakai Wikimedia Commons lewat nama file (`commonsImageUrl`), jadi tidak ada file gambar di repo.
- Ingin tambah destinasi? Tambahkan satu objek di `destination.ts`. Halaman, filter, dan peta ikut otomatis.

## 4. Halaman

- **Home:** `Hero` (pencarian + foto), wilayah (`RegionExplore`), destinasi pilihan (6 pertama di array), fitur (`Principles`).
- **Explore:** pencarian dan filter wilayah dibaca dari URL (`/explore?q=bromo&region=Jawa`), jadi hasil bisa dibagikan sebagai link. Daftar kartu di kiri, peta di kanan. Di HP ada toggle Daftar/Peta.
- **DestinationDetail:** dicari lewat `slug` dari URL. Isinya foto, ringkasan, biaya masuk, rating, peta lokasi, dan form rating pengunjung.
- **NotFound:** alamat yang tidak dikenal.

Halaman Explore dan Detail dimuat malas (`React.lazy`), jadi bundel awal lebih kecil.

## 5. Tema terang/gelap

Warna tidak ditulis langsung di komponen. Semua lewat **token** di `src/index.css` (`--page`, `--ink`, `--brand`, dst.), dengan dua set nilai: terang dan gelap.

- Atribut `data-theme` di `<html>` menentukan set mana yang aktif.
- Skrip kecil di `index.html` membaca pilihan tersimpan (`localStorage`) sebelum halaman tampil, jadi tidak ada kedipan putih saat memuat.
- Tailwind memetakan token jadi kelas: `bg-page`, `text-ink`, `border-line`, `bg-brand`.
- Rasio kontras warna dihitung dan dicatat di `docs/DESIGN.md`.

Karena semua komponen memakai token, menambah tema baru cukup menambah satu set nilai.

## 6. Fitur biaya masuk dan rating

- `TicketInfo`: daftar harga, catatan, tautan sumber, label "(bukan situs resmi)" kalau perlu, dan tanggal cek.
- `RatingSummary` + `StarRating`: bintang bisa terisi sebagian (4,5 tampil setengah bintang, tidak dibulatkan jadi 5).
- `VisitorRating`: pengunjung memberi bintang sendiri. Disimpan di `localStorage`, jadi **hanya ada di browser itu** (tidak ada backend). Ini keterbatasan yang sebaiknya kamu sebut kalau ditanya.

## 7. Aksesibilitas dan kualitas

- Cek otomatis dengan axe-core: 0 pelanggaran di Home, Explore, dan 12 halaman detail, mode terang dan gelap.
- Fokus keyboard terlihat (`focus-visible`), label form ada, urutan heading benar.
- Animasi dihormati `prefers-reduced-motion`.
- Teks bahasa Indonesia, `lang="id"`.

## 8. Deploy

`npm run build` menghasilkan folder `dist`. Netlify mempublikasikan folder itu. File `public/_redirects` mengarahkan semua alamat ke aplikasi, supaya refresh di `/destination/...` tidak error 404.

## 9. Batasan yang jujur

- Penulis dan lisensi foto dicek manual oleh pemilik proyek, bukan otomatis.
- Harga cepat berubah. Tanggal cek ditampilkan supaya pembaca tahu seberapa baru datanya.
- Harga Kawah Putih dan Raja Ampat dari situs non-resmi.
- Rating Google Maps diambil manual per tanggal tertentu, bukan langsung dari API.
- Rating pengunjung hanya tersimpan per browser.
- Belum ada destinasi di Sumatra dan Kalimantan.

## 10. Kalau ditanya "kenapa begini?"

- **Kenapa tanpa backend?** Lingkup tugas adalah frontend, dan data statis cukup untuk 12 destinasi.
- **Kenapa foto dari Commons?** Berlisensi bebas, asal ada kredit. Itu sebabnya setiap foto punya penulis dan lisensi.
- **Kenapa ada sumber dan tanggal di harga?** Supaya tidak menyajikan angka yang tidak bisa diperiksa.
- **Kenapa token warna?** Satu tempat untuk mengubah warna, dan dua tema tanpa menulis ulang komponen.
