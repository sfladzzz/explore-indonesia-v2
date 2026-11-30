import { useState } from "react"
import { NavLink } from "react-router-dom"
import ThemeToggle from "../ThemeToggle/ThemeToggle"

const links = [
    { to: "/", label: "Beranda" },
    { to: "/explore", label: "Jelajahi" },
]

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    // Dipakai oleh menu desktop dan mobile supaya gayanya tidak ditulis dua kali.
    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `rounded-md transition ${focusRing} ${
            isActive ? "font-medium text-brand" : "text-muted hover:text-ink"
        }`

    return (
        <nav className="sticky top-0 z-[1100] border-b border-line bg-page/90 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <NavLink
                    to="/"
                    className={`rounded-md text-xl font-bold tracking-tight ${focusRing}`}
                >
                    Explore Indonesia
                </NavLink>

                <div className="hidden items-center gap-8 md:flex">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.to === "/"}
                            className={linkClass}
                        >
                            {link.label}
                        </NavLink>
                    ))}

                    <ThemeToggle />
                </div>

                <div className="flex items-center gap-1 md:hidden">
                    <ThemeToggle />

                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((previous) => !previous)}
                        className={`rounded-lg p-2 text-xl transition hover:bg-line/60 ${focusRing}`}
                        aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation"
                    >
                        {isMenuOpen ? "✕" : "☰"}
                    </button>
                </div>
            </div>

            {/* Menu mobile */}
            {isMenuOpen && (
                <div
                    id="mobile-navigation"
                    className="border-t border-line px-6 py-4 md:hidden"
                >
                    <div className="mx-auto flex max-w-7xl flex-col gap-4">
                        {links.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.to === "/"}
                                onClick={() => setIsMenuOpen(false)}
                                className={linkClass}
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar
