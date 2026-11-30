type SectionHeadingProps = {
    id: string
    number: string
    title: string
    description?: string
}

// Judul section yang dipakai di Home. Nomor menunjukkan urutan section di halaman.
function SectionHeading({ id, number, title, description }: SectionHeadingProps) {
    return (
        <div className="mb-10 max-w-2xl">
            <p className="text-sm font-medium text-brand">
                <span className="tabular-nums">{number}</span>
            </p>

            <h2
                id={id}
                className="mt-2 text-3xl font-bold tracking-tight md:text-4xl"
            >
                {title}
            </h2>

            {description && (
                <p className="mt-4 leading-7 text-muted">{description}</p>
            )}
        </div>
    )
}

export default SectionHeading
