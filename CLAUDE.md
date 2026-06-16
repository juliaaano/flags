# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A browser-based flag quiz game for young children. The entire application is a single `index.html` file (~1060 lines) with embedded CSS and JS — no build tools, no dependencies, no node_modules.

## Development

Open `index.html` directly in a browser, or serve it locally:

```bash
python3 -m http.server 8080
```

There is no build step, linter, or test runner. Game logic is tested via a `runTests()` function callable from the browser console — it asserts against pure functions and logs pass/fail counts.

## Architecture

Everything lives in one file, structured top-to-bottom as:

1. **CSS** (`<style>` block) — layout, animations (shake, confetti, country pulse), responsive breakpoints
2. **HTML** — `#app` wrapper containing `#quiz` (flag + buttons), `#map-overlay` (SVG world map), `#confetti-container`, `#reset-dialog`
3. **JS** (`<script>` block), in order:
   - `COUNTRIES` array (195 entries, each `{code, name, tier}`) and `NUMERIC_TO_CODE` mapping (ISO numeric → alpha-2)
   - Pure game logic: `getAvailableFlags()`, `generateOptions()`, `getUnlockedTiers()`
   - `checkTierUnlock()` — tier progression with 70% threshold
   - TopoJSON decoder (`decodeTopology`) + mercator projection (`projectMercator`, `coordsToSvgPath`) — handles antimeridian splitting and latitude clamping
   - Game state object and map rendering (`loadMap`, `refreshMapHighlights`, `highlightNewCountry`, `showMapOverlay`)
   - UI wiring: `loadNextFlag`, `renderQuiz`, `handleAnswer`, `launchConfetti`
   - Persistence: `saveState`/`loadState` via localStorage key `flag-explorer-state`
   - Event listeners and initialization (`loadState` → `loadMap` → `loadNextFlag`)
   - Test suite: `runTests()`, `arraysEqual()`

## External Dependencies (runtime CDN)

- Flag images: `flagcdn.com/w640/{code}.png`
- World map data: `cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json` (TopoJSON)
- Font: Google Fonts Nunito (400, 700, 800)

## Key Design Decisions

- Country tiers: Tier 1 (~30 well-known), Tier 2 (~67 moderate), Tier 3 (~98 obscure). Tiers unlock at 70% completion of the previous tier.
- Wrong answers disable the button; child retries until correct. Correct answer shows the world map indefinitely until user clicks "Next Flag".
- Map SVG paths are rendered at runtime from TopoJSON, not embedded. The decoder handles antimeridian-crossing countries (Russia, Fiji) by splitting paths at 180° longitude jumps, and clamps latitudes to ±85° to avoid mercator pole distortion.
