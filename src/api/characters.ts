import type { Character, CharactersResponse } from '../types/character'

const CHARACTERS_URL = 'https://rickandmortyapi.com/api/character'

export async function fetchCharacters(name: string, signal: AbortSignal): Promise<Character[]> {
  const url = name === '' ? CHARACTERS_URL : `${CHARACTERS_URL}/?name=${encodeURIComponent(name)}`
  const response = await fetch(url, { signal })

  // The API answers 404 when a name search has no matches: that is an empty result,
  // not a loading error. A 404 for the catalog itself (no name) is still an error.
  if (response.status === 404 && name !== '') {
    return []
  }

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  const data: unknown = await response.json()

  // Guard against a 200 response with an unexpected body (null, non-object,
  // missing or non-array `results`) so the UI shows the error state instead of crashing.
  if (
    typeof data !== 'object' ||
    data === null ||
    !('results' in data) ||
    !Array.isArray(data.results)
  ) {
    throw new Error('Unexpected response format')
  }

  return (data as CharactersResponse).results
}
