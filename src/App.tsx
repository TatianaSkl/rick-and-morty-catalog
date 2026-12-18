import { useCallback, useRef, useState } from 'react'
import { CharacterCard } from './components/CharacterCard'
import { CharacterModal } from './components/CharacterModal'
import { EmptyState } from './components/EmptyState'
import { ErrorMessage } from './components/ErrorMessage'
import { Loader } from './components/Loader'
import { SearchInput } from './components/SearchInput'
import { ThemeToggle } from './components/ThemeToggle'
import { useCharacters } from './hooks/useCharacters'
import { useTheme } from './hooks/useTheme'
import type { Character } from './types/character'

// One opening of the details modal. Every opening gets a new id, also for the same
// character, so the modal remounts and a late `close` event of an earlier opening
// can be told apart from the current one.
interface DetailsSession {
  id: number
  character: Character
  // The card button that opened the modal, to get focus back after close.
  opener: HTMLButtonElement
}

function App() {
  const { query, setQuery, state, retry } = useCharacters()
  const { theme, toggleTheme } = useTheme()
  const [session, setSession] = useState<DetailsSession | null>(null)
  // The current session, readable synchronously in event handlers.
  const sessionRef = useRef<DetailsSession | null>(null)
  const sessionIdRef = useRef(0)
  const searchRef = useRef<HTMLInputElement>(null)

  const openDetails = useCallback((character: Character, opener: HTMLButtonElement) => {
    const next = { id: ++sessionIdRef.current, character, opener }
    sessionRef.current = next
    setSession(next)
  }, [])

  // The `close` event comes as a separate task after dialog.close(). A card can be
  // opened in between: then this close belongs to an earlier session and must not
  // clear the new session or move focus.
  const closeDetails = useCallback((closed: DetailsSession) => {
    if (sessionRef.current !== closed) return
    sessionRef.current = null
    // New search results may have replaced the card while the modal was open:
    // then the search field is the logical place to continue.
    if (closed.opener.isConnected) {
      closed.opener.focus()
    } else {
      searchRef.current?.focus({ preventScroll: true })
    }
    setSession(null)
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            <span className="text-emerald-600 dark:text-emerald-400">Rick and Morty</span> — Character Catalog
          </h1>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <SearchInput ref={searchRef} value={query} onChange={setQuery} />
        </div>
        {state.status === 'loading' && <Loader />}
        {state.status === 'error' && <ErrorMessage details={state.error} onRetry={retry} />}
        {state.status === 'success' && state.characters.length === 0 && <EmptyState />}
        {state.status === 'success' && state.characters.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {state.characters.map((character) => (
              <CharacterCard key={character.id} character={character} onSelect={openDetails} />
            ))}
          </div>
        )}
      </main>

      {session && (
        <CharacterModal key={session.id} character={session.character} onClose={() => closeDetails(session)} />
      )}
    </div>
  )
}

export default App
