import SectionHeading from "../SectionHeading/SectionHeading"

// Hanya fitur yang benar-benar ada di situs ini.
const items = [
    {
        title: "Harga ada sumbernya",
        text: "Setiap biaya masuk mencantumkan sumber dan tanggal pengecekan, dan ditandai kalau bukan situs resmi.",
    },
    {
        title: "Peta interaktif",
        text: "Lihat lokasi destinasi di peta, lengkap dengan koordinatnya.",
    },
    {
        title: "Cari dan saring",
        text: "Cari lewat nama, kota, atau provinsi, lalu saring berdasarkan wilayah dan kategori.",
    },
    {
        title: "Rating tidak dicampur",
        text: "Rating dari sumber luar dan rating pengunjung ditampilkan terpisah, dengan label yang jelas.",
    },
    {
        title: "Mode terang dan gelap",
        text: "Mengikuti pengaturan perangkatmu, dan bisa diganti kapan saja dari menu atas.",
    },
    {
        title: "Bisa dipakai dengan keyboard",
        text: "Semua tombol dan kolom punya label serta penanda fokus yang terlihat.",
    },
]

function Principles() {
    return (
        <section className="px-6 py-16 md:py-24" aria-labelledby="principles-heading">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    id="principles-heading"
                    number="03"
                    title="Kenapa Explore Indonesia"
                    description="Situs ini dibuat supaya informasinya bisa dicek, bukan sekadar terlihat bagus."
                />

                <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                        <li key={item.title} className="border-t border-line pt-5">
                            <h3 className="text-lg font-bold">{item.title}</h3>
                            <p className="mt-2 text-sm leading-6 text-muted">
                                {item.text}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Principles
