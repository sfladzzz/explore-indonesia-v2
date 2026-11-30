import type { ExternalRating } from "../../types/destination"
import { formatDate } from "../../utils/format"
import StarRating from "../StarRating/StarRating"

type RatingSummaryProps = {
    rating?: ExternalRating
}

function RatingSummary({ rating }: RatingSummaryProps) {
    if (!rating) {
        return (
            <p className="text-muted">
                Belum ada rating dari sumber eksternal.
            </p>
        )
    }

    return (
        <div>
            <div className="flex items-center gap-3">
                <span className="text-4xl font-semibold">
                    {rating.value.toFixed(1).replace(".", ",")}
                </span>

                <div>
                    <StarRating value={rating.value} size={20} />
                    <p className="mt-1 text-sm text-muted">
                        sekitar {new Intl.NumberFormat("id-ID").format(rating.count)} ulasan
                    </p>
                </div>
            </div>

            <p className="mt-3 text-xs leading-5 text-muted">
                Sumber:{" "}
                {rating.url ? (
                    <a
                        href={rating.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-brand"
                    >
                        {rating.source}
                    </a>
                ) : (
                    rating.source
                )}
                , per {formatDate(rating.checkedAt)}.
            </p>
        </div>
    )
}

export default RatingSummary
