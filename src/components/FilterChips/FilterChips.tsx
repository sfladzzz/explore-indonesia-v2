type FilterChipsProps = {
    id: string
    label: string
    options: string[]
    selected: string
    onSelect: (value: string) => void
}

// Satu baris tombol filter. Dipakai dua kali di Explore (wilayah dan kategori),
// jadi kodenya cukup ditulis satu kali di sini.
function FilterChips({ id, label, options, selected, onSelect }: FilterChipsProps) {
    return (
        <div>
            <p id={id} className="mb-3 text-sm font-medium">
                {label}
            </p>

            <div role="group" aria-labelledby={id} className="flex flex-wrap gap-2">
                {options.map((option) => {
                    const isSelected = selected === option

                    return (
                        <button
                            key={option}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => onSelect(option)}
                            className={`rounded-full border px-4 py-2 text-sm transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                                isSelected
                                    ? "border-brand bg-brand text-on-brand"
                                    : "border-line text-muted hover:border-brand hover:text-ink"
                            }`}
                        >
                            {/* Nilai "All" dipakai di logika filter, tapi pengguna melihat "Semua". */}
                            {option === "All" ? "Semua" : option}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default FilterChips
