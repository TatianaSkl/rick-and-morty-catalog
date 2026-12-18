import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchCharacters } from '../api/characters'
import type { Character } from '../types/character'

const SEARCH_DEBOUNCE_MS = 500

type CharactersState =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; characters: Character[] }

// `id` is the search intent that started the request. Every intent has a new id,
// so the same name can be requested again (Rick → Morty → Rick).
interface CharactersRequest {
  name: string
  id: number
}

export function useCharacters() {
  const [query, setQueryText] = useState('')
  const [state, setState] = useState<CharactersState>({ status: 'loading' })
  const [request, setRequest] = useState<CharactersRequest>({ name: '', id: 0 })

  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const controllerRef = useRef<AbortController | null>(null)
  // Id of the current search intent. It changes on every text change and on retry().
  // A request whose id differs from it is stale: it must not start or update the state.
  const intentIdRef = useRef(0)

  const startRequest = useCallback((name: string, intentId: number) => {
    setState({ status: 'loading' })
    setRequest({ name, id: intentId })
  }, [])

  // Runs in the input's change handler, so stale work is canceled on the same keystroke.
  const setQuery = useCallback(
    (text: string) => {
      const intentId = ++intentIdRef.current
      setQueryText(text)
      clearTimeout(timerRef.current)
      timerRef.current = undefined
      // The previous response must never update the UI after the text has changed.
      controllerRef.current?.abort()

      const name = text.trim()
      if (name === '') {
        startRequest('', intentId)
      } else {
        timerRef.current = setTimeout(() => {
          timerRef.current = undefined
          startRequest(name, intentId)
        }, SEARCH_DEBOUNCE_MS)
      }
    },
    [startRequest],
  )

  useEffect(() => {
    const isCurrent = () => request.id === intentIdRef.current
    // The text changed after this request was scheduled, but before React rendered it.
    if (!isCurrent()) return

    const controller = new AbortController()
    controllerRef.current = controller

    fetchCharacters(request.name, controller.signal)
      .then((characters) => {
        if (controller.signal.aborted || !isCurrent()) return
        setState({ status: 'success', characters })
      })
      .catch((error: unknown) => {
        // A canceled or stale request is not a loading error: ignore it.
        if (controller.signal.aborted || !isCurrent()) return
        if (error instanceof DOMException && error.name === 'AbortError') return
        setState({
          status: 'error',
          error: error instanceof Error ? error.message : 'Unknown error',
        })
      })

    return () => controller.abort()
  }, [request])

  // Clear a pending debounce timer on unmount.
  useEffect(() => () => clearTimeout(timerRef.current), [])

  const retry = useCallback(() => {
    const intentId = ++intentIdRef.current
    clearTimeout(timerRef.current)
    timerRef.current = undefined
    startRequest(query.trim(), intentId)
  }, [query, startRequest])

  return { query, setQuery, state, retry }
}
