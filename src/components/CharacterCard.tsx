import type { Character } from '../types/character'
import { StatusBadge } from './StatusBadge'

interface CharacterCardProps {
  character: Character
  onSelect: (character: Character, opener: HTMLButtonElement) => void
}

export function CharacterCard({ character, onSelect }: CharacterCardProps) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-500 hover:shadow-md has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none dark:hover:border-emerald-400 dark:has-[:focus-visible]:outline-emerald-400">
      <img
        src={character.image}
        alt={character.name}
        width={300}
        height={300}
        loading="lazy"
        className="aspect-square w-full bg-slate-100 object-cover dark:bg-slate-800"
      />
      <div className="flex flex-col gap-2 p-4">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100" title={character.name}>
          {/* The button's ::after covers the whole card, so a click anywhere on it opens the details. */}
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={(event) => onSelect(character, event.currentTarget)}
            className="block w-full cursor-pointer truncate text-left after:absolute after:inset-0 focus-visible:outline-none"
          >
            {character.name}
          </button>
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={character.status} />
          <span className="text-sm text-slate-500 dark:text-slate-400">{character.species}</span>
        </div>
      </div>
    </article>
  )
}
