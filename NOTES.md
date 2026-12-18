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

## Feature 2

### Prompt

Додай пошук персонажів за ім'ям над наявного каталогу Rick and Morty.

Перед початком ознайомся з поточним кодом проєкту та NOTES.md. Збережи наявну архітектуру, дизайн і функціональність Feature 1.

Для пошуку використовуй Rick and Morty API:
[https://rickandmortyapi.com/api/character/?name={name}](https://rickandmortyapi.com/api/character/?name={name})

Стек залишається незмінним: Vite + React + TypeScript + Tailwind CSS, Fetch API.

Готово, коли:

- Над каталогом відображається адаптивне поле пошуку з placeholder «Search characters by name...».
- Пошук виконується автоматично під час введення тексту з debounce 500 мс.
- Пошук здійснюється через API серед усіх персонажів, а не лише серед завантажених карток.
- Відображаються результати, що відповідають пошуковому запиту.
- Якщо персонажів не знайдено, відображається повідомлення «No characters found».
- HTTP 404 під час пошуку обробляється як відсутність результатів, а не як помилка завантаження.
- Під час запиту відображається індикатор завантаження.
- Інші помилки API обробляються наявним компонентом ErrorMessage.
- Кнопка Try again повторює запит із поточним пошуковим значенням.
- Після очищення поля пошуку знову відображаються 20 персонажів першої сторінки.
- Попередні запити скасовуються через AbortController, щоб застарілі результати не перезаписували актуальні.
- Інтерфейс залишається англійською мовою та коректно відображається на різних розмірах екрана.
- Проєкт успішно проходить TypeScript check, ESLint та production build.

Перевір у браузері:

- Пошук за ім'ям Rick.
- Пошук за частиною імені.
- Пошук за неіснуючим ім'ям.
- Очищення поля пошуку.
- Швидке введення та зміну пошукового запиту.
- Адаптивність поля пошуку.
- Відсутність необроблених помилок у консолі.

Не реалізовуй пагінацію, перемикач теми та модальне вікно на цьому етапі.

Не додавай нових залежностей без обґрунтування та мого погодження.

Не роби коміт до завершення мого рев'ю.

Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 2» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

1. HTTP 404 обробляти як порожній масив тільки за наявності непорожнього пошукового запиту. Якщо запит початкового каталогу без параметра name повертає 404, відображати ErrorMessage, як у Feature 1.
2. Врахувати ситуацію, коли користувач змінив текст пошуку, але попередній API-запит ще виконується протягом 500 мс debounce: застаріла відповідь не повинна оновлювати інтерфейс після зміни пошукового значення. Описати в плані, як саме це забезпечується.
3. При очищенні поля пошуку скасовувати попередній debounce-таймер і неактуальний API-запит, завантажувати початковий каталог без затримки. Перевірити в браузері очищення поля до завершення debounce та під час активного API-запиту.

### Plan

#### Feature 2 — Search characters by name

##### Context
Feature 1 loads page 1 of `/api/character` through `useCharacters` and shows Loader, ErrorMessage or the grid. Feature 2 adds a search field above the grid. The search calls `/api/character/?name={name}`. No new dependencies, no pagination, no theme switch, no modal, no commit.

Decisions from your answers:
- Clearing the field cancels the pending debounce timer and the in-flight request, then loads page 1 at once. Typing waits 500 ms.
- While a request runs, the existing Loader replaces the grid. The search field stays visible and keeps focus.
- HTTP 404 means "no results" only for a non-empty query. A 404 for page 1 (no `name`) shows ErrorMessage, as in Feature 1.
- When the text changes, the in-flight request is aborted at once, not after 500 ms. Its response can never update the UI.

Other decisions (not specified by you):
- The query is trimmed. A field with only spaces counts as empty.
- The query goes into the URL with `encodeURIComponent`.
- The existing error text "Could not load characters…" stays for search errors too.
- During the debounce, the last results stay on screen; the Loader shows when the request starts.

##### How stale responses are blocked
- `useCharacters` owns the input text, a timer ref, a controller ref and a `request` state `{ name, id }`.
- `setQuery(text)` runs in the input's change handler, so it is synchronous with the keystroke:
  - clear the pending timer;
  - abort the in-flight request (`controllerRef.current?.abort()`);
  - empty trimmed text → set `request` to `{ name: '', id: next }` and `loading` now;
  - other text → start a 500 ms timer that sets `request` to `{ name, id: next }` and `loading`.
- The effect depends on `request`. Each run creates a new `AbortController`, stores it in the ref, and aborts it in cleanup.
- `.then` and `.catch` return without `setState` when their own `signal.aborted` is true. A new `id` each time means the same name typed again still starts a new request.
- `retry()` sets `request` to `{ name: current, id: next }`, so it repeats the current query.
- Unmount clears the timer and aborts the request.

##### Steps
1. Add the "Feature 2" section to `NOTES.md`: Prompt (verbatim), Plan changes (Ukrainian, or "None"), Plan (this plan, headings three levels lower).
2. `src/api/characters.ts`: `fetchCharacters(name: string, signal)`. Empty name → current URL. Otherwise add `?name=`. 404 with a non-empty name → `[]`. Any other non-OK status (also 404 without name) throws. Keep the response-format guard.
3. `src/hooks/useCharacters.ts`: the logic above. Return `{ query, setQuery, state, retry }`.
4. New `src/components/SearchInput.tsx`: controlled `<input type="search">`, `aria-label`, placeholder "Search characters by name...", inline SVG icon, full width on mobile, `max-w-md` from `sm`, emerald focus ring.
5. New `src/components/EmptyState.tsx`: "No characters found" with `role="status"`.
6. `src/App.tsx`: render SearchInput above the grid; show EmptyState when the result list is empty.

##### Verification
1. `npx tsc -b`, `npm run lint`, `npm run build`.
2. Dev server in Chrome, with script counts, network log and screenshots:
   - "Rick" → cards whose names contain "Rick". Part of a name ("smi") → matching cards.
   - Unknown name ("zzzxq") → "No characters found", no ErrorMessage.
   - Page 1 returns 404 (patched `fetch`) → ErrorMessage.
   - Fast typing inside 500 ms → only the last query is sent.
   - Slow API (patched `fetch` with delay): type "Rick", wait for the request, type "Morty" → "Rick" request canceled at once, "Rick" cards never appear.
   - Clear before the debounce ends → no request for the typed text, 20 page-1 cards.
   - Clear during an active request → that request canceled, 20 page-1 cards, the late response does not appear.
   - Patched `fetch` returns 500 → ErrorMessage; "Try again" repeats the request with the current query.
   - Search field at 375, 768, 1024 and 1280 px (iframes, as in Feature 1).
   - Console messages: report any errors.
3. Report what I checked, what I saw, and what I did not check. No commit.

### Code review

1. `/code-review` (після виправлення race condition): важливих знахідок немає. Рішень щодо знахідок не потрібно.

### After review

1. Показати всі змінені та нові файли з коротким поясненням їх призначення.
2. Пояснити, чи коректно очищуються debounce-таймери та API-запити в React StrictMode і при unmount. Рішення: залишити поточну реалізацію.
3. Пояснити, чи скасовує `retry()` відкладений debounce-таймер і попередній запит. Рішення: залишити поточну реалізацію.
4. Пояснити, чи може застарілий запит запуститися через `useEffect` після зміни пошукового тексту. Рішення: виправити race condition через унікальний ідентифікатор актуального пошукового наміру в ref (`intentIdRef`), а не лише порівнянням імен; врахувати сценарій Rick → Morty → Rick; мінімальна правка без нових залежностей; перевірити швидку зміну запитів, очищення поля, retry, StrictMode і Rick → Morty → Rick; повторити TypeScript check, ESLint і production build; показати diff.
5. Пояснити, чому зміна тексту лише пробілами спричиняє повторний API-запит. Рішення: залишити, щоб не ускладнювати логіку.
6. Пояснити, чому під час debounce зі повільним API відображався Loader. Рішення: залишити без змін, пояснення прийнято.
7. Видалити з підрозділу Prompt розділу Feature 2 артефакт форматування `&#x20;` після речення «Не роби коміт до завершення мого рев'ю.».
8. Пояснити, чи правка `intentIdRef` прибирає причину чи лише ховає симптом, чому `intentIdRef` разом з `AbortController` усуває race condition і які ризики залишилися.
9. Остаточне рішення: виправлення race condition через `intentIdRef` затверджено, пояснення прийнято, залишкові ризики усвідомлено та прийнято. Автотести та нові залежності не додаємо. Залишкові ризики:
   - Ранній Loader у вузькому вікні: застарілий `startRequest` встановлює `loading`, тому попередні результати можуть зникнути до завершення debounce. Незначне відхилення поведінки інтерфейсу, яке не впливає на правильність результатів пошуку. Ризик усвідомлено та прийнято.
   - Ризик для майбутніх змін: ефект, що пропустив застарілий запит, залишає стан `loading`; якщо в новому місці збільшити `intentIdRef` без запланованого запиту, Loader залишиться назавжди. Залишаємо: зараз кожен намір (`setQuery`, `retry()`) завжди створює свій запит, а коментар у коді описує це правило.
   - Немає автотесту на race condition: для нього потрібні Vitest і Testing Library, тобто нові залежності. Залишаємо: автотести не входять до вимог Feature 2, помилку відтворено і перевірено в браузері.
   - Окремо не перевірено, що відповідь, яка вже прийшла, відкидається саме перевіркою `!isCurrent()` у `.then`. Залишаємо: це додатковий захист поверх `AbortController` і перевірки перед стартом `fetch`, які перевірено.
   - Зайвий запит при зміні тексту лише пробілами — рішення в пункті 5.
   - Можливі concurrent-функції React (`startTransition`, `useDeferredValue`) можуть змінити порядок рендерів. Залишаємо: у проєкті вони не використовуються; якщо їх додадуть, ці сценарії треба перевірити знову.
10. Після виправлення race condition успішно виконано TypeScript check (`npx tsc -b`), ESLint (`npm run lint`) і production build (`npm run build`).

### Browser check

Перевірки, які виконав Claude (Chrome, dev-сервер `http://localhost:5173/`; текст у поле вводився скриптом через setter `value` і подію `input`, якщо не сказано інакше; затримки й помилки API — через підмінений у сторінці `fetch`):

Перший прогін (до виправлення race condition):

- Відкрив `http://localhost:5173/` — 20 карток, placeholder «Search characters by name...», `aria-label` «Search characters by name».
- Ввів «Rick» — запит `?name=Rick` пішов через 518 мс, 20 карток, у кожному імені є «Rick»; до кінця debounce залишалися попередні картки.
- Ввів «smi» — 19 карток, у кожному імені є «smi».
- Ввів «zzzxq» — перша спроба: «Failed to fetch» (API у цей час не відповідав і на `curl` з термінала); повторна спроба: 404, «No characters found», без ErrorMessage.
- Очистив поле — перша спроба: «Failed to fetch» (та сама недоступність API); повторна: запит першої сторінки через 3 мс, 20 карток.
- Швидко ввів M → Mo → Mor → Mort → Morty (по 120 мс) — один запит `?name=Morty`, лише картки з «Morty».
- Повільний API (2,5 с): ввів «Rick», через 800 мс «Morty» — запит Rick скасовано одразу, Loader, далі лише картки Morty.
- Ввів «Summer» і через 200 мс очистив поле — запиту Summer не було, одразу запит першої сторінки, 20 карток.
- Повільний API: ввів «Summer», через 800 мс очистив поле — запит Summer скасовано, 20 карток першої сторінки.
- Підмінив відповідь каталогу на 404 і очистив поле — ErrorMessage «Request failed with status 404».
- Підмінив відповідь пошуку на 500 і ввів «Beth» — ErrorMessage; натиснув скриптом «Try again» — повторний запит `?name=Beth`, 18 карток, у полі «Beth».
- Підмінив відповідь каталогу на 500 — ErrorMessage; «Try again» — 20 карток.
- Повільний API: натиснув «Try again» після помилки пошуку «Jerry» — через 50 мс Loader, потім картки Jerry.
- Вставив скриптом iframe шириною 375, 768, 1024 і 1280 px — поле 328 px на 375 px і 448 px на ширших, горизонтального скролу немає; на 768 px перший запит «Failed to fetch», після «Try again» 20 карток у 2 колонки; скриншот.
- Сфокусував поле і ввів «rick» з клавіатури — результати Rick, рамка фокусу і кнопка × у полі видно на скриншоті.
- Натиснув Escape у полі — поле порожнє, 20 карток першої сторінки.
- Прочитав консоль — лише `[vite] connecting...` і `[vite] connected.`.

Другий прогін (race condition та виправлення):

- До виправлення: ввів «Morty» і в тій самій задачі, одразу після спрацювання debounce, ввів «Summer» — пішли запити Morty і Summer, на екрані на мить з'явилися картки Morty (помилку відтворено).
- Після виправлення перезавантажив сторінку з відстеженням мережі (StrictMode) — перший запит `/api/character` `canceled`, другий 200.
- Повторив тест Morty → Summer у тій самій задачі — пішов лише `?name=Summer`, карток Morty не було.
- Ввів «Morty» і в тій самій задачі очистив поле — лише запит першої сторінки, 20 карток.
- Ввів Rick → Morty → Rick по 150 мс — один запит `?name=Rick`, результати Rick.
- Повільний API: Rick → Morty → Rick з паузою 700 мс — Rick і Morty скасовано, фінальний Rick 200, на екрані лише Rick.
- Rick → Morty → Rick, кожна зміна в тій самій задачі після спрацювання debounce — пішов лише фінальний `?name=Rick`.
- Швидко ввів S → Summer (по 100 мс) — один запит `?name=Summer`.
- Ввів «Beth» і через 200 мс очистив поле — запиту Beth не було, лише запит першої сторінки.
- Повільний API: ввів «Beth», через 800 мс очистив поле — Beth скасовано, перша сторінка 200.
- Підмінив відповідь на 500 для «Jerry», натиснув скриптом «Try again» — повторний `?name=Jerry`, картки Jerry.
- Після помилки ввів «Squanchy» і через 100 мс натиснув «Try again» — один запит `?name=Squanchy`, картки Squanchy.
- Підмінив відповідь каталогу на 404 — ErrorMessage; «Try again» — 20 карток.
- Ввів «zzzxq» — реальний 404, «No characters found».
- Прочитав консоль — лише `[vite] connecting...` і `[vite] connected.`.

Перевірки, які виконала користувачка вручну в Chrome:

- Початковий каталог — працює.
- Пошук Rick — працює.
- Пошук smi та ric — працює.
- Пошук zzzxq — відображається No characters found.
- Очищення через × — працює.
- Пошук із пробілами — працює.
- Фокус поля пошуку — зберігається.
- Адаптивність — працює.
- DevTools Network зі Slow 4G — запити `name=r` і `name=ri` мають статус canceled, останній `name=ric` — 200.
- Необроблених помилок у консолі немає.

Реальні перевірки та моделювання:

- Реальний API і реальна мережа: початкове завантаження, пошук «Rick», «smi», «Morty», «Summer», «Beth», «Jerry», «Squanchy», реальний 404 для «zzzxq», очищення поля без затримки API, iframe різної ширини, перезавантаження зі StrictMode (запит `canceled` у мережевому лозі Chrome), консоль.
- Реальне введення з клавіатури: лише «rick» і Escape. Решту тексту вводив скрипт (setter `value` і подія `input`), а «Try again» натискав скрипт (`button.click()`), не миша.
- Моделювання через підмінений `fetch`: повільний API (затримка 200 мс, 1,5 с або 2,5 с, скасування затримки через `AbortSignal`), відповіді 404 для каталогу і 500 для пошуку та каталогу. Під час затримки мережевого запиту ще не було, тож скасування в цій фазі — скасування моделі, а не справжнього мережевого запиту.
- Моделювання через обгортку `setTimeout` (лише для таймерів 500 мс): новий текст вводився в тій самій задачі, одразу після колбека debounce, до рендера React. Так відтворено вузьке вікно race condition до і після виправлення.

Не перевірено та обмеження:

- Race condition з реальною мережею та реальним введенням з клавіатури: вузьке вікно відтворено лише моделюванням.
- Що відповідь, яка вже прийшла, відкидається саме перевіркою `!isCurrent()` у `.then`: у сценаріях застарілий запит або не стартував, або спершу скасовувався.
- Loader після «Try again» у другому прогоні: вимір почався після кліку, а реальна відповідь прийшла швидше за 20 мс (Loader після retry видно в першому прогоні з повільним API).
- Throttling і блокування запитів у DevTools Claude не застосовував (Slow 4G перевірила користувачка).
- Кнопку × у полі Claude не натискав (перевірила користувачка).
- Реальні мобільні пристрої та зміну розміру вікна браузера: адаптивність перевірено лише в iframe.
- Мережеві помилки «Failed to fetch» у консолі Chrome: інструмент читає лише повідомлення сторінки.
- Production-збірку в браузері (`npm run preview`): перевірено лише dev-сервер.
- Причину збоїв «Failed to fetch» у першому прогоні не встановлено; гіпотеза — обмеження кількості запитів API або мережевий збій.
