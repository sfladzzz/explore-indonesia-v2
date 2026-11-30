import type { Ticket } from "../types/destination"

// Mengubah 54000 menjadi "Rp 54.000" memakai aturan penulisan Indonesia.
export function formatRupiah(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(amount)
}

// Mengubah "2026-11-28" menjadi "28 November 2026".
export function formatDate(isoDate: string): string {
    return new Date(isoDate).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
    })
}

// Alamat gambar dari Wikimedia Commons, dibuat dari nama file.
// encodeURIComponent mengubah spasi dan tanda kurung menjadi kode yang aman di URL.
export function commonsImageUrl(file: string, width = 1200): string {
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`
}

// Halaman file di Commons (berisi penulis dan lisensi lengkap).
export function commonsFileUrl(file: string): string {
    return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`
}

// Harga termurah yang bukan nol. null = destinasi tidak punya data tiket.
// 0 = gratis (tidak ada tiket masuk, atau semua tarif nol).
export function startingPrice(ticket?: Ticket): number | null {
    if (!ticket) return null
    const paid = ticket.prices.map((p) => p.amount).filter((a) => a > 0)
    return paid.length > 0 ? Math.min(...paid) : 0
}
