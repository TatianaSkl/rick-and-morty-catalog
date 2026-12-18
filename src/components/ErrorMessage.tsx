interface ErrorMessageProps {
  details: string
  onRetry: () => void
}

export function ErrorMessage({ details, onRetry }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border border-red-200 bg-white px-6 py-10 text-center shadow-sm dark:border-red-900 dark:bg-slate-900 dark:shadow-none"
    >
      <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
        Could not load characters. Check your connection and try again.
      </p>
      <p className="text-xs text-slate-500 dark:text-slate-400">Details: {details}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 dark:focus-visible:outline-emerald-400"
      >
        Try again
      </button>
    </div>
  )
}
