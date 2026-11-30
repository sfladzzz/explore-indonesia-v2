import { Link } from "react-router-dom"
import { region } from "../../data/region"

const linkClass =
    "rounded-sm text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"

function Footer() {
    return (
        <footer className="border-t border-line bg-surface px-6 py-14">
            <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <p className="text-lg font-bold tracking-tight">
                        Explore Indonesia
                    </p>
                    <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
                        Temukan tempat wisata di seluruh Indonesia, lengkap
                        dengan peta, biaya masuk, dan rating.
                    </p>
                </div>

                <nav aria-label="Jelajahi">
                    <p className="text-sm font-medium">Jelajahi</p>
                    <ul className="mt-4 space-y-3 text-sm">
                        <li>
                            <Link to="/" className={linkClass}>
                                Beranda
                            </Link>
                        </li>
                        <li>
                            <Link to="/explore" className={linkClass}>
                                Semua destinasi
                            </Link>
                        </li>
                    </ul>
                </nav>

                <nav aria-label="Wilayah">
                    <p className="text-sm font-medium">Wilayah</p>
                    <ul className="mt-4 space-y-3 text-sm">
                        {region.map((item) => (
                            <li key={item.id}>
                                <Link
                                    to={`/explore?region=${encodeURIComponent(item.name)}`}
                                    className={linkClass}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <p className="text-sm font-medium">Sumber dan kredit</p>
                    <ul className="mt-4 space-y-3 text-sm">
                        <li>
                            <a
                                href="https://www.openstreetmap.org/copyright"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={linkClass}
                            >
                                Peta: kontributor OpenStreetMap
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://leafletjs.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={linkClass}
                            >
                                Pustaka peta: Leaflet
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <p className="mx-auto mt-12 max-w-7xl border-t border-line pt-6 text-sm text-muted">
                © 2026 Explore Indonesia. Proyek belajar frontend.
            </p>
        </footer>
    )
}

export default Footer
