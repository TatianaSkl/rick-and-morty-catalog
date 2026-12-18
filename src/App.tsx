import { CharacterCard } from './components/CharacterCard'
import { ErrorMessage } from './components/ErrorMessage'
import { Loader } from './components/Loader'
import { useCharacters } from './hooks/useCharacters'

function App() {
  const { state, retry } = useCharacters()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            <span className="text-emerald-600">Rick and Morty</span> — Character Catalog
          </h1>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {state.status === 'loading' && <Loader />}
        {state.status === 'error' && <ErrorMessage details={state.error} onRetry={retry} />}
        {state.status === 'success' && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {state.characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
