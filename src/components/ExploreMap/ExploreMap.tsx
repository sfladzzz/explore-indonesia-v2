import { useEffect } from "react"
import {
    MapContainer,
    Marker,
    Popup,
    TileLayer,
    useMap,
} from "react-leaflet"
import { Link } from "react-router-dom"
import type { Destination } from "../../types/destination"
import { defaultLeafletIcon } from "../../utils/leafletIcon"

type ExploreMapProps = {
    destinations: Destination[]
}

// Mengatur zoom dan posisi peta supaya semua marker terlihat.
// Dijalankan lagi saat ukuran peta berubah (misalnya peta yang tadinya
// tersembunyi di layar kecil lalu ditampilkan), karena Leaflet tidak
// otomatis tahu ukuran barunya.
function MapAutoFit({ destinations }: ExploreMapProps) {
    const map = useMap()

    useEffect(() => {
        const fit = () => {
            map.invalidateSize()

            if (destinations.length === 0) return

            if (destinations.length === 1) {
                const destination = destinations[0]
                map.setView(
                    [destination.latitude, destination.longitude],
                    8,
                    { animate: true }
                )
                return
            }

            const bounds = destinations.map((destination) => [
                destination.latitude,
                destination.longitude,
            ] as [number, number])

            map.fitBounds(bounds, {
                padding: [40, 40],
                maxZoom: 8,
                animate: true,
            })
        }

        fit()

        const observer = new ResizeObserver(fit)
        observer.observe(map.getContainer())

        return () => observer.disconnect()
    }, [destinations, map])

    return null
}

function ExploreMap({ destinations }: ExploreMapProps) {
    return (
        <MapContainer
            center={[-2.5, 118]}
            zoom={5}
            scrollWheelZoom={false}
            className="h-[70vh] min-h-[360px] w-full rounded-xl border border-line lg:h-[calc(100vh-8rem)]"
        >
            <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapAutoFit destinations={destinations} />

            {destinations.map((destination) => (
                <Marker
                    key={destination.id}
                    icon={defaultLeafletIcon}
                    position={[
                        destination.latitude,
                        destination.longitude,
                    ]}
                >
                    <Popup>
                        <div className="w-48">
                            <img
                                src={destination.image}
                                alt={destination.name}
                                loading="lazy"
                                decoding="async"
                                className="h-24 w-full rounded-lg object-cover"
                            />

                            <h3 className="mt-2 font-bold">
                                {destination.name}
                            </h3>

                            <p className="text-sm">
                                {destination.city}, {destination.province}
                            </p>

                            <Link
                                to={`/destination/${destination.slug}`}
                                className="mt-2 inline-block text-sm font-medium text-brand! underline underline-offset-4"
                            >
                                Lihat destinasi
                            </Link>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    )
}

export default ExploreMap
