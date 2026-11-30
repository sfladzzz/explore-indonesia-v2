import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import { destinations } from "../data/destination"
import { region } from "../data/region"
import DestinationCard from "../components/DestinationCard/DestinationCard"
import ExploreMap from "../components/ExploreMap/ExploreMap"
import FilterChips from "../components/FilterChips/FilterChips"
import PageTransition from "../components/PageTransition/PageTransition"
import FeedbackForm from "../components/FeedbackForm/FeedbackForm"

// Daftar wilayah diambil dari data wilayah, jadi Home dan Explore selalu sama.
const regions = ["All", ...region.map((item) => item.name)]

const categories = [
    "All",
    "Alam",
    "Adventure",
    "Budaya",
    "Kuliner",
    "Belanja",
    "Sejarah",
]

type View = "daftar" | "peta"

function Explore() {
    const [searchParams] = useSearchParams()

    // Nilai awal filter dibaca dari URL: /explore?q=bromo atau /explore?region=Jawa
    const [search, setSearch] = useState(() => searchParams.get("q") ?? "")

    const regionFromUrl = searchParams.get("region") ?? ""
    const [selectedRegion, setSelectedRegion] = useState(() =>
        regions.includes(regionFromUrl) ? regionFromUrl : "All"
    )

    const [selectedCategory, setSelectedCategory] = useState("All")

    // Hanya dipakai di layar kecil. Di layar lebar, daftar dan peta tampil berdampingan.
    const [view, setView] = useState<View>("daftar")

    const filteredDestinations = destinations.filter((destination) => {
        const searchTerm = search.toLowerCase().trim()

        const matchesSearch = [
            destination.name,
            destination.city,
            destination.province,
        ].some((value) => value.toLowerCase().includes(searchTerm))

        const matchesRegion =
            selectedRegion === "All" || destination.region === selectedRegion

        const matchesCategory =
            selectedCategory === "All" || destination.category === selectedCategory

        return matchesSearch && matchesRegion && matchesCategory
    })

    const hasActiveFilter =
        search !== "" || selectedRegion !== "All" || selectedCategory !== "All"

    const resetFilters = () => {
        setSearch("")
        setSelectedRegion("All")
        setSelectedCategory("All")
    }

    return (
        <PageTransition>
            <main className="min-h-screen px-6 py-12 md:py-16">
                <div className="mx-auto max-w-7xl">
                    <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                        Jelajahi destinasi
                    </h1>

                    <p className="mt-4 max-w-xl leading-7 text-muted">
                        Cari tempat wisata, saring berdasarkan wilayah dan
                        kategori, lalu lihat lokasinya di peta.
                    </p>

                    <div className="mt-8 space-y-6 rounded-xl border border-line bg-surface p-5 md:p-6">
                        <div>
                            <label htmlFor="destination-search" className="sr-only">
                                Cari destinasi
                            </label>

                            <input
                                id="destination-search"
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Cari nama, kota, atau provinsi"
                                className="w-full max-w-xl rounded-full border border-line bg-page px-5 py-3 outline-none placeholder:text-muted focus:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                            />
                        </div>

                        <div className="grid gap-6 xl:grid-cols-2">
                        <FilterChips
                            id="region-label"
                            label="Wilayah"
                            options={regions}
                            selected={selectedRegion}
                            onSelect={setSelectedRegion}
                        />

                        <FilterChips
                            id="category-label"
                            label="Kategori"
                            options={categories}
                            selected={selectedCategory}
                            onSelect={setSelectedCategory}
                        />
                        </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm text-muted" aria-live="polite">
                            Menampilkan{" "}
                            <span className="font-bold text-ink">
                                {filteredDestinations.length}
                            </span>{" "}
                            dari {destinations.length} destinasi
                        </p>

                        <div className="flex items-center gap-2">
                            {/* Pilihan tampilan: hanya muncul di layar kecil */}
                            <div
                                role="group"
                                aria-label="Pilih tampilan"
                                className="flex gap-1 lg:hidden"
                            >
                                {(["daftar", "peta"] as View[]).map((option) => (
                                    <button
                                        key={option}
                                        type="button"
                                        aria-pressed={view === option}
                                        onClick={() => setView(option)}
                                        className={`rounded-full border px-4 py-2 text-sm capitalize transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                                            view === option
                                                ? "border-brand bg-brand text-on-brand"
                                                : "border-line text-muted"
                                        }`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={resetFilters}
                                disabled={!hasActiveFilter}
                                className="rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Reset filter
                            </button>
                        </div>
                    </div>

                    <div className="mt-6 grid gap-6 lg:grid-cols-[3fr_2fr]">
                        {/* Daftar. Di layar kecil disembunyikan saat tampilan "peta" aktif. */}
                        <div className={view === "peta" ? "hidden lg:block" : ""}>
                            <h2 className="sr-only">Daftar destinasi</h2>

                            {filteredDestinations.length > 0 ? (
                                <div className="grid gap-6 sm:grid-cols-2">
                                    {filteredDestinations.map((destination) => (
                                        <DestinationCard
                                            key={destination.id}
                                            destination={destination}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-xl border border-dashed border-line px-6 py-14 text-center">
                                    <h2 className="text-xl font-bold">
                                        Tidak ada destinasi yang cocok
                                    </h2>

                                    <p className="mx-auto mt-2 max-w-sm text-muted">
                                        Coba kata pencarian lain, atau hapus
                                        filter yang sedang aktif.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                        className="mt-6 rounded-full bg-brand px-6 py-3 text-sm font-medium text-on-brand transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                                    >
                                        Reset filter
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Peta. Di layar lebar menempel di sisi kanan saat daftar di-scroll. */}
                        <div className={view === "daftar" ? "hidden lg:block" : ""}>
                            <div className="lg:sticky lg:top-24">
                                <ExploreMap destinations={filteredDestinations} />
                            </div>
                        </div>
                    </div>
                </div>

                <FeedbackForm />
            </main>
        </PageTransition>
    )
}

export default Explore
