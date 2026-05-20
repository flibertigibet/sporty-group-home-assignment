# Agent Instructions — Sports Leagues SPA

Concise reference for design decisions in this codebase. Prefer extending existing patterns over introducing new abstractions.

## Mobile-first UI

The app is built **mobile-first**: layout, touch targets, and component behavior are designed for small screens first, with desktop refinements applied via Tailwind `sm:` breakpoints (e.g. stacked filters → side-by-side row). Avoid native controls that render poorly on mobile; prefer full-width, tappable custom UI that stays consistent across breakpoints.

## Stack

- **React 19** + **TypeScript** + **Vite 8**
- **Tailwind CSS v4** via `@tailwindcss/vite` (no PostCSS config; `@import "tailwindcss"` in `src/index.css`)
- **No router** — single home page in `App.tsx`
- **No global state library** — React hooks only
- **`fetch`** for API calls (no axios/React Query)
- **`lodash.debounce`** for search input only
- Production builds minify JS (`build.minify: 'oxc'`) and CSS (`cssMinify: true`) in `vite.config.ts`

### Caching headers

| Resource | `Cache-Control` | Rationale |
|----------|-----------------|-----------|
| `/assets/*` (hashed JS/CSS) | `public, max-age=31536000, immutable` | Filenames change on each build; safe to cache long-term |
| `index.html` / SPA shell | `no-cache` | Always revalidate so users get new chunk references |

- **`public/_headers`** — copied to `dist/` on `npm run build`; consumed by static hosts in production (Netlify, Cloudflare Pages, etc.). Not applied during `npm run dev`.

## Project layout

```
src/
  App.tsx              # Page orchestration, filter state, badge hook
  types.ts             # Shared API/domain types
  hooks/               # Data-fetching hooks with built-in caching
  components/          # Presentational UI
```

Types live in `src/types.ts`, not the project root.

## External API ([TheSportsDB](https://www.thesportsdb.com/api/v1/json/3/))

| Hook | Endpoint | Purpose |
|------|----------|---------|
| `useFetchLeagues` | `GET …/all_leagues.php` | League list |
| `useFetchBadges` | `GET …/search_all_seasons.php?badge=1&id={id}` | First season + badge per league |

Free tier returns a **subset** of leagues (not the full catalog).

API requests go to `https://www.thesportsdb.com`; badge images are served from `https://r2.thesportsdb.com`.

## Data-fetching hooks

Both hooks cache with **`useState`** and skip refetch when data already exists.

### `useFetchLeagues`

- Fetches once on mount; `leagues` is `null` until loaded, then `League[]`
- Cache guard: `if (leagues !== null) return` in `useEffect`
- Returns `{ leagues, loading, error }`
- Uses `AbortController` on cleanup

### `useFetchBadges(leagueId: string | null)`

- Fetches only when `leagueId` is set and not already cached
- Cache: `Record<string, Season>` keyed by league ID
- Uses the **first** season in the API response (`seasons[0]`)
- `strBadge` normalized to `null` when empty; season still returned without a badge URL
- Called from **`App.tsx`** with `expandedLeagueId` so caching is centralized and shared across `LeagueCard` instances
- Returns `{ season, loading, error }`

**Do not** call `useFetchBadges` inside `LeagueCard` — badge state is lifted to `App` and passed down.

## State ownership (`App.tsx`)

| State | Type | Default | Notes |
|-------|------|---------|-------|
| `searchInput` | `string \| null` | `null` | `null` = no search filter |
| `selectedSportType` | `string` | `ALL_SPORT_TYPE` (`"All"`) | `"All"` = no sport filter |
| `expandedLeagueId` | `string \| null` | `null` | Toggle on card click |

### Derived (not `useState`)

- **`allSportTypes`** — `useMemo` over unique `league.strSport` values; recomputes when `leagues` changes
- **`filteredLeagues`** — `useMemo`; AND-combines sport + search filters:
  - Sport: active when `selectedSportType !== "All"`
  - Search: active when trimmed `searchInput` is non-empty (case-insensitive `strLeague` match)

## Components

### `SearchInput`

- Controlled from parent (`value` / `onChange`)
- Local `inputValue` for immediate typing; parent updates debounced **300ms** via `lodash.debounce` on a stable `useRef` handler
- Empty input → `onChange(null)`

### `DropdownFilter`

- Custom dropdown (not native `<select>`) — same UX on mobile and desktop
- Absolute-positioned option list below trigger; click-outside + Escape to close
- `ALL_SPORT_TYPE` (`"All"`) prepended to options
- Trigger height: `h-11` (match `SearchInput`)

### `LeaguesList` / `LeagueCard`

- `LeagueCard` is **local** to `LeaguesList.tsx` (not exported)
- Expand/collapse via `expandedLeagueId` + `onLeagueToggle` from `App`
- Expand panel uses **CSS grid** `grid-rows-[0fr]` → `grid-rows-[1fr]` for slide transition (panel stays mounted)
- Badge UI: spinner while loading; `BadgeFallback` SVG when `season.strBadge` is `null`; otherwise `<img>`
- Badge props only passed when card is expanded

## Layout conventions

- **Mobile-first:** default to single-column, full-width blocks; only add multi-column or fixed widths at `sm:` and up
- Max content width: `max-w-2xl` centered
- Filter row: `flex-col` on mobile, `sm:flex-row` on desktop
  - Search: `min-w-0 flex-1`
  - Dropdown wrapper: `w-full shrink-0 sm:w-44`
- Search + dropdown share **`h-11`** height

## TypeScript types (`src/types.ts`)

```ts
League       { idLeague, strLeague, strSport }
Season       { strSeason, strBadge: string | null }
LeaguesResponse / SeasonsResponse — API wrappers
```

`SeasonsResponse.seasons` is always `Season[]` (not a string error shape).

## Conventions for future work

- Keep **`App.tsx`** as the composition root for cross-cutting state and hooks
- Add new API calls as **`useFetch*`** hooks with the same cache-once pattern
- Prefer **`useMemo`** for derived lists/filters; avoid syncing derived data into `useState` via `useEffect`
- Keep components focused; pass data and callbacks via props
- Match existing Tailwind patterns (rounded-lg borders, indigo focus rings, gray palette)
- Minimize new dependencies unless clearly justified

## Commands

```bash
npm run dev      # development
npm run build    # tsc + vite build
npm run lint     # eslint
```


Github Link: https://github.com/flibertigibet/sporty-group-home-assignment.git
