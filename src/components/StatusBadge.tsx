import type { CharacterStatus } from '../types/character'

const STATUS_STYLES: Record<CharacterStatus, { label: string; dot: string; badge: string }> = {
  Alive: { label: 'Alive', dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  Dead: { label: 'Dead', dot: 'bg-red-500', badge: 'bg-red-50 text-red-700 ring-red-200' },
  unknown: { label: 'Unknown', dot: 'bg-slate-400', badge: 'bg-slate-100 text-slate-600 ring-slate-200' },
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
