import { useEffect, useId, useRef } from 'react'
import type { KeyboardEvent, PointerEvent, MouseEvent } from 'react'
import type { Character } from '../types/character'
import { StatusBadge } from './StatusBadge'

interface CharacterModalProps {
  character: Character
  // Called after the dialog has closed (close button, Escape or backdrop click).
  onClose: () => void
}

// Empty, whitespace-only, null or missing → null, so the row is hidden.
// The API value "unknown" is shown as "Unknown".
function formatValue(value: string | null | undefined): string | null {
  const text = typeof value === 'string' ? value.trim() : ''
  if (text === '') return null
  return text.toLowerCase() === 'unknown' ? 'Unknown' : text
}

function formatEpisodes(episode: string[] | null | undefined): string | null {
  return Array.isArray(episode) && episode.length > 0 ? String(episode.length) : null
}

// True when the pointer is outside the element's border box (on the dialog: the backdrop).
function isOutsideBox(event: { clientX: number; clientY: number; currentTarget: Element }): boolean {
  const box = event.currentTarget.getBoundingClientRect()
  return event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'

export function CharacterModal({ character, onClose }: CharacterModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  // Measured once, before showModal(), while the page still shows its own scrollbar.
  const hasScrollbarRef = useRef<boolean | null>(null)
  // True when the current pointer press started on the backdrop (the dialog element itself).
  const pressStartedOnBackdropRef = useRef(false)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const root = document.documentElement

    // StrictMode runs this effect twice on the same element. The second run finds the
    // dialog already open: it must not call showModal() again or measure the scrollbar
    // (the CSS lock has already hidden it), and the cleanup must not call close(),
    // which would fire `close` and clear the selection.
    if (!dialog.open) {
      hasScrollbarRef.current = window.innerWidth - root.clientWidth > 0
    }

    // The CSS rule in index.css hides the page scrollbar while a dialog is open.
    // Reserve its space only if the page had one, so content does not shift sideways.
    const previousGutter = root.style.scrollbarGutter
    if (hasScrollbarRef.current) root.style.scrollbarGutter = 'stable'

    if (!dialog.open) dialog.showModal()

    return () => {
      root.style.scrollbarGutter = previousGutter
    }
  }, [])

  const close = () => dialogRef.current?.close()

  // Keep Tab and Shift+Tab inside the dialog, so focus never reaches the browser UI.
  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== 'Tab') return
    const focusable = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE))
    if (focusable.length === 0) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    const active = document.activeElement
    // A click on non-focusable content (text, image, scrollbar) focuses the dialog itself.
    // The native Shift+Tab from there leaves the page, so treat it as a boundary too.
    const atBoundary = active === event.currentTarget || !event.currentTarget.contains(active)

    if (event.shiftKey && (active === first || atBoundary)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && (active === last || atBoundary)) {
      event.preventDefault()
      first.focus()
    }
  }

  // The panel fills the dialog box, so only the backdrop and the dialog's own scrollbar
  // have the dialog itself as target; the coordinates tell them apart.
  // Close only when the press both starts and ends on the backdrop: a text selection,
  // a drag across the panel edge or a scrollbar drag does not close the dialog.
  const handlePointerDown = (event: PointerEvent<HTMLDialogElement>) => {
    pressStartedOnBackdropRef.current = event.target === event.currentTarget && isOutsideBox(event)
  }

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    const startedOnBackdrop = pressStartedOnBackdropRef.current
    pressStartedOnBackdropRef.current = false
    if (startedOnBackdrop && event.target === event.currentTarget && isOutsideBox(event)) close()
  }

  const details: { label: string; value: string | null }[] = [
    { label: 'Species', value: formatValue(character.species) },
    { label: 'Type', value: formatValue(character.type) },
    { label: 'Gender', value: formatValue(character.gender) },
    { label: 'Origin', value: formatValue(character.origin?.name) },
    { label: 'Last known location', value: formatValue(character.location?.name) },
    { label: 'Episodes', value: formatEpisodes(character.episode) },
  ]
  const visibleDetails = details.filter((detail): detail is { label: string; value: string } => detail.value !== null)

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-xl backdrop:bg-slate-950/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:backdrop:bg-black/70"
    >
      <div className="relative flex flex-col md:flex-row">
        {/* The first focusable element: showModal() moves focus here. */}
        <button
          type="button"
          onClick={close}
          aria-label="Close character details"
          title="Close"
          className="absolute top-3 right-3 z-10 inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-emerald-500 hover:text-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-emerald-400 dark:hover:text-emerald-400 dark:focus-visible:outline-emerald-400"
        >
          <svg className="size-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
          </svg>
        </button>

        <img
          src={character.image}
          alt={character.name}
          width={300}
          height={300}
          className="aspect-square w-full shrink-0 bg-slate-100 object-cover md:w-72 md:self-start dark:bg-slate-800"
        />

        <div className="flex min-w-0 flex-1 flex-col gap-4 p-6">
          <div className="flex flex-col items-start gap-2 pr-12">
            <h2 id={titleId} className="text-2xl font-bold tracking-tight break-words">
              {character.name}
            </h2>
            <StatusBadge status={character.status} />
          </div>

          {visibleDetails.length > 0 && (
            <dl className="grid gap-3">
              {visibleDetails.map((detail) => (
                <div key={detail.label} className="border-t border-slate-200 pt-3 dark:border-slate-800">
                  <dt className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    {detail.label}
                  </dt>
                  <dd className="mt-1 text-base break-words text-slate-900 dark:text-slate-100">{detail.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </dialog>
  )
}
