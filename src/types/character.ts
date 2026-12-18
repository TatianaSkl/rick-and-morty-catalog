export type CharacterStatus = 'Alive' | 'Dead' | 'unknown'

export interface Character {
  id: number
  name: string
  status: CharacterStatus
  species: string
  image: string
  // Details for the modal. The API docs say they are always present, but each item
  // is not validated at runtime, so the type makes the UI handle missing values.
  type?: string | null
  gender?: string | null
  origin?: CharacterPlace | null
  location?: CharacterPlace | null
  episode?: string[] | null
}

export interface CharacterPlace {
  name?: string | null
}

export interface CharactersResponse {
  info: {
    count: number
    pages: number
    next: string | null
    prev: string | null
  }
  results: Character[]
}
