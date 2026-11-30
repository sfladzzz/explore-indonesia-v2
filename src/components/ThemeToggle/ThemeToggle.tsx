import { useState } from "react"
import { Moon, Sun } from "lucide-react"

type Theme = "light" | "dark"

const STORAGE_KEY = "explore-indonesia:theme"

// Tema awal sudah dipasang oleh skrip di index.html, jadi di sini tinggal dibaca.
function getCurrentTheme(): Theme {
    return document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light"
}

function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>(getCurrentTheme)

    const handleToggle = () => {
        const next: Theme = theme === "dark" ? "light" : "dark"
        document.documentElement.setAttribute("data-theme", next)
        setTheme(next)

        try {
            localStorage.setItem(STORAGE_KEY, next)
        } catch {
            // abaikan: tema tetap berganti, hanya tidak diingat
        }
    }

    return (
        <button
            type="button"
            onClick={handleToggle}
            aria-label={
                theme === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap"
            }
            className="rounded-full p-2 text-muted transition hover:bg-line/60 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
            {theme === "dark" ? (
                <Sun size={20} aria-hidden="true" />
            ) : (
                <Moon size={20} aria-hidden="true" />
            )}
        </button>
    )
}

export default ThemeToggle
