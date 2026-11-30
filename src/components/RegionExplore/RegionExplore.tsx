import { region } from "../../data/region"
import { destinations } from "../../data/destination"
import RegionCard from "../RegionCard/RegionCard"
import SectionHeading from "../SectionHeading/SectionHeading"

function RegionExplore() {
    return (
        <section className="px-6 py-16 md:py-24" aria-labelledby="region-heading">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    id="region-heading"
                    number="01"
                    title="Pilih wilayah"
                    description="Mulai dari wilayah yang ingin kamu kunjungi. Daftar destinasi dan peta langsung menyesuaikan."
                />

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {region.map((item) => (
                        <RegionCard
                            key={item.id}
                            region={item}
                            destinationCount={
                                destinations.filter(
                                    (destination) => destination.region === item.name
                                ).length
                            }
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default RegionExplore
