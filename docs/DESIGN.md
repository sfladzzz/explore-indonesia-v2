# Explore Indonesia: Rencana Desain (Phase 7)

Dokumen ini adalah hasil audit dan keputusan desain sebelum menulis kode redesign.
Status: **rencana, belum diterapkan.**

## 1. Audit tampilan sekarang

Diambil dari screenshot Home, Explore, dan Detail (1440 px dan 375 px).

| # | Temuan | Keyakinan |
|---|--------|-----------|
| 1 | Kartu wilayah memakai gambar peta atlas hasil scan. Teks putih di atas peta yang ramai sulit dibaca (terutama Sumatra, Sulawesi). | pasti |
| 2 | **Kalimantan tidak ada di `region.ts`**, padahal ada di filter Explore. Home hanya menampilkan 5 dari 6 wilayah, dan baris kedua grid 3 kolom terisi 2 kartu. | pasti |
| 3 | Konten Hero dan section lain tidak sejajar: Hero menaruh `px-6` di dalam `max-w-7xl`, section lain di luar. Selisih sekitar 23 px di layar 1440. | pasti |
| 4 | Teks kecil `neutral-400` pada putih kontrasnya 2,52:1. Standar WCAG AA minimal 4,5:1. | pasti |
| 5 | Teks `neutral-500` pada latar `neutral-100` kontrasnya 4,35:1, juga di bawah 4,5:1 untuk teks kecil. | pasti |
| 6 | Bahasa campur: judul dan tombol Inggris, deskripsi Indonesia. Ada kalimat canggung ("Destination World Exploring", "view →"). | pasti |
| 7 | Foto di Hero dan galeri kedua adalah gerbang pura Bali, dipakai untuk semua destinasi. Tidak cocok dengan konten. | pasti |
| 8 | Tidak ada mode gelap. Semua warna ditulis langsung (`#1f6f5c`, `neutral-*`), tidak lewat token. | pasti |
| 9 | Halaman Home tidak punya alasan untuk berlama-lama: tiga kartu lalu peta wilayah. Tidak ada pencarian di Hero. | kemungkinan besar |

## 2. Arah desain

**Referensi dari lo:** struktur getartcraft.com. Yang diambil: Hero dengan tombol CTA ganda,
section berurutan dengan penanda, grid kartu berindeks, bagian prinsip 3x2, CTA penutup,
footer 4 kolom, dan dua tema (terang/gelap).

**Yang sengaja tidak ditiru:** warna biru dan hitam pekat, screenshot aplikasi, bahasa teknis.
Identitas Explore Indonesia dipertahankan: hijau tropis, foto alam, bahasa Indonesia.

**Keputusan:**
- Bahasa antarmuka: **Indonesia penuh**. Nama tempat tetap nama aslinya.
- Penanda section memakai nomor kecil karena urutan Home memang berurutan
  (wilayah, destinasi, alasan memakai situs). Tidak dipasang di halaman lain.
- Satu elemen yang paling diingat: **kartu destinasi** (foto besar, harga, rating, dan sumber).
  Elemen lain dibuat tenang.
- Gerak: satu animasi saat halaman Home dimuat, plus respons terhadap aksi pengguna
  (hover, buka menu, ganti tema). Tidak ada fade-in di tiap section.
  Hormati `prefers-reduced-motion`.

## 3. Design system

### Warna (token CSS, berganti otomatis per tema)

| Token | Terang | Gelap | Fungsi |
|-------|--------|-------|--------|
| `--bg` | `#f6f7f4` | `#0e1411` | Latar halaman |
| `--surface` | `#ffffff` | `#151d19` | Kartu, navbar |
| `--ink` | `#14201b` | `#e8efe9` | Teks utama |
| `--muted` | `#56635c` | `#9aa8a0` | Teks sekunder |
| `--line` | `#d9ded8` | `#26332d` | Garis dan border |
| `--brand` | `#1f6f5c` | `#4fb89b` | Tombol, tautan, aksen |
| `--on-brand` | `#ffffff` | `#0e1411` | Teks di atas tombol brand |
| `--star` | `#9a6200` | `#f0b429` | Bintang rating |

Kontras sudah dihitung (WCAG):

| Pasangan | Rasio |
|----------|-------|
| `--ink` di `--bg` (terang) | 15,60 |
| `--muted` di `--bg` (terang) | 5,86 |
| `--brand` di `--bg` (terang) | 5,60 |
| `--on-brand` di `--brand` (terang) | 6,02 |
| `--ink` di `--bg` (gelap) | 15,93 |
| `--muted` di `--bg` (gelap) | 7,53 |
| `--muted` di `--surface` (gelap) | 6,94 |
| `--brand` di `--bg` (gelap) | 7,69 |
| `--star` di `--bg` (terang) | 4,74 |
| `--star` di `--bg` (gelap) | 10,00 |

Semua pasangan teks di atas 4,5:1.

### Tipografi
- Satu keluarga: **Plus Jakarta Sans** (typeface karya desainer Indonesia, Tokotype), bobot 400, 500, 700.
- Skala: 14 / 16 / 20 / 28 / 40 / 64 px. Judul Hero 64 px (40 px di mobile), bobot 700, `letter-spacing` rapat.
- Panjang baris maksimal 65 karakter. Angka harga memakai `tabular-nums`.

### Bentuk dan jarak
- Jarak dasar 8 px. Section: 96 px (desktop), 64 px (mobile).
- Radius: 12 px untuk kartu, 999 px khusus tombol dan chip. Hanya dua nilai.
- Satu container `max-w-7xl` + `px-6` di semua halaman (menyelesaikan temuan 3).
- Fokus keyboard: outline 2 px `--brand`, offset 2 px, di semua elemen interaktif.

## 4. Rencana per halaman

**Navbar.** Logo, Beranda, Jelajahi, Wilayah, tombol tema (terang/gelap/ikuti sistem), tombol "Jelajahi". Menu mobile sudah punya ARIA yang benar, dipertahankan.

**Home.**
1. Hero: judul, satu kalimat, kolom pencarian (mengarah ke `/explore?q=`), dua tombol. Statistik diambil dari data nyata (jumlah destinasi, jumlah wilayah), bukan angka karangan.
2. `01 Wilayah`: 6 kartu (Kalimantan ditambahkan), foto alam nyata, bukan peta atlas.
3. `02 Destinasi pilihan`: grid kartu berindeks dengan kategori, foto, harga, rating.
4. `03 Kenapa Explore Indonesia`: grid 3x2 berisi fitur yang benar-benar ada: harga bersumber, peta interaktif, filter wilayah dan kategori, rating pengunjung, mode gelap, bisa dipakai dengan keyboard.
5. CTA penutup dan footer 4 kolom.

**Explore.** Bilah filter menempel di atas (sticky), jumlah hasil, grid kartu, peta dengan tile sesuai tema. Di mobile ada pilihan Daftar/Peta.

**Detail.** Foto lebar penuh, baris fakta (kategori, wilayah, harga mulai, rating), deskripsi, biaya masuk dan rating (sudah ada), galeri, peta.

**Peta.** Mode terang: tile OpenStreetMap. Mode gelap: tile gelap berlisensi bebas (opsi: CARTO Dark Matter, perlu atribusi) atau filter CSS pada tile.

## 5. Urutan implementasi
1. Token warna, font, dan tombol tema (tanpa kedip saat muat).
2. Navbar dan Footer.
3. Kartu destinasi dan kartu wilayah.
4. Home.
5. Explore.
6. Detail dan peta.
7. Uji responsif, kontras, keyboard, lalu perbaiki.

## 6. Data (dikerjakan terpisah, sesudah desain)
- Tambah ke sekitar 12 destinasi, tiap data punya sumber harga dan koordinat tercatat.
- Foto memakai **lisensi bebas** (Wikimedia Commons: CC0, CC BY, CC BY-SA). Simpan nama fotografer, lisensi, dan tautan di data, tampilkan sebagai kredit foto.
- Ganti foto Hero dan galeri yang tidak cocok. Tambahkan Kalimantan.
- Deskripsi ditulis ulang, minimal dua kalimat yang spesifik per tempat.
