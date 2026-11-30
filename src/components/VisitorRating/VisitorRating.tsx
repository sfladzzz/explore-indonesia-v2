import { useState } from "react"
import { Star } from "lucide-react"

type VisitorRatingProps = {
    slug: string
    name: string
}

const STORAGE_KEY = "explore-indonesia:visitor-ratings"

// localStorage bisa gagal (mode privat, diblokir), jadi selalu dibungkus try/catch.
function readRatings(): Record<string, number> {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        return raw ? JSON.parse(raw) : {}
    } catch {
        return {}
    }
}

function saveRating(slug: string, value: number) {
    try {
        const all = readRatings()
        all[slug] = value
        localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
    } catch {
        // abaikan: rating tetap tampil di layar, hanya tidak tersimpan
    }
}

function VisitorRating({ slug, name }: VisitorRatingProps) {
    const [value, setValue] = useState<number>(() => readRatings()[slug] ?? 0)

    const handleChange = (newValue: number) => {
        setValue(newValue)
        saveRating(slug, newValue)
    }

    return (
        <fieldset>
            <legend className="text-sm font-medium">
                Beri rating untuk {name}
            </legend>

            <div className="mt-3 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <label
                        key={star}
                        className="cursor-pointer rounded-md p-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand"
                    >
                        <input
                            type="radio"
                            name={`rating-${slug}`}
                            value={star}
                            checked={value === star}
                            onChange={() => handleChange(star)}
                            className="sr-only"
                        />
                        <span className="sr-only">{star} dari 5 bintang</span>
                        <Star
                            size={28}
                            aria-hidden="true"
                            className={
                                star <= value
                                    ? "fill-star text-star"
                                    : "text-line hover:text-star/60"
                            }
                        />
                    </label>
                ))}
            </div>

            <p className="mt-3 text-xs leading-5 text-muted" aria-live="polite">
                {value > 0
                    ? `Rating kamu: ${value} dari 5. `
                    : "Kamu belum memberi rating. "}
                Rating ini hanya tersimpan di browser kamu dan tidak dihitung
                sebagai rating umum.
            </p>
        </fieldset>
    )
}

export default VisitorRating
