import type { Character } from '../types/character'
import { StatusBadge } from './StatusBadge'

export function CharacterCard({ character }: { character: Character }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <img
        src={character.image}
        alt={character.name}
        width={300}
        height={300}
        loading="lazy"
        className="aspect-square w-full bg-slate-100 object-cover"
      />
      <div className="flex flex-col gap-2 p-4">
        <h2 className="truncate text-base font-semibold text-slate-900" title={character.name}>
          {character.name}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={character.status} />
          <span className="text-sm text-slate-500">{character.species}</span>
        </div>
      </div>
    </article>
  )
}
