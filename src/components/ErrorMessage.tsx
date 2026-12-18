interface ErrorMessageProps {
  details: string
  onRetry: () => void
}

export function ErrorMessage({ details, onRetry }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border border-red-200 bg-white px-6 py-10 text-center shadow-sm"
    >
      <p className="text-base font-semibold text-slate-900">
        Could not load characters. Check your connection and try again.
      </p>
      <p className="text-xs text-slate-500">Details: {details}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        Try again
      </button>
    </div>
  )
}
