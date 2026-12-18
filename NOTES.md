# Notes

## Feature 1

### Prompt

Створи адаптивну сторінку-каталог персонажів Rick and Morty. На кожній картці відображай фотографію персонажа, ім'я, статус (Alive, Dead, Unknown) та вид (species).

Дані бери з Rick and Morty API.

Документація API: https://rickandmortyapi.com/documentation

Endpoint: https://rickandmortyapi.com/api/character

Стек: Vite + React + TypeScript + Tailwind CSS. Для HTTP-запитів використовуй Fetch API.

Дизайн: сучасний мінімалістичний інтерфейс зі світлим фоном, зеленими акцентами, адаптивною сіткою карток та кольоровими індикаторами статусу персонажів. Інтерфейс англійською мовою.

Готово, коли:
- На сторінці відображається заголовок Rick and Morty — Character Catalog.
- Після успішного запиту до API відображаються 20 карток персонажів першої сторінки.
- Кожна картка містить фотографію, ім'я, статус та вид персонажа.
- Під час завантаження даних відображається індикатор завантаження.
- Якщо запит до API не вдався, відображається зрозуміле повідомлення про помилку.
- Каталог коректно відображається на мобільних пристроях, планшетах та десктопах.
- Проєкт успішно проходить перевірку TypeScript, ESLint та production build.

Перевір успішне завантаження карток, адаптивність, стан завантаження та стан помилки. Для перевірки завантаження і помилки за можливості використай обмеження швидкості мережі або блокування API-запиту в браузері.

Не реалізовуй пошук, пагінацію, перемикач теми та модальне вікно на цьому етапі.

Не роби коміт до завершення мого рев'ю.

Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 1» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

1. Переконатися, що всі встановлені залежності сумісні з Node.js v20.14.0 та Vite 6.
2. Додати перевірку адаптивності на ширині 1024 px, щоб перевірити всі чотири варіанти сітки: 1, 2, 3 та 4 колонки.
3. Переконатися, що скасований через AbortController запит не відображається користувачу як помилка завантаження.

### Plan

#### Feature 1 — Rick and Morty Character Catalog

##### Context

The repo is empty (only `NOTES.md`, one commit). We need a responsive page that loads page 1 of `https://rickandmortyapi.com/api/character` with the Fetch API and shows 20 character cards (photo, name, status, species). It also needs loading and error states. Stack: Vite + React + TypeScript + Tailwind CSS. No search, pagination, theme switch or modal. No commit until your review.

Decisions from your answers:
- Node is v20.14.0, so I pin Vite 6 (`create-vite@6`). Vite 7+ needs Node ≥ 20.19.
- The error state has a "Try again" button that repeats the request.
- I check the success state and responsiveness in Chrome. You check throttling and request blocking in DevTools with my steps.

##### Steps

1. Add the "Feature 1" section to `NOTES.md`: Prompt (verbatim), Plan changes (Ukrainian, or "None"), Plan (this plan, headings three levels lower).
2. Scaffold with `npm create vite@6 -- <tmp> --template react-ts` in the job tmp folder. Copy the files into the repo root. Keep `NOTES.md` and `.git`.
3. Dependency compatibility (Node v20.14.0 + Vite 6), before `npm install`:
   - For each direct dependency (`vite`, `@vitejs/plugin-react`, `react`, `react-dom`, `typescript`, `eslint` and its plugins, `typescript-eslint`, `tailwindcss`, `@tailwindcss/vite`), run `npm view <pkg>@<range> engines peerDependencies`.
   - Pin `vite` to `^6`. Pin each other package to the newest major whose `engines.node` accepts 20.14.0 and whose `peerDependencies` accept Vite 6.
   - After `npm install`: run `npm ls` (no peer errors), and a small Node script in the job tmp folder (not in the repo) that reads `engines.node` of every package in `node_modules` and lists the ones that do not accept 20.14.0. Fix any hit by pinning an older version. Report the result.
4. Add Tailwind CSS v4: `tailwindcss` and `@tailwindcss/vite` (named in your prompt). Register the plugin in `vite.config.ts`. Put `@import "tailwindcss";` in `src/index.css`.
5. Remove template demo files that I created: `src/App.css`, `src/assets/react.svg`, `public/vite.svg`. Set `<title>` in `index.html` to "Rick and Morty — Character Catalog".
6. Write the code (below).
7. Run checks and the browser check (see Verification).

##### Code

- `src/types/character.ts` — `CharacterStatus = 'Alive' | 'Dead' | 'unknown'`, `Character` (id, name, status, species, image), `CharactersResponse` (`info`, `results`). Only fields we use.
- `src/api/characters.ts` — `fetchCharacters(signal: AbortSignal)`: `fetch` on the endpoint. If `!res.ok`, throw an `Error` with the HTTP status. Return `results`.
- `src/hooks/useCharacters.ts` — state `{ status: 'loading' | 'error' | 'success', characters, error }`. Returns `retry()`, which loads again.
  - Each load creates an `AbortController`. The `useEffect` cleanup aborts it (unmount, StrictMode double run in dev, or a new load from `retry()`).
  - Aborted request is not an error: in `catch`, if `controller.signal.aborted` (or `err.name === 'AbortError'`), return without any state change. Also skip `setState` after `await` if the signal is aborted. So the user never sees the error screen for a canceled request.
- `src/components/CharacterCard.tsx` — `<article>` with square image (`loading="lazy"`, `alt` = name, fixed width/height), name, species and a status badge. Status dot colors: Alive green, Dead red, unknown gray. Text: "Alive", "Dead", "Unknown" (the API sends lowercase `unknown`).
- `src/components/Loader.tsx` — green spinner with "Loading characters…", `role="status"`.
- `src/components/ErrorMessage.tsx` — `role="alert"`. Text: "Could not load characters. Check your connection and try again." plus the technical detail in small text. "Try again" button.
- `src/App.tsx` — header with `<h1>` "Rick and Morty — Character Catalog" and a green accent. `<main>` shows Loader, ErrorMessage or the grid. Grid: 1 column on mobile, 2 at `sm`, 3 at `lg`, 4 at `xl`, max width container.
- Style: light background (`bg-slate-50`), white cards with a soft border and shadow, green accents (`emerald`), hover lift on cards. UI text in English.

##### Verification

1. `npx tsc -b` — TypeScript check.
2. `npm run lint` — ESLint (template flat config).
3. `npm run build` — production build.
4. Start `npm run dev` in the background. In Chrome:
   - Check the `<h1>` text and that 20 `article` cards render, each with img, name, status, species (JS count via page script).
   - Responsiveness at four viewport widths, one per grid variant: 375 px → 1 column, 768 px → 2, 1024 px → 3, 1280 px → 4. I resize the window, read `window.innerWidth` (the scrollbar and window frame make it smaller than the window), adjust until it matches, count columns from the card positions, and take a screenshot at each width.
   - Aborted request: in dev, React StrictMode runs the effect twice, so the first request is aborted. I check that the page shows the cards, not the error, and that the console has no error for it.
   - Read console messages and report any errors.
5. Give you numbered DevTools steps for: Network throttling "Slow 3G" → loader visible; request blocking of `rickandmortyapi.com/api/character` → error message and working "Try again"; and in the Network tab, the first request of the StrictMode pair shows as "(canceled)" while the UI shows cards.
6. Report what I checked, what I saw, and what I did not check. No commit.

### Code review

1. Знахідка `/code-review` (important): `src/api/characters.ts:13` приводив JSON до `CharactersResponse` без перевірки й повертав `data.results` як є. Якщо API повертає 200 з іншою структурою (наприклад `{"error":"..."}`), `results` стає `undefined`, `state.characters.map` у `src/App.tsx:24` кидає помилку під час рендеру, і сторінка стає порожньою без кнопки «Try again».
   - Рішення: FIX. У `src/api/characters.ts` додано перевірку: якщо відповідь — `null`, не об'єкт, не має поля `results` або `results` не є масивом, код кидає `Error('Unexpected response format')`, і сторінка показує стан помилки.
   - Vitest не додаємо: автоматизовані тести не входять до вимог Feature 1.
   - Повну валідацію кожного елемента `results` не додаємо: це за межами виправлення. Залишковий ризик (наприклад `{"results":[null]}` досі ламає `CharacterCard`) усвідомлено.

### After review

1. Показати всі змінені та нові файли з коротким поясненням їх призначення.
2. Пояснити, чому `StatusBadge` винесено в окремий компонент. Рішення: залишити окремим компонентом.
3. Пояснити, чому видалено `README.md`. Рішення: створити короткий `README.md` англійською з описом проєкту, технологіями, посиланням на API та командами встановлення, запуску, лінтингу і збірки.
4. Пояснити, навіщо доданий порожній favicon. Рішення: залишити.
5. Пояснити, чи впливають вразливості з `npm audit` на production-збірку. Рішення: поки залишити; оновлення Node.js і залежностей — окремою задачею.
6. Виправити `src/api/characters.ts` за знахідкою `/code-review` для чотирьох випадків (`null`, не об'єкт, немає `results`, `results` не масив), перевірити підміною відповіді API зі статусом 200, повторити TypeScript check, ESLint і production build, показати diff.
7. Пояснити, чи правка прибирає причину чи лише ховає симптом і чому вона запобігає падінню; показати остаточний код `src/api/characters.ts` і підтвердити результати перевірок.

### Browser check

Перевірки, які виконав Claude (Chrome, dev-сервер `http://localhost:5173/`; кліки по «Try again» — через скрипт `button.click()` у сторінці, не мишею):

- Успішне завантаження: відкрив `http://localhost:5173/` і порахував елементи скриптом — `<h1>` і `<title>` «Rick and Morty — Character Catalog», 20 карток, у кожній фото з `alt`, ім'я, статус і вид, повідомлення про помилку немає.
- Скасований запит: перезавантажив сторінку з відстеженням мережі — перший запит до `/api/character` `net::ERR_ABORTED, canceled`, другий 200, на сторінці картки без помилки.
- Зміна розміру вікна: спробував змінити вікно до 375 px — Chrome залишив 1936×1056, тому далі перевіряв через iframe.
- Адаптивність 375 і 768 px: вставив скриптом iframe цієї ширини — 1 і 2 колонки, 20 карток, без горизонтального скролу.
- Адаптивність 1024 і 1280 px: у iframe цієї ширини запит спершу не вдався («Failed to fetch»), сторінка показала повідомлення про помилку з деталями та кнопкою «Try again» (причина збою невідома, гіпотеза — обмеження кількості запитів API).
- Повтор після помилки: через 5 с натиснув «Try again» у цих двох iframe — у 1280 px з'явився лоадер, потім в обох 20 карток: 3 колонки при 1024 px і 4 колонки при 1280 px, без горизонтального скролу.
- Кольори статусів: прокрутив сторінку до картки зі статусом Dead і зробив скриншот — Alive зелений, Unknown сірий, Dead червоний.
- Консоль: прочитав повідомлення консолі — помилок немає, лише `[vite] connecting...` і `[vite] connected.`.
- Некоректна відповідь API після виправлення: завантажив скриптом сторінку в 7 iframe з підміненим `fetch` (статус 200, тіло `null`, `"hello"`, `42`, `{"info":{}}`, `{"results":{}}`, `{"results":null}` і коректне тіло) — у шести випадках повідомлення про помилку з «Details: Unexpected response format» і «Try again», заголовок на місці; з коректним тілом 1 картка; помилок у консолі немає.

Перевірки, які виконала користувачка вручну в Chrome:

- Успішне завантаження каталогу — працює.
- Обмеження швидкості мережі — відображається стан Loading.
- Блокування API-запиту — відображається стан Error.
- Розблокування API і натискання «Try again» — картки знову завантажуються.
- Network — перший запит має статус canceled, другий 200, картки відображаються без повідомлення про помилку.
