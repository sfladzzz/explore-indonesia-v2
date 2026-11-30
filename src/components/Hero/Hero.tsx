import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { destinations } from "../../data/destination"
import { region } from "../../data/region"
import { commonsFileUrl } from "../../utils/format"

// Destinasi yang fotonya dipajang di Hero. Ganti slug-nya untuk mengganti foto.
const HERO_SLUG = "raja-ampat"

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"

function Hero() {
    const featured = destinations.find((item) => item.slug === HERO_SLUG)

    const [query, setQuery] = useState("")
    const navigate = useNavigate()

    // Kirim kata pencarian ke halaman Jelajahi lewat URL: /explore?q=bromo
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const trimmed = query.trim()
        navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : "/explore")
    }

    return (
        <section className="px-6 pb-16 pt-16 md:pb-24 md:pt-28">
            <div className="animate-rise mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
                    Temukan tempat wisata di seluruh Indonesia.
                </h1>

                <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                    Lihat lokasinya di peta, cek biaya masuknya, dan baca
                    ratingnya sebelum berangkat.
                </p>

                <form
                    onSubmit={handleSubmit}
                    role="search"
                    className="mt-10 flex max-w-xl flex-col gap-3 sm:flex-row"
                >
                    <label htmlFor="hero-search" className="sr-only">
                        Cari destinasi
                    </label>

                    <input
                        id="hero-search"
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Cari nama, kota, atau provinsi"
                        className="w-full rounded-full border border-line bg-surface px-6 py-3.5 outline-none placeholder:text-muted focus:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    />

                    <button
                        type="submit"
                        className="rounded-full bg-brand px-7 py-3.5 font-medium text-on-brand transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                        Cari
                    </button>
                </form>

                <p className="mt-4 text-sm text-muted">
                    atau{" "}
                    <Link
                        to="/explore"
                        className="rounded-sm text-ink underline underline-offset-4 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                        lihat semua destinasi
                    </Link>
                </p>

                <dl className="mt-16 grid max-w-2xl grid-cols-2 gap-8 border-t border-line pt-8">
                    <div>
                        <dt className="text-sm text-muted">Destinasi</dt>
                        <dd className="mt-1 text-3xl font-bold tabular-nums">
                            {destinations.length}
                        </dd>
                    </div>

                    <div>
                        <dt className="text-sm text-muted">Wilayah</dt>
                        <dd className="mt-1 text-3xl font-bold tabular-nums">
                            {region.length}
                        </dd>
                    </div>
                </dl>
                </div>

                {featured && (
                    <figure>
                        <Link
                            to={`/destination/${featured.slug}`}
                            aria-label={`Lihat ${featured.name}`}
                            className={`block overflow-hidden rounded-xl bg-line ${focusRing}`}
                        >
                            <img
                                src={featured.image}
                                alt={`${featured.name}, ${featured.province}`}
                                fetchPriority="high"
                                decoding="async"
                                className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
                            />
                        </Link>

                        <figcaption className="mt-3 text-xs leading-5 text-muted">
                            <span className="font-medium text-ink">
                                {featured.name}, {featured.province}
                            </span>
                            {featured.photo && (
                                <>
                                    {" "}
                                    · Foto: {featured.photo.author},{" "}
                                    {featured.photo.licenseUrl ? (
                                        <a
                                            href={featured.photo.licenseUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`rounded-sm underline underline-offset-2 hover:text-brand ${focusRing}`}
                                        >
                                            {featured.photo.license}
                                        </a>
                                    ) : (
                                        featured.photo.license
                                    )}
                                    , melalui{" "}
                                    <a
                                        href={commonsFileUrl(featured.photo.file)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`rounded-sm underline underline-offset-2 hover:text-brand ${focusRing}`}
                                    >
                                        Wikimedia Commons
                                    </a>
                                </>
                            )}
                        </figcaption>
                    </figure>
                )}
            </div>
        </section>
    )
}

export default Hero
