import type { CharacterStatus } from '../types/character'

const STATUS_STYLES: Record<CharacterStatus, { label: string; dot: string; badge: string }> = {
  Alive: { label: 'Alive', dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30' },
  Dead: { label: 'Dead', dot: 'bg-red-500', badge: 'bg-red-50 text-red-700 ring-red-200 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-500/30' },
  unknown: { label: 'Unknown', dot: 'bg-slate-400', badge: 'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-700/40 dark:text-slate-300 dark:ring-slate-600' },
}

export function StatusBadge({ status }: { status: CharacterStatus }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.unknown

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${style.badge}`}
    >
      <span className={`size-2 rounded-full ${style.dot}`} aria-hidden="true" />
      {style.label}
    </span>
  )
}
