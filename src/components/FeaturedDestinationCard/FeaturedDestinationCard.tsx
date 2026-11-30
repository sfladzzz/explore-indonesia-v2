import { Link } from "react-router-dom"
import { destinations } from "../../data/destination"
import DestinationCard from "../DestinationCard/DestinationCard"
import SectionHeading from "../SectionHeading/SectionHeading"

// Jumlah kartu yang tampil di Home. Sisanya ada di halaman Jelajahi.
const FEATURED_LIMIT = 6

function FeaturedDestinationCard() {
    const featured = destinations.slice(0, FEATURED_LIMIT)

    return (
        <section
            className="border-y border-line bg-surface px-6 py-16 md:py-24"
            aria-labelledby="featured-heading"
        >
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    id="featured-heading"
                    number="02"
                    title="Destinasi pilihan"
                    description="Setiap kartu menampilkan harga masuk dan rating. Buka kartunya untuk melihat sumber datanya."
                />

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {featured.map((destination, position) => (
                        <DestinationCard
                            key={destination.id}
                            destination={destination}
                            index={position + 1}
                        />
                    ))}
                </div>

                {destinations.length > FEATURED_LIMIT && (
                    <div className="mt-10">
                        <Link
                            to="/explore"
                            className="inline-block rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                            Lihat semua {destinations.length} destinasi
                        </Link>
                    </div>
                )}
            </div>
        </section>
    )
}

export default FeaturedDestinationCard
