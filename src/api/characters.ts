import type { Character, CharactersResponse } from '../types/character'

const CHARACTERS_URL = 'https://rickandmortyapi.com/api/character'

export async function fetchCharacters(signal: AbortSignal): Promise<Character[]> {
  const response = await fetch(CHARACTERS_URL, { signal })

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
