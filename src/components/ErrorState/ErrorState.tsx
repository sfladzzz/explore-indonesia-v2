type ErrorStateProps = {
    message?: string
}

function ErrorState({
    message = "Data tidak bisa dimuat. Periksa koneksi internetmu, lalu coba lagi.",
}: ErrorStateProps) {
    return (
        <div
            role="alert"
            className="flex min-h-[300px] items-center justify-center rounded-xl border border-line bg-surface px-6"
        >
            <div className="text-center">
                <h2 className="text-2xl font-bold">Gagal memuat data</h2>

                <p className="mx-auto mt-2 max-w-sm text-muted">{message}</p>

                <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="mt-5 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-on-brand transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                    Muat ulang
                </button>
            </div>
        </div>
    )
}

export default ErrorState
