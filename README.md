# Rick and Morty — Character Catalog

A responsive catalog page that shows characters from the Rick and Morty API. Each card shows the character's photo, name, status (Alive, Dead, Unknown) and species. The page has a loading state and an error state with a "Try again" button.

## Tech stack

- [Vite](https://vite.dev/) 6
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- Fetch API for HTTP requests
- ESLint

## Data source

- API documentation: https://rickandmortyapi.com/documentation
- Endpoint: https://rickandmortyapi.com/api/character (first page, 20 characters)

## Requirements

- Node.js 20 (tested with v20.14.0)
- npm

## Commands

```bash
# Install dependencies
npm install

# Start the dev server (http://localhost:5173)
npm run dev

# Run ESLint
npm run lint

# Type-check and build for production (output in dist/)
npm run build
```
