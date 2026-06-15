# Flag Quiz Game — Design Spec

A browser-based quiz game that teaches a 5-year-old child all the country flags of the world through multiple-choice questions and a progressively filling world map.

## Core Game Loop

1. A large, high-quality flag is displayed at the top of the screen.
2. Four country name buttons appear below the flag.
3. The child picks an answer:
   - **Correct:** Button flashes green, a CSS confetti/stars animation plays, then the world map expands to fill most of the screen. The newly conquered country is highlighted/pulsing on the map. A "Next Flag" button appears. The map stays visible indefinitely until the child or parent taps "Next Flag" to continue.
   - **Wrong:** The chosen button shakes gently and turns red/grey. It becomes disabled. The child keeps trying until they select the correct answer.
4. Repeat until all flags are conquered.

## World Map

An inline SVG world map where each country is a separate `<path>` element identified by ISO country code.

- **Initial state:** All countries greyed out/muted.
- **Conquered countries:** Fill with a single consistent accent color (e.g., a cheerful teal or gold) and stay colored for the rest of the session. The most recently conquered country uses a brighter/pulsing variant to stand out.
- **Pop-up view:** After a correct answer, the map takes over most of the screen. The newly conquered country pulses or glows briefly. A "Next Flag" button sits below the map. The map remains visible until the user dismisses it.
- **Mini-map thumbnail:** A small clickable icon (~60px, rounded) in the top-right corner during quiz mode. Shows a tiny version of the map with colored progress. Tapping it expands the full map (with a close/back button to return to the quiz).
- **Progress feel:** As more countries are conquered, the map gradually comes alive with color.

## Progressive Difficulty

Countries are organized into 3 tiers:

- **Tier 1 (~30 flags):** Highly distinctive, well-known flags (Brazil, Japan, USA, Canada, UK, France, Australia, etc.). Appear first.
- **Tier 2 (~65 flags):** Moderately recognizable flags (Argentina, South Korea, Mexico, Egypt, Kenya, etc.). Unlocked after ~70% of Tier 1 is completed.
- **Tier 3 (~100 flags):** Less commonly known flags, similar-looking tricolors, etc. Unlocked after ~70% of Tier 2 is completed.

### Wrong-Answer Selection

The 3 incorrect answer options are selected from the same tier or region as the correct answer. This avoids trivially obvious pairings (e.g., a European tricolor next to "Japan").

### Flag Order

Random within a tier. Flags the child has already conquered do not repeat unless the game is reset.

## Visual Design

Designed for a 5-year-old — big, colorful, touch-friendly.

- **Layout:** Single centered column. Flag image at the top (~40% of viewport height). Four answer buttons stacked below, full-width, large text, generous padding.
- **Typography:** Rounded, friendly sans-serif font (Nunito or Baloo from Google Fonts). Country names at least 24px.
- **Colors:** Soft warm background (light cream or pale sky blue). Buttons in cheerful pastels. Correct = green glow. Wrong = gentle red + shake.
- **Celebration animation:** CSS-only confetti or stars on correct answer. Brief and delightful.
- **Responsive:** Works on desktop and tablet. Touch targets minimum 48px height (ideally larger for small fingers).
- **Progress counter:** A small, understated "23 / 195" display near the top. Smaller font than the answer buttons — visible but not a focal point.
- **Reset button:** Small, tucked away (behind a settings icon or in a corner). Not easily hit accidentally.

## Persistence

All state is stored in `localStorage`.

- **Saved data:** List of conquered country codes, current tier unlock status, current flag being shown.
- **Save timing:** After every correct answer, immediately and automatically.
- **Reset:** A "Start Over" button triggers a confirmation prompt ("Are you sure? This will reset all progress!"). On confirm, clears localStorage and reloads the game from Tier 1.
- **No backend, no accounts.** Everything runs client-side.

## Technology & File Structure

Everything lives in a single `index.html` file.

- **HTML:** Semantic structure — flag display, answer buttons, map overlay, mini-map thumbnail, progress counter, reset button.
- **CSS:** Embedded `<style>` block. All animations (confetti, shake, map transitions) are pure CSS keyframes. Google Fonts loaded via `<link>` tag.
- **JS:** Embedded `<script>` block. Contains: country data array (name, code, tier), game logic (flag selection, answer validation, tier unlocking), map management (highlight countries, toggle pop-up/mini view), localStorage read/write, reset flow.
- **Flag images:** Loaded at runtime from `flagcdn.com` by country code (e.g., `https://flagcdn.com/w640/br.svg`).
- **World map SVG:** Embedded inline in the HTML. Sourced from an open-source SVG map with ISO country code paths.

**No build tools, no dependencies, no node_modules.** Open the file in a browser and play.
