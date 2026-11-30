import { Link } from "react-router-dom"
import PageTransition from "../components/PageTransition/PageTransition"

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"

function NotFound() {
    return (
        <PageTransition>
            <main className="flex min-h-[calc(100vh-160px)] items-center justify-center px-6 py-20">
                <div className="text-center">
                    <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                        Halaman tidak ditemukan
                    </h1>

                    <p className="mx-auto mt-4 max-w-md text-muted">
                        Alamat yang kamu buka tidak ada atau sudah dipindahkan.
                    </p>

                    <div className="mt-6 flex flex-wrap justify-center gap-4">
                        <Link
                            to="/"
                            className={`rounded-full bg-brand px-6 py-3 text-sm font-medium text-on-brand transition hover:opacity-90 ${focusRing}`}
                        >
                            Ke beranda
                        </Link>

                        <Link
                            to="/explore"
                            className={`rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-brand ${focusRing}`}
                        >
                            Jelajahi destinasi
                        </Link>
                    </div>
                </div>
            </main>
        </PageTransition>
    )
}

export default NotFound
