# Sports Leagues

A mobile-first React SPA that lists football leagues from [TheSportsDB](https://www.thesportsdb.com), with search and sport-type filters. Expand a league to load its first-season badge and season label.

## Features

- Browse leagues fetched from the public SportsDB API
- Search by league name (debounced)
- Filter by sport type via a custom dropdown
- Expandable league cards with badge image (or fallback icon when missing)

## Tech stack

React 19, TypeScript, Vite 8, Tailwind CSS v4

## Getting started

Install dependencies:

```bash
npm install
```

Run the dev server (with hot reload):

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Production build

Build optimized static assets to `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Other commands

```bash
npm run lint
```

For architecture and design decisions, see [agent-instructions.md](./agent-instructions.md).


Github Link: https://github.com/flibertigibet/sporty-group-home-assignment.git