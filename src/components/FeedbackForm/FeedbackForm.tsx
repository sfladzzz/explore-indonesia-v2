
import { useState, type FormEvent } from "react"

function FeedbackForm() {
    const [name, setName] = useState("")
    const [message, setMessage] = useState("")

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (!name.trim() || !message.trim()) {
            alert("Nama dan saran harus diisi!")
            return
        }

        const destinationIdea = prompt(
            "Destinasi wisata apa yang ingin kamu tambahkan?"
        )

        if (destinationIdea === null) {
            alert("Pengiriman saran dibatalkan.")
            return
        }

        const confirmation = confirm(
            `Apakah kamu yakin ingin mengirim saran?\n\nNama: ${name}\nSaran: ${message}\nDestinasi: ${destinationIdea || "Tidak ada"}`
        )

        if (!confirmation) {
            alert("Pengiriman saran dibatalkan.")
            return
        }

        alert(`Terima kasih, ${name}! Saran kamu berhasil dikirim.`)

        setName("")
        setMessage("")
    }

    return (
        <section className="mt-20 border-t border-line pt-12">
            <div className="mx-auto max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight">
                    Bagikan Saran Kamu
                </h2>

                <p className="mt-3 text-muted">
                    Bantu kami mengembangkan Explore Indonesia
                    dengan memberikan saran.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div>
                        <label
                            htmlFor="feedback-name"
                            className="mb-2 block text-sm font-medium"
                        >
                            Nama
                        </label>

                        <input
                            id="feedback-name"
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="Masukkan nama kamu"
                            className="w-full rounded-xl border border-line bg-surface px-4 py-3 outline-none focus:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                            required
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="feedback-message"
                            className="mb-2 block text-sm font-medium"
                        >
                            Saran
                        </label>

                        <textarea
                            id="feedback-message"
                            value={message}
                            onChange={(event) => setMessage(event.target.value)}
                            placeholder="Tuliskan saran kamu..."
                            rows={5}
                            className="w-full resize-y rounded-xl border border-line bg-surface px-4 py-3 outline-none focus:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="rounded-full bg-brand px-6 py-3 text-sm font-medium text-on-brand transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                        Kirim Saran
                    </button>
                </form>
            </div>
        </section>
    )
}

export default FeedbackForm
