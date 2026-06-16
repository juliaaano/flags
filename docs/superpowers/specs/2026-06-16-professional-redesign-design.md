# Flag Quiz — Professional Redesign & Responsive Layout

## Overview

Redesign the flag quiz game with a polished playful aesthetic (Duolingo / Khan Academy Kids inspired) targeting preschool children (ages 3–5). Make it fully responsive across phone, tablet, and desktop with equal priority. Fresh start — new color palette, layout, and visual style.

## Design System

### Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `bg` | `#F8F5FF` | Page background (soft lavender) |
| `surface` | `#FFFFFF` | Buttons, cards, dialogs |
| `accent` | `#7C4DFF` | Progress bar fill, number badges, active elements, primary buttons |
| `accent-light` | `#E8DEFF` | Badge backgrounds, button borders, progress track, icon button backgrounds |
| `accent-dark` | `#5E35B1` | Hover states on accent elements |
| `accent-soft` | `#B388FF` | Conquered countries on map, secondary highlights |
| `correct` | `#4CAF50` | Correct answer border |
| `correct-light` | `#E8F5E9` | Correct answer button background |
| `correct-dark` | `#2E7D32` | Correct answer text |
| `wrong` | `#EF5350` | Wrong answer border, reset button |
| `wrong-light` | `#FFEBEE` | Wrong answer button background |
| `text` | `#333333` | Primary text |
| `text-muted` | `#999999` | Secondary text (counters, subtitles) |

### Typography

- **Font family**: Nunito (400, 700, 800) — keep existing, loaded from Google Fonts
- **Sizes**: Scale with breakpoint (see Responsive section)
- **Country name title on found screen**: 28px mobile, 32px desktop, weight 800, color `accent`

### Border Radius

- Answer buttons: `14–16px`
- Icon buttons (header): `50%` (circular)
- Counter/progress pill: `16–20px`
- Flag shadow: `12px`
- Dialog card: `20px`
- Map found action buttons: `14–16px`

### Shadows

- Flag image: `0 8px 40px rgba(0,0,0,0.12)` — sits directly on background, no card wrapper
- Dialog card: `0 8px 30px rgba(124,77,255,0.15)` — purple-tinted
- Found-mode flag pop-out: `0 8px 32px rgba(124,77,255,0.25), 0 2px 8px rgba(0,0,0,0.08)`
- Primary button: `0 4px 16px rgba(124,77,255,0.3)`

## Quiz Screen (Main)

### Layout

The flag is the hero — it occupies the maximum available vertical space between the header/progress bar and the answer buttons.

**Structure (top to bottom):**

1. **Header bar** — icon buttons left, counter right
2. **Progress bar** — thin (6–8px), full width
3. **Flag image** — fills remaining space, no card wrapper, rounded corners + shadow directly on lavender background
4. **Answer buttons** — stacked at the bottom

No question text ("Which country is this?") — the flag speaks for itself; removing it gives more room to the flag.

### Flag Display

- Image loads from `flagcdn.com/w640/{code}.png`
- No white card container — the flag sits directly on the `#F8F5FF` background
- `border-radius: 12px` on the image
- `box-shadow: 0 8px 40px rgba(0,0,0,0.12)`
- Uses flex-grow to fill available vertical space between progress bar and buttons
- Constrained by `max-height` to prevent oversizing on tall screens

### Answer Buttons

- White background, `2.5px` border in `accent-light`
- Numbered circle badge on the left: `accent-light` background, `accent` text, `28–32px` diameter, `50%` border-radius
- Country name text: weight 700, size 16px mobile / 17px desktop
- Left-aligned text
- On mobile: single column, stacked vertically with `8px` gap
- On desktop (1024px+): 2x2 grid with `12px` gap

### Answer Button States

| State | Background | Border | Badge | Additional |
|-------|-----------|--------|-------|------------|
| Default | `surface` | `accent-light` | Number in `accent` on `accent-light` | Hover: slight scale (1.02) |
| Correct | `correct-light` | `correct` | Checkmark replaces number, green | — |
| Wrong | `wrong-light` | `wrong` | — | Shake animation, then fade to 50% opacity |
| Disabled | `surface` at 50% opacity | `accent-light` | — | `cursor: default` |

After correct answer is revealed: correct button stays green, all others fade to disabled.

## Header

- **Left side**: Two circular icon buttons (`36px` diameter, `accent-light` background, `50%` border-radius)
  - Globe icon (SVG): opens full map browse mode
  - Gear icon: opens settings/reset dialog
- **Right side**: Counter badge ("12 / 195") — pill-shaped, `accent-light` background, `accent` text, weight 800
- **Below header**: Thin progress bar
  - Track: `accent-light`, `6–8px` height, full width, rounded
  - Fill: `linear-gradient(90deg, accent, accent-soft)`, width = `(conquered / total) * 100%`

## Map — "Found" Mode (After Correct Answer)

### Concept

Instead of showing the full world map, show a **regional zoom** (continent or surrounding area) with real borders from the TopoJSON data. The just-found country is highlighted, and its flag floats above it as a pop-out.

### Implementation

1. Determine a bounding box for the continent/region containing the found country
2. Render all countries within that bounding box from the existing TopoJSON data
3. Apply the following country fill classes:
   - Unconquered: `accent-light` (`#E8DEFF`) with subtle stroke
   - Previously conquered: `accent-soft` (`#B388FF`)
   - Just found: `accent` (`#7C4DFF`) with darker stroke (`accent-dark`), pulse animation
   - Countries outside the region but visible: very faint (`#F0ECF8`, 50% opacity)

### Region Bounding Boxes

Define bounding boxes per continent/region. A country maps to a region by its geographic coordinates. Regions:
- South America, North America, Europe, Africa, Asia, Oceania
- Padding around the bounding box (~12%) to avoid clipping edge countries

### Flag Pop-out

- Positioned above the center of the found country
- White frame (`border-radius: 10–14px`, `padding: 5–8px`)
- Shadow: `0 8px 32px rgba(124,77,255,0.25)`
- Slight rotation (`transform: rotate(-3deg)`) for a playful "pinned to map" feel
- Thin connector line below: `2px` wide, gradient from `accent` (40% opacity) to transparent
- Flag image: `100px` wide on mobile, `130px` on desktop

### Action Buttons

Two buttons below the map, side by side:

1. **"Full Map"** (secondary): white background, `accent` text, `accent-light` border, SVG globe icon (circle + meridian + two latitude curves)
2. **"Next Flag →"** (primary): `accent` background, white text, shadow, `flex: 1.5` (wider than secondary)

## Map — Browse Mode (Full World Map)

Triggered from the header globe icon or the "Full Map" button on the found screen.

- Full-screen overlay on `bg` background
- Full world map rendered from TopoJSON (existing WorldMap component)
- Country fills use the purple palette:
  - Unconquered: `accent-light`
  - Conquered: `accent-soft`
  - Strokes: `#D0C4F0`
- Pill-shaped close button top-right: white background, `accent` text "✕", `accent-light` border
- No action buttons — browse only

## Completion Screen

Shown when all 195 flags are conquered.

- Large celebration text: "You learned all the flags!" in `accent`, weight 800, `28px`
- Subtitle: "Amazing job! You conquered every country." in `text-muted`
- SVG globe icon above the text (larger version of the button icon)
- Confetti burst (existing component, recolored to purple palette: `accent`, `accent-soft`, `correct`, `wrong`, `#F8E71C`)
- "Play Again" button: primary style (`accent` background, white text)

## Reset Dialog

Modal confirmation for progress reset.

- Semi-transparent backdrop: `rgba(0,0,0,0.4)`
- White card: `border-radius: 20px`, `padding: 32px`, centered, `max-width: 320px`
- Shadow: `0 8px 30px rgba(124,77,255,0.15)`
- Text: "Are you sure you want to reset all progress?" in `text`, weight 700
- Two buttons:
  - "Yes, Reset": `wrong` background, white text
  - "Cancel": `accent-light` background, `text` color

## Responsive Breakpoints

Three tiers with equal priority:

| Aspect | Mobile (<640px) | Tablet (640–1024px) | Desktop (1024px+) |
|--------|----------------|--------------------|--------------------|
| Container | Full width, `padding: 16px` | `max-width: 520px`, centered, `padding: 24px` | `max-width: 560px`, centered, `padding: 32px` |
| Flag | Full container width | Full container width | Full container width |
| Answer buttons | Single column, `gap: 8px` | Single column, `gap: 10px` | 2×2 grid, `gap: 12px` |
| Button padding | `14px 16px` | `16px 18px` | `16px 18px` |
| Button font size | `16px` | `17px` | `17px` |
| Number badge | `28px` diameter | `30px` | `32px` |
| Header icons | `32px` | `36px` | `36px` |
| Progress bar | `6px` height | `8px` | `8px` |
| Found-mode buttons | Stacked or side-by-side | Side-by-side | Side-by-side |
| Map found flag popup | `100px` wide | `120px` | `130px` |
| Country title (found) | `24px` | `28px` | `32px` |

## Animations

### Existing (restyle)

- **Shake** (wrong answer): keep existing `translateX` keyframes
- **Confetti fall**: keep existing, update colors to purple palette
- **Pulse country** (map, just-found): update to pulse between `accent` and a lighter purple (`#9C6FFF`)

### New

- **Button hover**: `transform: scale(1.02)` with `transition: transform 100ms`
- **Button press**: `transform: scale(0.98)`
- **Progress bar fill**: `transition: width 0.6s ease` on the fill element
- **Map found slide-in**: the regional map view slides up or fades in after the 800ms confetti delay (existing `setTimeout`)

## Files Changed

All changes are within existing files — no new files needed except potentially a region-bounding-box data file.

- `src/index.css` — new palette tokens, updated keyframes, updated SVG map classes
- `src/components/Header.tsx` — circular icon buttons, counter pill, progress bar, SVG globe icon
- `src/components/Quiz.tsx` — remove question text, flag hero layout with flex-grow
- `src/components/OptionButton.tsx` — numbered badges, new color states, responsive sizing
- `src/components/MapOverlay.tsx` — split into found mode (regional + flag pop-out + two buttons) and browse mode (full map + close pill)
- `src/components/WorldMap.tsx` — update country CSS classes to purple palette
- `src/components/Completion.tsx` — new celebration layout with globe icon
- `src/components/ResetDialog.tsx` — restyled card and buttons
- `src/components/Confetti.tsx` — updated color array
- `src/App.tsx` — pass region data to MapOverlay, handle "Full Map" navigation from found mode
- `src/map/projection.ts` or new `src/map/regions.ts` — continent bounding boxes and region-crop logic
- `index.html` — no changes needed
