import { Star } from "lucide-react"

type StarRatingProps = {
    value: number
    size?: number
}

// Menampilkan 5 bintang, termasuk bintang yang terisi sebagian (misalnya 4,5 = empat setengah).
// Hanya tampilan, tidak bisa diklik.
function StarRating({ value, size = 16 }: StarRatingProps) {
    return (
        <span
            className="inline-flex items-center gap-0.5"
            role="img"
            aria-label={`Rating ${value.toFixed(1).replace(".", ",")} dari 5`}
        >
            {[1, 2, 3, 4, 5].map((star) => {
                // Bagian bintang yang terisi: 0 sampai 1
                const fraction = Math.min(Math.max(value - (star - 1), 0), 1)

                return (
                    <span
                        key={star}
                        className="relative inline-block"
                        style={{ width: size, height: size }}
                        aria-hidden="true"
                    >
                        <Star size={size} className="text-line" />

                        <span
                            className="absolute inset-0 overflow-hidden"
                            style={{ width: `${fraction * 100}%` }}
                        >
                            <Star size={size} className="fill-star text-star" />
                        </span>
                    </span>
                )
            })}
        </span>
    )
}

export default StarRating
