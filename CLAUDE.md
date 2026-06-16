# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A browser-based flag quiz game for young children. Built with Vite, React, TypeScript, and Tailwind CSS.

## Development

```bash
npm run dev      # Start Vite dev server with hot reload
npm run build    # TypeScript check + production build to dist/
npm run preview  # Serve the built dist/ locally
npm run test     # Run Vitest test suite
npm run test:watch  # Run Vitest in watch mode
```

## Architecture

```
src/
├── data/countries.ts     — Country data (195 entries) + ISO numeric-to-alpha-2 mapping
├── game/
│   ├── logic.ts          — Pure functions: getAvailableFlags, generateOptions, getUnlockedTiers
│   ├── state.ts          — GameState type, useReducer-based useGameState hook
│   └── persistence.ts    — localStorage save/load/clear (key: flag-explorer-state)
├── map/
│   ├── topojson.ts       — TopoJSON decoder (decodeTopology)
│   ├── projection.ts     — Mercator projection + SVG path builder (antimeridian splitting, lat clamping)
│   └── regions.ts        — Continent bounding boxes + country-to-region mapping (6 regions, 195 countries)
├── components/
│   ├── App.tsx           — Top-level orchestrator: game state, map data fetch, overlay visibility
│   ├── Header.tsx        — SVG globe/gear icon buttons, progress bar, counter pill badge
│   ├── Quiz.tsx          — Flag hero layout + numbered option buttons (manages wrong-answer state locally)
│   ├── OptionButton.tsx  — Numbered answer button with circle badge (default/correct/wrong visual states)
│   ├── MapOverlay.tsx    — Found mode (regional map + flag pop-out + two buttons) or browse mode (full world map)
│   ├── RegionalMap.tsx   — Zoomed continent SVG with country highlights and flag pop-out positioned over found country
│   ├── WorldMap.tsx      — Full SVG world map with conquered/just-conquered highlights
│   ├── Confetti.tsx      — Confetti animation triggered on correct answer
│   ├── ResetDialog.tsx   — Modal confirmation for progress reset
│   └── Completion.tsx    — "You learned all the flags!" screen with globe icon and Play Again button
├── tests/game.test.ts    — Vitest tests for pure game logic
├── tests/regions.test.ts — Vitest tests for region bounding boxes and country-to-region mapping
├── index.css             — Tailwind directives, @theme tokens, custom @keyframes, SVG map styles
└── main.tsx              — React entry point
```

### Key principles

- `data/`, `game/`, and `map/` directories contain zero React — pure TypeScript, independently testable.
- All game logic decisions happen in the reducer and pure functions. Components are presentational.
- State management uses React `useReducer` + context — no external state library.

## Key Design Decisions

- Country tiers: Tier 1 (~30 well-known), Tier 2 (~67 moderate), Tier 3 (~98 obscure). Tiers unlock at 70% completion of the previous tier.
- Wrong answers disable the button; child retries until correct. Correct answer shows a regional map (zoomed to the continent) with the country highlighted and its flag floating above it. User can then view the full world map or proceed to the next flag.
- Map SVG paths are rendered at runtime from TopoJSON, not embedded. The decoder handles antimeridian-crossing countries by splitting paths at 180° longitude jumps, and clamps latitudes to ±85° to avoid mercator pole distortion.
- Quiz component is keyed on `currentFlag.code` — React unmounts/remounts it on each new flag to reset wrong-answer state.

## Deployment

GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`). Builds on push to `main`, deploys `dist/` to `juliaaano.github.io/flags/`. Vite `base` is set to `/flags/` in `vite.config.ts`.

## External Dependencies (runtime CDN)

- Flag images: `flagcdn.com/w640/{code}.png`
- World map data: `cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json` (TopoJSON)
- Font: Google Fonts Nunito (400, 700, 800)

## Styling

Tailwind CSS v4 with Vite plugin. Polished playful purple aesthetic (Duolingo/Khan Academy Kids inspired). Custom theme tokens defined via `@theme` in `src/index.css` — purple palette with `bg` (#F8F5FF lavender), `accent` (#7C4DFF purple), `accent-light` (#E8DEFF), `accent-soft` (#B388FF), plus correct/wrong state colors. Custom animations (shake, confetti-fall, pulse-country) defined with `@keyframes`. SVG map styles use plain CSS classes (`.country-path`, `.conquered`, `.just-conquered`, `.outside-region`).
