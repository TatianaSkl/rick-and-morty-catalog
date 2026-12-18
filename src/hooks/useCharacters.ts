import { useCallback, useEffect, useState } from 'react'
import { fetchCharacters } from '../api/characters'
import type { Character } from '../types/character'

type CharactersState =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; characters: Character[] }

export function useCharacters() {
  const [state, setState] = useState<CharactersState>({ status: 'loading' })
  // Changing this key re-runs the effect, which aborts the previous request.
  const [requestKey, setRequestKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetchCharacters(controller.signal)
      .then((characters) => {
        if (controller.signal.aborted) return
        setState({ status: 'success', characters })
      })
      .catch((error: unknown) => {
        // A canceled request is not a loading error: ignore it.
        if (controller.signal.aborted) return
        if (error instanceof DOMException && error.name === 'AbortError') return
        setState({
          status: 'error',
          error: error instanceof Error ? error.message : 'Unknown error',
        })
      })

    return () => controller.abort()
  }, [requestKey])

  const retry = useCallback(() => {
    setState({ status: 'loading' })
    setRequestKey((key) => key + 1)
  }, [])

  return { state, retry }
}
