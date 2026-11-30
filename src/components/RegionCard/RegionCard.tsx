import { Link } from "react-router-dom"
import type { Region } from "../../data/region"

type RegionCardProps = {
    region: Region
    destinationCount: number
}

function RegionCard({ region, destinationCount }: RegionCardProps) {
    return (
        <Link
            to={`/explore?region=${encodeURIComponent(region.name)}`}
            className="group flex h-full min-h-48 flex-col justify-between rounded-xl border border-line bg-surface p-6 transition duration-200 hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
            <div>
                <h3 className="text-2xl font-bold tracking-tight">
                    {region.name}
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
                    {region.description}
                </p>
            </div>

            <div className="mt-6 flex items-center justify-between text-sm">
                <span className={destinationCount > 0 ? "text-ink" : "text-muted"}>
                    {destinationCount > 0
                        ? `${destinationCount} destinasi`
                        : "Segera hadir"}
                </span>

                <span
                    aria-hidden="true"
                    className="text-brand transition group-hover:translate-x-1"
                >
                    →
                </span>
            </div>
        </Link>
    )
}

export default RegionCard
