// Satu baris harga, contoh: { label: "Dewasa (WNI)", amount: 63000 }
export type TicketPrice = {
    label: string
    amount: number // dalam rupiah, angka saja
}

// Info biaya masuk. Selalu ada sumber dan tanggal cek supaya bisa diverifikasi.
export type Ticket = {
    prices: TicketPrice[] // kosong atau semua 0 = tanpa tiket masuk (gratis)
    notes?: string
    source: {
        name: string
        url: string
        isOfficial: boolean
    }
    checkedAt: string // format "YYYY-MM-DD"
}

// Rating dari sumber luar (misalnya Google Maps). Boleh kosong.
export type ExternalRating = {
    value: number // 0 sampai 5
    count: number // jumlah ulasan
    source: string
    url?: string
    checkedAt: string // format "YYYY-MM-DD"
}

// Kredit foto dari Wikimedia Commons. Wajib ada untuk foto berlisensi CC BY / CC BY-SA.
export type PhotoCredit = {
    file: string // nama file persis di Commons, contoh: "Piaynemo Island.jpg"
    author: string
    license: string // contoh: "CC BY-SA 4.0"
    licenseUrl?: string // kosong untuk Public Domain / CC0 yang tidak butuh tautan
}

export type Destination = {
    id: number
    name: string
    slug: string
    province: string
    region: string
    category: string
    city: string
    description: string
    // Sumber kalimat deskripsi (misalnya halaman Wikipedia), boleh kosong.
    descriptionSource?: { name: string; url: string }
    image: string
    photo?: PhotoCredit
    gallery: string[]
    latitude: number
    longitude: number
    ticket?: Ticket
    rating?: ExternalRating
}
