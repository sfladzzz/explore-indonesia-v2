import { Link } from "react-router-dom";
import type { Destination } from "../../types/destination";
import { formatRupiah, startingPrice as getStartingPrice } from "../../utils/format";
import StarRating from "../StarRating/StarRating";

type DestinationCardProps = {
    destination: Destination
    // Nomor urut kartu di daftar (opsional). Contoh: 1 tampil sebagai "01".
    index?: number
}

function DestinationCard({ destination, index }: DestinationCardProps) {
    // Harga termurah dari daftar harga, atau null kalau datanya belum ada.
    const startingPrice = getStartingPrice(destination.ticket)

    return (
        <Link
            to={`/destination/${destination.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition duration-200 hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
            <div className="relative aspect-[4/3] overflow-hidden bg-line">
                <img
                    src={destination.image}
                    alt={destination.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {index !== undefined && (
                    <span className="absolute left-3 top-3 rounded-full bg-page/90 px-2.5 py-1 text-xs font-medium tabular-nums text-ink backdrop-blur">
                        {String(index).padStart(2, "0")}
                    </span>
                )}

                <span className="absolute right-3 top-3 rounded-full bg-page/90 px-2.5 py-1 text-xs font-medium text-ink backdrop-blur">
                    {destination.category}
                </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-bold tracking-tight">
                    {destination.name}
                </h3>

                <p className="mt-1 text-sm text-muted">
                    {destination.city}, {destination.province}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-sm">
                    <span className="font-medium tabular-nums">
                        {startingPrice === null
                            ? "Harga belum tersedia"
                            : startingPrice === 0
                              ? "Tanpa tiket masuk"
                              : `Mulai ${formatRupiah(startingPrice)}`}
                    </span>

                    {destination.rating ? (
                        <span className="inline-flex items-center gap-1.5">
                            <StarRating value={destination.rating.value} size={14} />
                            <span className="text-muted tabular-nums">
                                {destination.rating.value.toFixed(1).replace(".", ",")}
                            </span>
                        </span>
                    ) : (
                        <span className="text-muted">Belum ada rating</span>
                    )}
                </div>
            </div>
        </Link>
    )
}

export default DestinationCard
