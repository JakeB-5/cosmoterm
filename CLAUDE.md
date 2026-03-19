# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**cosmoterm** — A TypeScript CLI tool that displays real-time space and earth data (NASA APOD, ISS location, weather, Hacker News) in a beautifully formatted terminal dashboard.

## Commands

```bash
npm run build        # TypeScript compilation (tsc)
npm run dev          # Run with tsx (no build needed)
npm start            # Run compiled output
npm run lint         # ESLint
npm run test         # Vitest (--no-cache)
```

## Architecture

- **ESM-only** project (`"type": "module"` in package.json). All imports use `.js` extensions.
- **CLI framework**: Commander.js — main entry at `src/index.ts` defines root command + subcommands (apod, iss, weather, news).
- **API layer** (`src/api/`): Each data source has its own fetcher module returning typed data. All fetchers are async and use the global `fetch` API (Node 18+). Errors are caught per-source so one failing API doesn't break the whole dashboard.
- **UI layer** (`src/ui/renderer.ts`): Pure function `renderDashboard(data)` takes a `DashboardData` object and returns a formatted string. Uses chalk for colors, boxen for boxes, cli-table3 for tables.
- **Types** (`src/types.ts`): All API response shapes and the unified `DashboardData` interface.

## Key Design Decisions

- All four APIs are fetched in parallel via `Promise.all` with individual `.catch` handlers — partial failures show error boxes instead of crashing.
- No API keys required except NASA DEMO_KEY (embedded, rate-limited to 30 req/hr). Weather (wttr.in), ISS (open-notify), and news (HN Firebase API) are fully open.
- The renderer is intentionally a pure function (no side effects) to keep it testable — `console.log` happens only in the CLI layer.
