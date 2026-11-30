import type { Ticket } from "../../types/destination"
import { formatDate, formatRupiah } from "../../utils/format"

type TicketInfoProps = {
    ticket?: Ticket
}

function TicketInfo({ ticket }: TicketInfoProps) {
    if (!ticket) {
        return (
            <p className="text-muted">
                Informasi biaya masuk belum tersedia.
            </p>
        )
    }

    return (
        <div>
            {ticket.prices.every((price) => price.amount === 0) ? (
                <p className="rounded-2xl border border-line px-5 py-4 font-semibold">
                    Tanpa tiket masuk
                </p>
            ) : (
            <dl className="divide-y divide-line rounded-2xl border border-line">
                {ticket.prices.map((price) => (
                    <div
                        key={price.label}
                        className="flex items-center justify-between gap-4 px-5 py-4"
                    >
                        <dt className="text-muted">{price.label}</dt>
                        <dd className="font-semibold">
                            {price.amount === 0 ? "Gratis" : formatRupiah(price.amount)}
                        </dd>
                    </div>
                ))}
            </dl>
            )}

            {ticket.notes && (
                <p className="mt-3 text-sm leading-6 text-muted">
                    {ticket.notes}
                </p>
            )}

            <p className="mt-3 text-xs leading-5 text-muted">
                Harga dapat berubah sewaktu-waktu. Sumber:{" "}
                <a
                    href={ticket.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-brand"
                >
                    {ticket.source.name}
                </a>
                {ticket.source.isOfficial ? "" : " (bukan situs resmi)"}, dicek{" "}
                {formatDate(ticket.checkedAt)}.
            </p>
        </div>
    )
}

export default TicketInfo
