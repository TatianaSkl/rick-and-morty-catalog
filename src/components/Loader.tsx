export function Loader() {
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-4 py-24 text-slate-600 dark:text-slate-400">
      <span
        className="size-10 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600 dark:border-emerald-900 dark:border-t-emerald-400"
        aria-hidden="true"
      />
      <p className="text-sm font-medium">Loading characters…</p>
    </div>
  )
}
