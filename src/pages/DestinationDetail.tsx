import { Link, useParams } from "react-router-dom"
import { destinations } from "../data/destination"
import DestinationMap from "../components/DestinationMap/DestinationMap"
import PageTransition from "../components/PageTransition/PageTransition"
import TicketInfo from "../components/TicketInfo/TicketInfo"
import RatingSummary from "../components/RatingSummary/RatingSummary"
import StarRating from "../components/StarRating/StarRating"
import VisitorRating from "../components/VisitorRating/VisitorRating"
import { commonsFileUrl, formatRupiah, startingPrice as getStartingPrice } from "../utils/format"

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"

function DestinationDetail() {
    const { slug } = useParams()

    const destination = destinations.find(
        (item) => item.slug === slug
    )

    if (!destination) {
        return (
            <PageTransition>
                <main className="flex min-h-[calc(100vh-160px)] items-center justify-center px-6 py-20">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight">
                            Destinasi tidak ditemukan
                        </h1>

                        <p className="mx-auto mt-4 max-w-md text-muted">
                            Alamat yang kamu buka tidak cocok dengan destinasi
                            mana pun. Pilih destinasi dari daftar Jelajahi.
                        </p>

                        <Link
                            to="/explore"
                            className={`mt-6 inline-block rounded-full bg-brand px-6 py-3 text-sm font-medium text-on-brand transition hover:opacity-90 ${focusRing}`}
                        >
                            Lihat semua destinasi
                        </Link>
                    </div>
                </main>
            </PageTransition>
        )
    }

    // Harga termurah untuk ringkasan di bagian atas.
    const startingPrice = getStartingPrice(destination.ticket)

    const mapLink = `https://www.openstreetmap.org/?mlat=${destination.latitude}&mlon=${destination.longitude}#map=13/${destination.latitude}/${destination.longitude}`

    return (
        <PageTransition>
            <main className="min-h-screen px-6 pb-20 pt-10">
                <div className="mx-auto max-w-7xl">
                    <Link
                        to="/explore"
                        className={`rounded-sm text-sm text-muted hover:text-brand ${focusRing}`}
                    >
                        ← Kembali ke Jelajahi
                    </Link>

                    <div className="mt-4 overflow-hidden rounded-xl bg-line">
                        <img
                            src={destination.image}
                            alt={destination.name}
                            className="h-[300px] w-full object-cover md:h-[500px]"
                        />
                    </div>

                    {destination.photo && (
                        <p className="mt-2 text-xs text-muted">
                            Foto: {destination.photo.author},{" "}
                            {destination.photo.licenseUrl ? (
                                <a
                                    href={destination.photo.licenseUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`rounded-sm underline underline-offset-2 hover:text-brand ${focusRing}`}
                                >
                                    {destination.photo.license}
                                </a>
                            ) : (
                                destination.photo.license
                            )}
                            , melalui{" "}
                            <a
                                href={commonsFileUrl(destination.photo.file)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`rounded-sm underline underline-offset-2 hover:text-brand ${focusRing}`}
                            >
                                Wikimedia Commons
                            </a>
                            .
                        </p>
                    )}

                    <div className="mt-8">
                        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                            {destination.name}
                        </h1>

                        <p className="mt-3 text-lg text-muted">
                            {destination.city}, {destination.province}
                        </p>

                        {/* Ringkasan: hal yang paling sering dicari pengunjung */}
                        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-6 md:grid-cols-4">
                            <div>
                                <dt className="text-sm text-muted">Kategori</dt>
                                <dd className="mt-1 font-medium">{destination.category}</dd>
                            </div>

                            <div>
                                <dt className="text-sm text-muted">Wilayah</dt>
                                <dd className="mt-1 font-medium">{destination.region}</dd>
                            </div>

                            <div>
                                <dt className="text-sm text-muted">Biaya masuk mulai</dt>
                                <dd className="mt-1 font-medium tabular-nums">
                                    {startingPrice === null
                                        ? "Belum tersedia"
                                        : startingPrice === 0
                                          ? "Gratis"
                                          : formatRupiah(startingPrice)}
                                </dd>
                            </div>

                            <div>
                                <dt className="text-sm text-muted">Rating</dt>
                                <dd className="mt-1 font-medium">
                                    {destination.rating ? (
                                        <span className="inline-flex items-center gap-2">
                                            <StarRating value={destination.rating.value} size={16} />
                                            <span className="tabular-nums">
                                                {destination.rating.value.toFixed(1).replace(".", ",")}
                                            </span>
                                        </span>
                                    ) : (
                                        "Belum ada"
                                    )}
                                </dd>
                            </div>
                        </dl>

                        <p className="mt-8 max-w-prose text-base leading-7">
                            {destination.description}
                        </p>

                        {destination.descriptionSource && (
                            <p className="mt-2 text-xs text-muted">
                                Sumber deskripsi:{" "}
                                <a
                                    href={destination.descriptionSource.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`rounded-sm underline underline-offset-2 hover:text-brand ${focusRing}`}
                                >
                                    {destination.descriptionSource.name}
                                </a>
                                .
                            </p>
                        )}
                    </div>

                    <section
                        className="mt-16 grid gap-10 md:grid-cols-2"
                        aria-label="Biaya masuk dan rating"
                    >
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight">
                                Estimasi biaya masuk
                            </h2>

                            <div className="mt-6">
                                <TicketInfo ticket={destination.ticket} />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold tracking-tight">
                                Rating
                            </h2>

                            <div className="mt-6">
                                <RatingSummary rating={destination.rating} />
                            </div>

                            <div className="mt-8 border-t border-line pt-6">
                                <VisitorRating
                                    slug={destination.slug}
                                    name={destination.name}
                                />
                            </div>
                        </div>
                    </section>

                    {destination.gallery && destination.gallery.length > 0 && (
                        <section className="mt-16">
                            <h2 className="text-2xl font-bold tracking-tight">
                                Galeri {destination.name}
                            </h2>

                            <div className="mt-6 grid gap-4 md:grid-cols-3">
                                {destination.gallery.map((image, index) => (
                                    <img
                                        key={index}
                                        src={image}
                                        alt={`${destination.name}, foto ${index + 1}`}
                                        loading="lazy"
                                        decoding="async"
                                        className="h-72 w-full rounded-xl bg-line object-cover"
                                    />
                                ))}
                            </div>
                        </section>
                    )}

                    <section className="mt-16">
                        <h2 className="text-2xl font-bold tracking-tight">
                            Lokasi
                        </h2>

                        <div className="mt-6">
                            <DestinationMap destination={destination} />
                        </div>

                        <p className="mt-4 text-sm text-muted">
                            Koordinat:{" "}
                            <span className="tabular-nums text-ink">
                                {destination.latitude}, {destination.longitude}
                            </span>
                            {" "}·{" "}
                            <a
                                href={mapLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`rounded-sm underline underline-offset-4 hover:text-brand ${focusRing}`}
                            >
                                Buka di OpenStreetMap
                            </a>
                        </p>
                    </section>
                </div>
            </main>
        </PageTransition>
    )
}

export default DestinationDetail
