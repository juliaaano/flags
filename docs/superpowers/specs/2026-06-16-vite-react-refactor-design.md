# Flag Quiz Game — Vite + React + TypeScript + Tailwind Refactor

## Goal

Refactor the single-file `index.html` flag quiz game (~1070 lines) into a multi-file project using Vite, React, TypeScript, and Tailwind CSS. Preserve all existing game logic, data, and features 1:1. The new architecture enables future visual improvements without redesigning the game now.

## Stack

- **Vite** — dev server + static build
- **React 19** — component model
- **TypeScript** — type safety
- **Tailwind CSS v4** — utility-first styling
- **Vitest** — test runner (replaces console-based `runTests()`)

Deployment target: static hosting (GitHub Pages, Netlify, Vercel, etc.).

## Project Structure

```
flags/
├── index.html              ← Vite entry point (minimal shell: <div id="root"> + module script)
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── postcss.config.js
├── src/
│   ├── main.tsx            ← React mount point (createRoot, render <App />)
│   ├── index.css           ← Tailwind directives + custom animations
│   ├── App.tsx             ← Top-level layout, orchestrates game flow
│   ├── data/
│   │   └── countries.ts    ← COUNTRIES array + NUMERIC_TO_CODE mapping (typed)
│   ├── game/
│   │   ├── logic.ts        ← Pure functions: getAvailableFlags, generateOptions, getUnlockedTiers
│   │   ├── state.ts        ← GameState type, useReducer-based useGameState hook
│   │   └── persistence.ts  ← saveState/loadState via localStorage (key: flag-explorer-state)
│   ├── components/
│   │   ├── Header.tsx      ← Progress counter + map/settings buttons
│   │   ├── Quiz.tsx        ← Flag image + option buttons container
│   │   ├── OptionButton.tsx← Single answer button (default/correct/wrong states)
│   │   ├── MapOverlay.tsx  ← Full-screen overlay (two modes: country-found, browse)
│   │   ├── WorldMap.tsx    ← SVG map rendering with conquered/just-conquered highlights
│   │   ├── Confetti.tsx    ← Confetti animation on correct answer
│   │   ├── ResetDialog.tsx ← Modal confirmation dialog
│   │   └── Completion.tsx  ← "You learned all the flags!" screen
│   ├── map/
│   │   ├── topojson.ts     ← decodeTopology (TopoJSON decoder)
│   │   └── projection.ts   ← projectMercator, coordsToSvgPath (antimeridian splitting, lat clamping)
│   └── tests/
│       └── game.test.ts    ← Vitest port of existing runTests() assertions
```

## Architecture Principles

- `data/`, `game/`, and `map/` directories contain zero React — pure TypeScript modules, independently testable and framework-agnostic.
- All game logic decisions happen in the reducer and pure functions. Components are presentational — they render state and forward events.
- No state management library (Redux, Zustand). The state is simple enough for React context + `useReducer`.

## State Management

### GameState type

```ts
type Country = {
  code: string;
  name: string;
  tier: number;
};

type GameState = {
  conquered: Set<string>;
  currentFlag: Country | null;
  currentOptions: Country[];
  unlockedTiers: number[];
};
```

### Reducer actions

- `ANSWER_CORRECT` — adds country to conquered, recalculates unlocked tiers
- `ANSWER_WRONG` — no state change (button disabling is local component state)
- `LOAD_NEXT_FLAG` — picks next flag via `getAvailableFlags` + `generateOptions`
- `RESET` — clears conquered, resets to tier 1, clears localStorage

### Persistence

- `saveState()` serializes `conquered` array to localStorage under key `flag-explorer-state`
- `loadState()` hydrates initial state on mount
- A `useEffect` in `App.tsx` calls `saveState()` whenever `conquered` changes
- Same localStorage key and format as current implementation for backward compatibility

### Map data

Fetched TopoJSON lives in a separate `useState` in `App.tsx` — loaded once on mount, never changes. Passed to `MapOverlay`/`WorldMap` as props.

## Component Responsibilities

### App.tsx
Orchestrator. Holds game state (via `useGameState`), fetches map data on mount, decides which screen to show (Quiz vs Completion). Renders Header, Quiz or Completion, MapOverlay, Confetti, and ResetDialog. Manages overlay visibility state (map shown/hidden, reset dialog shown/hidden).

### Header.tsx
Displays `{conquered.size} / 195`, map button, settings button. Props: `conqueredCount`, `totalFlags`, `onShowMap`, `onShowSettings`.

### Quiz.tsx
Shows the flag image (`flagcdn.com/w640/{code}.png`) and renders OptionButton for each option. Props: `currentFlag`, `currentOptions`, `onAnswer`.

### OptionButton.tsx
Manages its own visual state: default, wrong (shake animation + disabled), correct (green highlight). Props: `option`, `isCorrect`, `isDisabled`, `onClick`. The shake animation is a custom Tailwind animation defined in `index.css`.

### MapOverlay.tsx
Full-screen overlay with two modes:
1. **Country-found mode**: country name in title, highlighted map, "Next Flag" button, no close button
2. **Browse mode**: "World Map" title, close button, no "Next Flag" button

Props: `isOpen`, `mode`, `countryCode`, `conqueredSet`, `mapFeatures`, `tierUnlockMessage`, `onNextFlag`, `onClose`.

### WorldMap.tsx
Renders the `<svg viewBox="0 0 960 500">` with `<path>` elements for each country. Takes the decoded features array and conquered set. Applies CSS classes for `conquered` (blue) and `just-conquered` (orange pulse) states. SVG paths generated using `map/projection.ts`.

### Confetti.tsx
Spawns 40 confetti pieces on trigger, cleans up after 1.6s. Takes a `trigger` counter prop, uses `useEffect` to fire the animation when trigger increments.

### ResetDialog.tsx
Modal backdrop + confirmation card. Props: `isOpen`, `onConfirm`, `onCancel`.

### Completion.tsx
Static message: "You learned all the flags! Amazing job! You conquered every country."

## Styling

### Tailwind migration
Current CSS maps to Tailwind utilities. Examples:
- `background: #fdf6e3` → custom color in tailwind config + `bg-cream` (or similar)
- `border-radius: 16px` → `rounded-2xl`
- `font-family: Nunito` → configured in tailwind config `fontFamily`
- Responsive `@media (max-width: 480px)` → Tailwind's mobile-first breakpoints

### Custom animations in index.css
Three animations that need `@keyframes` definitions (not expressible as pure Tailwind utilities):
1. **shake** — wrong answer button wiggle
2. **confetti-fall** — confetti piece trajectory with CSS custom properties (`--x`, `--y`, `--r`)
3. **pulse-country** — orange-to-yellow pulsing fill on newly conquered map paths

These are defined in `index.css` alongside the Tailwind directives and registered in `tailwind.config.ts` under `theme.extend.animation` / `theme.extend.keyframes`.

### Google Fonts
Nunito (400, 700, 800) loaded via `<link>` in `index.html`, configured as default font in `tailwind.config.ts`.

## External Runtime Dependencies

These remain as runtime fetches — not bundled:
- **Flag images**: `flagcdn.com/w640/{code}.png`
- **World map data**: `cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json` (TopoJSON)
- **Font**: Google Fonts Nunito (400, 700, 800)

## Testing

Port existing `runTests()` assertions to Vitest:

```ts
describe('getAvailableFlags', () => {
  it('excludes conquered flags from results');
  it('filters by unlocked tiers only');
  it('combines multiple unlocked tiers');
});

describe('generateOptions', () => {
  it('returns 4 unique options including the correct answer');
  it('draws distractors from the same tier pool');
});

describe('getUnlockedTiers', () => {
  it('starts with only tier 1');
  it('unlocks tier 2 at 70% of tier 1 conquered');
  it('does not unlock tier 2 below 70% threshold');
});
```

No component tests or E2E tests in this phase. The map/projection modules are pure functions and testable, but the existing codebase doesn't test them, so we don't add tests for them — just preserve current coverage.

## Build & Dev Scripts

- `npm run dev` — Vite dev server with hot reload
- `npm run build` — static output to `dist/`
- `npm run preview` — serve the built `dist/` locally
- `npm run test` — Vitest

## Migration Notes

- The original `index.html` is replaced by Vite's entry HTML. The original stays in git history.
- localStorage data format is preserved — existing users keep their progress.
- The `runTests()` console function is removed; tests live in Vitest instead.
- CLAUDE.md will be updated to reflect the new project structure, dev commands, and architecture.

## What This Refactor Does NOT Do

- No visual redesign — Tailwind classes reproduce the current look
- No new features
- No new game mechanics
- No component library (Material UI, shadcn, etc.) — just Tailwind utilities
- No SSR, no router, no API layer
