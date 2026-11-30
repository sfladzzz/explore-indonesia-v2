# Rencana data 12 destinasi

Status: **kandidat saja. Belum ada yang masuk ke `src/data/destination.ts`.**

## Kenapa belum masuk ke data

Aturan proyek: tidak ada foto tanpa lisensi yang terverifikasi, tidak ada harga atau koordinat tanpa sumber.
Saat ini yang sudah terverifikasi hanyalah **nama file foto yang ada di Wikimedia Commons**
(ditemukan lewat pencarian di commons.wikimedia.org). Penulis, lisensi, dan resolusi tiap foto
**belum bisa dicek** karena halaman filenya tidak bisa dibuka dari lingkungan kerja Claude.
Jadi pengecekan itu dikerjakan manual, lihat bagian "Cara mengisi".

Foto dibuat tampil langsung dari Commons (tanpa mengunduh), jadi cukup nama file yang benar.
Kredit (penulis + lisensi + tautan) wajib tampil di halaman detail.

## Daftar destinasi dan kandidat foto

Tautan file: `https://commons.wikimedia.org/wiki/File:<nama file>`.
Buka halamannya, cek bahwa fotonya memang menampilkan destinasi itu dan lisensinya CC0, CC BY, CC BY-SA, atau domain publik.

| # | Destinasi | Wilayah | Kategori | Kandidat foto utama (cadangan) |
|---|-----------|---------|----------|--------------------------------|
| 1 | Kawah Putih (data sudah ada) | Jawa | Alam | `Kawah Putih Ciwidey.jpg` (`Panorama Alam Kawah Putih Ciwidey.jpg`, `Kawah Putih Bandung Indonesia.jpg`) |
| 2 | Gunung Bromo (sudah ada) | Jawa | Adventure | `Mount Bromo, Java, Indonesia.jpg` (`Mount Bromo Sunrise Left.jpg`, `Sunrise on Mount Bromo.jpg`) |
| 3 | Raja Ampat (sudah ada) | Papua | Alam | `Wayag Island, Raja Ampat (14467281965).jpg` (`Piaynemo Raja Ampat.jpg`, `Wayag Island.jpg`) |
| 4 | Candi Borobudur | Jawa | Sejarah | `Borobudur-Nothwest-view.jpg` (`Borobudur Temple.jpg`, `Borobudur temple from above.jpg`) |
| 5 | Danau Toba | Sumatra | Alam | `Samosir Island - Lake Toba.jpg` (`Toba Lake and Samosir Island.jpg`, `Lake Toba.jpg`) |
| 6 | Taman Nasional Komodo (Pulau Padar) | Bali & Nusa Tenggara | Adventure | `Padar Island, Komodo National Park, Indonesia, 20250822 0929 2659.jpg` (`Pulau Padar.jpg`, `Pulau Padar 4.jpg`) |
| 7 | Taman Nasional Tanjung Puting | Kalimantan | Alam | `Sekonyer River, Tanjung Puting National Park.jpg` (`Tanjung Puting National Park Wharf.jpg`) |
| 8 | Tana Toraja (Kete Kesu) | Sulawesi | Budaya | `Kete' Kesu' Toraja.jpg` (`Tana Toraja, Kete Kesu, tongkonan (6823189476).jpg`, `Traditional Toraja House.JPG`) |
| 9 | Taman Nasional Bunaken | Sulawesi | Alam | `Pulau Bunaken dan Gunung Manado Tua.jpg` (`Bunaken4.jpg`) |
| 10 | Sacred Monkey Forest Ubud | Bali & Nusa Tenggara | Budaya | `Monkey Forest, Ubud, Bali, Indonesia 01.JPG` (`Bali Indonesia Ubud Monkey Forest 01.JPG`) |
| 11 | Jalan Malioboro | Jawa | Belanja | `Malioboro Street, Yogyakarta.JPG` (`Daytime atmosphere on Malioboro Street, Yogyakarta.jpg`) |
| 12 | Kota Tua Jakarta (Taman Fatahillah) | Jawa | Sejarah | `Batavia Fatahillah Square, Kota Tua Jakarta 01.jpg` (`Batavia Fatahillah Square, Kota Tua Jakarta 06.jpg`) |

Kategori Kuliner belum punya destinasi. Bisa ditambah nanti (misalnya satu pasar atau sentra kuliner dengan sumber jelas).

## Cara mengisi (sekitar 2 menit per destinasi)

Kirim satu baris per destinasi dengan format ini, lalu Claude yang memasukkannya ke kode:

```
slug | file foto (yang dipakai) | penulis | lisensi | lintang, bujur | harga: label=nominal; ... | sumber harga (URL) | resmi? ya/tidak
```

Contoh pengisian:

- **Foto:** buka halaman file di Commons. Penulis dan lisensi ada di bagian "Summary" dan "Licensing".
- **Koordinat:** buka openstreetmap.org, cari tempatnya, klik kanan di titik yang dikunjungi wisatawan, pilih "Show address" atau salin koordinat dari URL.
- **Harga:** utamakan situs pengelola atau pemerintah. Kalau cuma media, tetap boleh, dan ditandai "bukan situs resmi" di UI.

Destinasi tanpa tiket (misalnya Malioboro) cukup tulis "tanpa tiket" beserta sumber yang menyatakannya.

## Yang Claude kerjakan setelah data masuk

1. Tambah field `photo` (penulis, lisensi, tautan) pada tipe `Destination`, dan tampilkan kredit di halaman detail.
2. Ganti foto Kawah Putih, Bromo, dan Raja Ampat yang tidak sesuai lokasi.
3. Isi foto Hero di Home.
4. Tulis deskripsi 2-3 kalimat per destinasi dari sumber yang dicantumkan.
