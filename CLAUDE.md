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
│   └── projection.ts     — Mercator projection + SVG path builder (antimeridian splitting, lat clamping)
├── components/
│   ├── App.tsx           — Top-level orchestrator: game state, map data fetch, overlay visibility
│   ├── Header.tsx        — Progress counter + map/settings buttons
│   ├── Quiz.tsx          — Flag image + option buttons (manages wrong-answer state locally)
│   ├── OptionButton.tsx  — Single answer button (default/correct/wrong visual states)
│   ├── MapOverlay.tsx    — Full-screen map overlay (found mode + browse mode)
│   ├── WorldMap.tsx      — SVG world map with conquered/just-conquered highlights
│   ├── Confetti.tsx      — Confetti animation triggered on correct answer
│   ├── ResetDialog.tsx   — Modal confirmation for progress reset
│   └── Completion.tsx    — "You learned all the flags!" screen
├── tests/game.test.ts    — Vitest tests for pure game logic
├── index.css             — Tailwind directives, @theme tokens, custom @keyframes, SVG map styles
└── main.tsx              — React entry point
```

### Key principles

- `data/`, `game/`, and `map/` directories contain zero React — pure TypeScript, independently testable.
- All game logic decisions happen in the reducer and pure functions. Components are presentational.
- State management uses React `useReducer` + context — no external state library.

## Key Design Decisions

- Country tiers: Tier 1 (~30 well-known), Tier 2 (~67 moderate), Tier 3 (~98 obscure). Tiers unlock at 70% completion of the previous tier.
- Wrong answers disable the button; child retries until correct. Correct answer shows the world map indefinitely until user clicks "Next Flag".
- Map SVG paths are rendered at runtime from TopoJSON, not embedded. The decoder handles antimeridian-crossing countries by splitting paths at 180° longitude jumps, and clamps latitudes to ±85° to avoid mercator pole distortion.
- Quiz component is keyed on `currentFlag.code` — React unmounts/remounts it on each new flag to reset wrong-answer state.

## External Dependencies (runtime CDN)

- Flag images: `flagcdn.com/w640/{code}.png`
- World map data: `cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json` (TopoJSON)
- Font: Google Fonts Nunito (400, 700, 800)

## Styling

Tailwind CSS v4 with Vite plugin. Custom theme tokens defined via `@theme` in `src/index.css`. Custom animations (shake, confetti-fall, pulse-country) defined with `@keyframes`. SVG map styles use plain CSS classes (`.country-path`, `.conquered`, `.just-conquered`).
