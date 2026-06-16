# Professional Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the flag quiz game with a polished playful purple aesthetic (Duolingo/Khan Academy Kids inspired), make it fully responsive across phone/tablet/desktop, and replace the post-correct-answer full world map with a regional zoom view showing the found country with its flag popping out.

**Architecture:** All changes are presentational — the game logic, state management, and data layer remain untouched. The work is organized as: (1) update CSS tokens and global styles, (2) restyle each component top-down from Header through Quiz/OptionButton, (3) add region-mapping data and regional map logic, (4) rebuild the MapOverlay with found/browse modes, (5) restyle secondary screens (Completion, ResetDialog, Confetti).

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4 (Vite plugin), Vitest

**Spec:** `docs/superpowers/specs/2026-06-16-professional-redesign-design.md`

---

### Task 1: Update CSS Design Tokens and Global Styles

**Files:**
- Modify: `src/index.css`

This task replaces the cream/sand color palette with the new purple palette, updates map SVG classes, and adjusts keyframe animations.

- [ ] **Step 1: Replace the `@theme` block with new palette tokens**

Replace the entire `@theme { ... }` block in `src/index.css` with:

```css
@theme {
  --color-bg: #F8F5FF;
  --color-surface: #FFFFFF;
  --color-accent: #7C4DFF;
  --color-accent-light: #E8DEFF;
  --color-accent-dark: #5E35B1;
  --color-accent-soft: #B388FF;
  --color-correct: #4CAF50;
  --color-correct-light: #E8F5E9;
  --color-correct-dark: #2E7D32;
  --color-wrong: #EF5350;
  --color-wrong-light: #FFEBEE;
  --color-text: #333333;
  --color-text-muted: #999999;
  --font-sans: 'Nunito', sans-serif;
  --animate-shake: shake 0.5s ease-in-out;
  --animate-confetti-fall: confetti-fall 1.2s ease-out forwards;
}
```

- [ ] **Step 2: Update the `pulse-country` keyframes**

Replace the existing `pulse-country` keyframes:

```css
@keyframes pulse-country {
  0%, 100% { fill: #7C4DFF; }
  50% { fill: #9C6FFF; }
}
```

- [ ] **Step 3: Update SVG map CSS classes**

Replace the existing `.country-path`, `.conquered`, and `.just-conquered` rules with:

```css
.country-path {
  fill: #E8DEFF;
  stroke: #D0C4F0;
  stroke-width: 0.5;
  transition: fill 0.4s ease;
}

.country-path.conquered {
  fill: #B388FF;
}

.country-path.just-conquered {
  fill: #7C4DFF;
  stroke: #5E35B1;
  stroke-width: 0.8;
  animation: pulse-country 2s ease-in-out 3;
}

.country-path.outside-region {
  fill: #F0ECF8;
  stroke: #E0D6F0;
  stroke-width: 0.2;
  opacity: 0.5;
}
```

- [ ] **Step 4: Run the build to verify CSS compiles**

Run: `npm run build`
Expected: Build succeeds with no errors.

- [ ] **Step 5: Commit**

```bash
git add src/index.css
git commit -m "style: replace color palette with purple theme tokens"
```

---

### Task 2: Restyle the Header Component

**Files:**
- Modify: `src/components/Header.tsx`

Replace emoji buttons with circular icon buttons in lavender circles, add progress bar, restyle the counter as a pill badge. The Header now receives `totalFlags` (already a prop) and `conqueredCount` (already a prop) to render the progress bar.

- [ ] **Step 1: Rewrite Header.tsx with new design**

Replace the entire contents of `src/components/Header.tsx` with:

```tsx
interface HeaderProps {
  conqueredCount: number;
  totalFlags: number;
  onShowMap: () => void;
  onShowSettings: () => void;
}

function GlobeIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="12" cy="12" rx="4.5" ry="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 8.5Q12 7 21 8.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <path d="M3 15.5Q12 17 21 15.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
    </svg>
  );
}

function GearIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  );
}

export default function Header({ conqueredCount, totalFlags, onShowMap, onShowSettings }: HeaderProps) {
  const progressPct = totalFlags > 0 ? (conqueredCount / totalFlags) * 100 : 0;

  return (
    <div className="w-full mb-2">
      <div className="flex justify-between items-center mb-2">
        <div className="flex gap-1.5 sm:gap-2">
          <button
            onClick={onShowMap}
            aria-label="Show map"
            className="w-8 h-8 sm:w-9 sm:h-9 bg-accent-light text-accent rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-accent-soft border-none"
          >
            <GlobeIcon size={18} />
          </button>
          <button
            onClick={onShowSettings}
            aria-label="Settings"
            className="w-8 h-8 sm:w-9 sm:h-9 bg-accent-light text-accent rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-accent-soft border-none"
          >
            <GearIcon size={18} />
          </button>
        </div>
        <div className="bg-accent-light text-accent text-xs sm:text-sm font-extrabold px-3 py-1 rounded-2xl">
          {conqueredCount} / {totalFlags}
        </div>
      </div>
      <div className="w-full bg-accent-light rounded-lg h-1.5 sm:h-2 overflow-hidden">
        <div
          className="h-full rounded-lg bg-gradient-to-r from-accent to-accent-soft transition-[width] duration-600 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Run the build to verify no type errors**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/Header.tsx
git commit -m "style: restyle Header with circular icon buttons and progress bar"
```

---

### Task 3: Restyle the Quiz Component (Flag Hero Layout)

**Files:**
- Modify: `src/components/Quiz.tsx`

Make the flag the hero — remove the sand-colored container, use flex-grow to fill vertical space, position buttons at the bottom.

- [ ] **Step 1: Rewrite Quiz.tsx with flag-hero layout**

Replace the entire contents of `src/components/Quiz.tsx` with:

```tsx
import { useState } from 'react';
import type { Country } from '../data/countries';
import OptionButton from './OptionButton';

interface QuizProps {
  currentFlag: Country;
  currentOptions: Country[];
  onCorrect: () => void;
}

export default function Quiz({ currentFlag, currentOptions, onCorrect }: QuizProps) {
  const [wrongAnswers, setWrongAnswers] = useState<Set<string>>(new Set());
  const [answered, setAnswered] = useState(false);

  function handleAnswer(option: Country) {
    if (answered || wrongAnswers.has(option.code)) return;

    if (option.code === currentFlag.code) {
      setAnswered(true);
      onCorrect();
    } else {
      setWrongAnswers(prev => new Set(prev).add(option.code));
    }
  }

  return (
    <div className="w-full flex-1 flex flex-col items-center gap-4 sm:gap-5">
      <div className="flex-1 w-full flex items-center justify-center py-2">
        <img
          src={`https://flagcdn.com/w640/${currentFlag.code}.png`}
          alt="Guess this flag"
          className="max-w-full max-h-[45vh] rounded-xl shadow-[0_8px_40px_rgba(0,0,0,0.12)]"
        />
      </div>
      <div className="w-full flex flex-col lg:grid lg:grid-cols-2 gap-2 sm:gap-3">
        {currentOptions.map((option, index) => (
          <OptionButton
            key={option.code}
            name={option.name}
            index={index + 1}
            state={
              answered && option.code === currentFlag.code ? 'correct' :
              wrongAnswers.has(option.code) ? 'wrong' : 'default'
            }
            disabled={answered || wrongAnswers.has(option.code)}
            onClick={() => handleAnswer(option)}
          />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Run the build to verify — expect a type error**

Run: `npm run build`
Expected: Type error because `OptionButton` doesn't accept `index` prop yet. That's fixed in the next task.

- [ ] **Step 3: Commit (WIP)**

```bash
git add src/components/Quiz.tsx
git commit -m "style: Quiz flag-hero layout with flex-grow and responsive grid"
```

---

### Task 4: Restyle the OptionButton Component

**Files:**
- Modify: `src/components/OptionButton.tsx`

Add numbered circle badge, new purple/green/red color states, hover/press scale transitions.

- [ ] **Step 1: Rewrite OptionButton.tsx with new design**

Replace the entire contents of `src/components/OptionButton.tsx` with:

```tsx
interface OptionButtonProps {
  name: string;
  index: number;
  state: 'default' | 'correct' | 'wrong';
  disabled: boolean;
  onClick: () => void;
}

export default function OptionButton({ name, index, state, disabled, onClick }: OptionButtonProps) {
  const base = 'w-full py-3 px-4 sm:py-4 sm:px-5 font-sans text-base sm:text-lg font-bold border-[2.5px] rounded-[14px] cursor-pointer transition-transform duration-100 flex items-center gap-2.5 sm:gap-3 text-left';

  const stateClasses = {
    default: 'bg-surface text-text border-accent-light hover:scale-[1.02] active:scale-[0.98]',
    correct: 'bg-correct-light text-correct-dark border-correct',
    wrong: 'bg-wrong-light border-wrong animate-shake',
  };

  const disabledClass = disabled ? 'cursor-default opacity-50 hover:scale-100 active:scale-100' : '';

  const badgeStyles = {
    default: 'bg-accent-light text-accent',
    correct: 'bg-correct text-white',
    wrong: 'bg-wrong text-white',
  };

  return (
    <button
      className={`${base} ${stateClasses[state]} ${disabledClass}`}
      disabled={disabled}
      onClick={onClick}
    >
      <span className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-extrabold shrink-0 ${badgeStyles[state]}`}>
        {state === 'correct' ? '✓' : index}
      </span>
      {name}
    </button>
  );
}
```

- [ ] **Step 2: Run the build to verify types resolve**

Run: `npm run build`
Expected: Build succeeds — Quiz now passes `index` and OptionButton accepts it.

- [ ] **Step 3: Run tests to ensure nothing broke**

Run: `npm run test`
Expected: All existing tests pass (tests only cover game logic, not components).

- [ ] **Step 4: Commit**

```bash
git add src/components/OptionButton.tsx
git commit -m "style: restyle OptionButton with numbered badges and purple palette"
```

---

### Task 5: Restyle the App Shell

**Files:**
- Modify: `src/App.tsx`

Update the outer container to use the new lavender background, responsive padding, and flex layout so the Quiz can grow into available space.

- [ ] **Step 1: Update the App container class**

In `src/App.tsx`, replace line 76:

```tsx
    <div className="min-h-screen bg-cream font-sans flex justify-center items-start p-2 sm:p-4">
```

with:

```tsx
    <div className="min-h-screen bg-bg font-sans flex justify-center items-start p-4 sm:p-6 lg:p-8">
```

- [ ] **Step 2: Update the inner content wrapper**

In `src/App.tsx`, replace line 77:

```tsx
      <div className="w-full max-w-[480px] flex flex-col items-center">
```

with:

```tsx
      <div className="w-full max-w-[520px] lg:max-w-[560px] min-h-[calc(100vh-2rem)] sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-4rem)] flex flex-col items-center">
```

- [ ] **Step 3: Run the build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 4: Commit**

```bash
git add src/App.tsx
git commit -m "style: update App shell with lavender background and responsive container"
```

---

### Task 6: Add Region Bounding Box Data

**Files:**
- Create: `src/map/regions.ts`
- Create: `src/tests/regions.test.ts`

Define continent bounding boxes and a function to look up which region a country belongs to based on the centroid of its TopoJSON geometry.

- [ ] **Step 1: Write the failing test**

Create `src/tests/regions.test.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { getRegionForCountry, REGIONS, type RegionBBox } from '../map/regions';

describe('REGIONS', () => {
  it('has 6 defined regions', () => {
    expect(Object.keys(REGIONS).length).toBe(6);
  });

  it('each region has valid lon/lat bounds', () => {
    for (const [, bbox] of Object.entries(REGIONS)) {
      expect(bbox.minLon).toBeLessThan(bbox.maxLon);
      expect(bbox.minLat).toBeLessThan(bbox.maxLat);
    }
  });
});

describe('getRegionForCountry', () => {
  it('maps Brazil to south-america', () => {
    expect(getRegionForCountry('br')).toBe('south-america');
  });

  it('maps Japan to asia', () => {
    expect(getRegionForCountry('jp')).toBe('asia');
  });

  it('maps France to europe', () => {
    expect(getRegionForCountry('fr')).toBe('europe');
  });

  it('maps Nigeria to africa', () => {
    expect(getRegionForCountry('ng')).toBe('africa');
  });

  it('maps United States to north-america', () => {
    expect(getRegionForCountry('us')).toBe('north-america');
  });

  it('maps Australia to oceania', () => {
    expect(getRegionForCountry('au')).toBe('oceania');
  });

  it('returns null for unknown code', () => {
    expect(getRegionForCountry('zz')).toBeNull();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm run test`
Expected: FAIL — module `../map/regions` does not exist.

- [ ] **Step 3: Implement the regions module**

Create `src/map/regions.ts`:

```ts
export interface RegionBBox {
  minLon: number;
  maxLon: number;
  minLat: number;
  maxLat: number;
}

export const REGIONS: Record<string, RegionBBox> = {
  'south-america': { minLon: -82, maxLon: -34, minLat: -56, maxLat: 13 },
  'north-america': { minLon: -170, maxLon: -50, minLat: 7, maxLat: 84 },
  'europe':        { minLon: -25, maxLon: 45, minLat: 34, maxLat: 72 },
  'africa':        { minLon: -18, maxLon: 52, minLat: -35, maxLat: 38 },
  'asia':          { minLon: 25, maxLon: 180, minLat: -12, maxLat: 75 },
  'oceania':       { minLon: 110, maxLon: 180, minLat: -50, maxLat: 0 },
};

const COUNTRY_TO_REGION: Record<string, string> = {
  // South America
  ar: 'south-america', bo: 'south-america', br: 'south-america', cl: 'south-america',
  co: 'south-america', ec: 'south-america', gy: 'south-america', py: 'south-america',
  pe: 'south-america', sr: 'south-america', uy: 'south-america', ve: 'south-america',

  // North America + Central America + Caribbean
  us: 'north-america', ca: 'north-america', mx: 'north-america', gt: 'north-america',
  bz: 'north-america', sv: 'north-america', hn: 'north-america', ni: 'north-america',
  cr: 'north-america', pa: 'north-america', cu: 'north-america', jm: 'north-america',
  ht: 'north-america', do: 'north-america', tt: 'north-america', bs: 'north-america',
  bb: 'north-america', ag: 'north-america', dm: 'north-america', gd: 'north-america',
  kn: 'north-america', lc: 'north-america', vc: 'north-america',

  // Europe
  al: 'europe', ad: 'europe', at: 'europe', by: 'europe', be: 'europe',
  ba: 'europe', bg: 'europe', hr: 'europe', cy: 'europe', cz: 'europe',
  dk: 'europe', ee: 'europe', fi: 'europe', fr: 'europe', de: 'europe',
  gr: 'europe', hu: 'europe', is: 'europe', ie: 'europe', it: 'europe',
  xk: 'europe', lv: 'europe', li: 'europe', lt: 'europe', lu: 'europe',
  mt: 'europe', md: 'europe', mc: 'europe', me: 'europe', nl: 'europe',
  mk: 'europe', no: 'europe', pl: 'europe', pt: 'europe', ro: 'europe',
  ru: 'europe', sm: 'europe', rs: 'europe', sk: 'europe', si: 'europe',
  es: 'europe', se: 'europe', ch: 'europe', ua: 'europe', gb: 'europe',
  va: 'europe',

  // Africa
  dz: 'africa', ao: 'africa', bj: 'africa', bw: 'africa', bf: 'africa',
  bi: 'africa', cv: 'africa', cm: 'africa', cf: 'africa', td: 'africa',
  km: 'africa', cg: 'africa', cd: 'africa', ci: 'africa', dj: 'africa',
  eg: 'africa', gq: 'africa', er: 'africa', sz: 'africa', et: 'africa',
  ga: 'africa', gm: 'africa', gh: 'africa', gn: 'africa', gw: 'africa',
  ke: 'africa', ls: 'africa', lr: 'africa', ly: 'africa', mg: 'africa',
  mw: 'africa', ml: 'africa', mr: 'africa', mu: 'africa', ma: 'africa',
  mz: 'africa', na: 'africa', ne: 'africa', ng: 'africa', rw: 'africa',
  st: 'africa', sn: 'africa', sc: 'africa', sl: 'africa', so: 'africa',
  za: 'africa', ss: 'africa', sd: 'africa', tz: 'africa', tg: 'africa',
  tn: 'africa', ug: 'africa', zm: 'africa', zw: 'africa',

  // Asia
  af: 'asia', am: 'asia', az: 'asia', bh: 'asia', bd: 'asia',
  bt: 'asia', bn: 'asia', kh: 'asia', cn: 'asia', ge: 'asia',
  in: 'asia', id: 'asia', ir: 'asia', iq: 'asia', il: 'asia',
  jp: 'asia', jo: 'asia', kz: 'asia', kw: 'asia', kg: 'asia',
  la: 'asia', lb: 'asia', my: 'asia', mv: 'asia', mn: 'asia',
  mm: 'asia', np: 'asia', kp: 'asia', kr: 'asia', om: 'asia',
  pk: 'asia', ps: 'asia', ph: 'asia', qa: 'asia', sa: 'asia',
  sg: 'asia', lk: 'asia', sy: 'asia', tj: 'asia', th: 'asia',
  tl: 'asia', tr: 'asia', tm: 'asia', ae: 'asia', uz: 'asia',
  vn: 'asia', ye: 'asia',

  // Oceania
  au: 'oceania', fj: 'oceania', ki: 'oceania', mh: 'oceania',
  fm: 'oceania', nr: 'oceania', nz: 'oceania', pw: 'oceania',
  pg: 'oceania', ws: 'oceania', sb: 'oceania', to: 'oceania',
  tv: 'oceania',
};

export function getRegionForCountry(code: string): string | null {
  return COUNTRY_TO_REGION[code] ?? null;
}

export function getRegionBBox(regionName: string): RegionBBox | null {
  return REGIONS[regionName] ?? null;
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm run test`
Expected: All tests pass, including the new region tests.

- [ ] **Step 5: Commit**

```bash
git add src/map/regions.ts src/tests/regions.test.ts
git commit -m "feat: add continent region bounding boxes and country-to-region mapping"
```

---

### Task 7: Add Regional Map Component

**Files:**
- Create: `src/components/RegionalMap.tsx`

A new component that renders a zoomed-in SVG map for a specific region, with country highlights and a flag pop-out positioned over the found country.

- [ ] **Step 1: Create RegionalMap.tsx**

Create `src/components/RegionalMap.tsx`:

```tsx
import { useMemo } from 'react';
import { NUMERIC_TO_CODE } from '../data/countries';
import type { DecodedFeature } from '../map/topojson';
import { projectMercator, coordsToSvgPath } from '../map/projection';
import { getRegionForCountry, getRegionBBox } from '../map/regions';

interface RegionalMapProps {
  features: DecodedFeature[];
  conqueredSet: Set<string>;
  foundCode: string;
}

interface MapPath {
  code: string;
  d: string;
  className: string;
}

interface FlagPosition {
  xPct: number;
  yPct: number;
}

export default function RegionalMap({ features, conqueredSet, foundCode }: RegionalMapProps) {
  const regionName = getRegionForCountry(foundCode);
  const regionBBox = regionName ? getRegionBBox(regionName) : null;

  const { paths, viewBox, flagPos } = useMemo(() => {
    if (!regionBBox) {
      return { paths: [], viewBox: '0 0 960 500', flagPos: null };
    }

    const pad = 0.12;
    const lonSpan = regionBBox.maxLon - regionBBox.minLon;
    const latSpan = regionBBox.maxLat - regionBBox.minLat;
    const minLon = regionBBox.minLon - lonSpan * pad;
    const maxLon = regionBBox.maxLon + lonSpan * pad;
    const minLat = regionBBox.minLat - latSpan * pad;
    const maxLat = regionBBox.maxLat + latSpan * pad;

    const w = 960, h = 500;
    const [x1, y1] = projectMercator(minLon, maxLat, w, h);
    const [x2, y2] = projectMercator(maxLon, minLat, w, h);
    const vx = x1, vy = y1, vw = x2 - x1, vh = y2 - y1;
    const vb = `${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`;

    const result: MapPath[] = [];
    let foundCx = 0, foundCy = 0, foundN = 0;

    for (const f of features) {
      const code = NUMERIC_TO_CODE[f.id];
      if (!code) continue;

      const codeRegion = getRegionForCountry(code);
      const isInRegion = codeRegion === regionName;
      const isFound = code === foundCode;
      const isConquered = conqueredSet.has(code) && !isFound;

      let cls = 'country-path';
      if (isFound) cls += ' just-conquered';
      else if (isConquered) cls += ' conquered';
      else if (!isInRegion) cls += ' outside-region';

      const rings: number[][][] = [];
      if (f.type === 'Polygon') {
        rings.push((f.coordinates as number[][][])[0]);
      } else if (f.type === 'MultiPolygon') {
        (f.coordinates as number[][][][]).forEach(poly => rings.push(poly[0]));
      }

      const d = rings.map(r => coordsToSvgPath(r, w, h)).join(' ');
      if (!d) continue;

      result.push({ code, d, className: cls });

      if (isFound) {
        for (const ring of rings) {
          for (const [lon, lat] of ring) {
            const [px, py] = projectMercator(lon, lat, w, h);
            foundCx += px;
            foundCy += py;
            foundN++;
          }
        }
      }
    }

    let fp: FlagPosition | null = null;
    if (foundN > 0) {
      fp = {
        xPct: ((foundCx / foundN - vx) / vw) * 100,
        yPct: ((foundCy / foundN - vy) / vh) * 100 - 16,
      };
    }

    return { paths: result, viewBox: vb, flagPos: fp };
  }, [features, conqueredSet, foundCode, regionBBox, regionName]);

  return (
    <div className="relative w-full">
      <svg
        viewBox={viewBox}
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        style={{ filter: 'drop-shadow(0 4px 20px rgba(124,77,255,0.10))' }}
      >
        {paths.map(p => (
          <path key={p.code} d={p.d} className={p.className} />
        ))}
      </svg>
      {flagPos && (
        <div
          className="absolute z-10 flex flex-col items-center -translate-x-1/2"
          style={{ left: `${flagPos.xPct}%`, top: `${flagPos.yPct}%` }}
        >
          <div className="bg-surface rounded-xl p-1.5 shadow-[0_8px_32px_rgba(124,77,255,0.25),0_2px_8px_rgba(0,0,0,0.08)] -rotate-3">
            <img
              src={`https://flagcdn.com/w320/${foundCode}.png`}
              alt="Found flag"
              className="w-[100px] sm:w-[120px] lg:w-[130px] block rounded-md"
            />
          </div>
          <div className="w-0.5 h-5 bg-gradient-to-b from-accent/40 to-transparent" />
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Run the build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/RegionalMap.tsx
git commit -m "feat: add RegionalMap component with zoomed continent view and flag pop-out"
```

---

### Task 8: Rebuild the MapOverlay with Found/Browse Modes

**Files:**
- Modify: `src/components/MapOverlay.tsx`
- Modify: `src/App.tsx`

Split MapOverlay into two distinct modes: "found" shows the regional map with flag pop-out + two action buttons; "browse" shows the full world map with a close button. Add a `onShowFullMap` callback for navigating from found → browse.

- [ ] **Step 1: Rewrite MapOverlay.tsx**

Replace the entire contents of `src/components/MapOverlay.tsx` with:

```tsx
import type { DecodedFeature } from '../map/topojson';
import WorldMap from './WorldMap';
import RegionalMap from './RegionalMap';

function GlobeIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="12" cy="12" rx="4.5" ry="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 8.5Q12 7 21 8.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
      <path d="M3 15.5Q12 17 21 15.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
    </svg>
  );
}

interface MapOverlayProps {
  title: string;
  mode: 'found' | 'browse';
  features: DecodedFeature[];
  conqueredSet: Set<string>;
  justConqueredCode: string | null;
  onNextFlag: () => void;
  onShowFullMap: () => void;
  onClose: () => void;
}

export default function MapOverlay({
  title, mode, features, conqueredSet, justConqueredCode, onNextFlag, onShowFullMap, onClose,
}: MapOverlayProps) {
  return (
    <div className="fixed inset-0 bg-bg flex flex-col items-center p-4 z-[100]">
      {mode === 'found' && justConqueredCode ? (
        <>
          <div className="text-center mb-4">
            <h2 className="text-2xl sm:text-[28px] lg:text-[32px] font-extrabold text-accent">{title}</h2>
            <p className="text-sm text-text-muted mt-1">{conqueredSet.size} / 195</p>
          </div>
          <div className="flex-1 w-full max-w-[560px] flex items-center justify-center overflow-hidden">
            <RegionalMap
              features={features}
              conqueredSet={conqueredSet}
              foundCode={justConqueredCode}
            />
          </div>
          <div className="flex gap-3 sm:gap-4 w-full max-w-[440px] mt-4">
            <button
              onClick={onShowFullMap}
              className="flex-1 bg-surface text-accent py-4 rounded-[14px] font-extrabold text-base sm:text-lg border-[2.5px] border-accent-light cursor-pointer flex items-center justify-center gap-2 font-sans"
            >
              <GlobeIcon size={20} />
              Full Map
            </button>
            <button
              onClick={onNextFlag}
              className="flex-[1.5] bg-accent text-white py-4 rounded-[14px] font-extrabold text-base sm:text-lg border-none shadow-[0_4px_16px_rgba(124,77,255,0.3)] cursor-pointer font-sans"
            >
              Next Flag →
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="w-full max-w-[900px] flex justify-between items-center mb-3">
            <h2 className="text-xl font-extrabold text-text">{title}</h2>
            <button
              onClick={onClose}
              aria-label="Close map"
              className="bg-surface text-accent text-lg font-bold px-4 py-1.5 rounded-full border-[2.5px] border-accent-light cursor-pointer transition-colors hover:bg-accent-light font-sans"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 w-full max-w-[900px] flex justify-center items-center overflow-hidden">
            <WorldMap
              features={features}
              conqueredSet={conqueredSet}
              justConqueredCode={null}
            />
          </div>
        </>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Add `onShowFullMap` handler in App.tsx**

In `src/App.tsx`, add a new handler function after the `handleBrowseMap` function (after line 62):

```tsx
  function handleShowFullMapFromFound() {
    setMapTitle('World Map');
    setMapMode('browse');
  }
```

- [ ] **Step 3: Pass `onShowFullMap` to MapOverlay in App.tsx**

In the MapOverlay JSX in `src/App.tsx`, add the new prop. Replace the existing `<MapOverlay .../>` block (lines 97–105) with:

```tsx
        <MapOverlay
          title={mapTitle}
          mode={mapMode}
          features={mapFeatures}
          conqueredSet={conqueredSet}
          justConqueredCode={justConqueredCode}
          onNextFlag={handleNextFlag}
          onShowFullMap={handleShowFullMapFromFound}
          onClose={handleCloseMap}
        />
```

- [ ] **Step 4: Run the build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 5: Run tests**

Run: `npm run test`
Expected: All tests pass.

- [ ] **Step 6: Commit**

```bash
git add src/components/MapOverlay.tsx src/components/RegionalMap.tsx src/App.tsx
git commit -m "feat: rebuild MapOverlay with regional zoom found mode and browse mode"
```

---

### Task 9: Restyle the Completion Component

**Files:**
- Modify: `src/components/Completion.tsx`

Add globe icon, purple styling, and a "Play Again" button. The Completion component needs an `onReset` callback to trigger a new game.

- [ ] **Step 1: Rewrite Completion.tsx**

Replace the entire contents of `src/components/Completion.tsx` with:

```tsx
function GlobeIcon({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="text-accent mx-auto mb-4">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="#E8DEFF" />
      <ellipse cx="12" cy="12" rx="4.5" ry="10" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <path d="M3 8.5Q12 7 21 8.5" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M3 15.5Q12 17 21 15.5" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
  );
}

interface CompletionProps {
  onReset: () => void;
}

export default function Completion({ onReset }: CompletionProps) {
  return (
    <div className="text-center py-8 flex flex-col items-center gap-4">
      <GlobeIcon />
      <h2 className="text-[28px] font-extrabold text-accent">You learned all the flags!</h2>
      <p className="text-text-muted">Amazing job! You conquered every country.</p>
      <button
        onClick={onReset}
        className="mt-4 bg-accent text-white py-4 px-10 rounded-[14px] font-extrabold text-lg border-none shadow-[0_4px_16px_rgba(124,77,255,0.3)] cursor-pointer transition-transform duration-100 hover:scale-105 font-sans"
      >
        Play Again
      </button>
    </div>
  );
}
```

- [ ] **Step 2: Update App.tsx to pass `onReset` to Completion**

In `src/App.tsx`, replace the Completion usage (line 84–85):

```tsx
          <Completion />
```

with:

```tsx
          <Completion onReset={handleReset} />
```

- [ ] **Step 3: Run the build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 4: Commit**

```bash
git add src/components/Completion.tsx src/App.tsx
git commit -m "style: restyle Completion with globe icon and Play Again button"
```

---

### Task 10: Restyle the ResetDialog Component

**Files:**
- Modify: `src/components/ResetDialog.tsx`

Update to purple-tinted shadow, new button colors matching the design system.

- [ ] **Step 1: Rewrite ResetDialog.tsx**

Replace the entire contents of `src/components/ResetDialog.tsx` with:

```tsx
interface ResetDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ResetDialog({ onConfirm, onCancel }: ResetDialogProps) {
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[300]">
      <div className="bg-surface rounded-[20px] p-8 text-center max-w-[320px] shadow-[0_8px_30px_rgba(124,77,255,0.15)]">
        <p className="text-lg font-bold mb-6 text-text">
          Are you sure you want to reset all progress?
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={onCancel}
            className="font-sans text-base font-bold py-3 px-6 border-none rounded-[14px] cursor-pointer bg-accent-light text-text"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="font-sans text-base font-bold py-3 px-6 border-none rounded-[14px] cursor-pointer bg-wrong text-white"
          >
            Yes, Reset
          </button>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Run the build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/ResetDialog.tsx
git commit -m "style: restyle ResetDialog with purple shadow and updated buttons"
```

---

### Task 11: Update Confetti Colors

**Files:**
- Modify: `src/components/Confetti.tsx`

Replace the color array with the new purple palette colors.

- [ ] **Step 1: Update the COLORS array**

In `src/components/Confetti.tsx`, replace line 7:

```ts
const COLORS = ['#f5a623', '#2eaadc', '#7ed321', '#d0021b', '#9013fe', '#f8e71c'];
```

with:

```ts
const COLORS = ['#7C4DFF', '#B388FF', '#4CAF50', '#EF5350', '#F8E71C', '#E8DEFF'];
```

- [ ] **Step 2: Run the build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/Confetti.tsx
git commit -m "style: update confetti colors to purple palette"
```

---

### Task 12: Visual QA — Start Dev Server and Verify

**Files:** None (verification only)

- [ ] **Step 1: Start the dev server**

Run: `npm run dev`

- [ ] **Step 2: Open the app in the browser and verify**

Verify these screens in the browser:
1. **Quiz screen**: Lavender background, flag as hero (no card, shadow), numbered answer buttons, thin progress bar, circular header buttons
2. **Wrong answer**: Button shakes, turns red, fades to disabled
3. **Correct answer**: Button turns green with checkmark, confetti fires in purple palette
4. **Found mode**: Regional map zooms to continent, country pulses in purple, flag pops out above it, two buttons (Full Map / Next Flag)
5. **Full Map browse**: Full world map in purple palette, pill close button
6. **Responsive**: Resize to mobile width — single column buttons, smaller badge sizes. Resize to desktop — 2x2 button grid
7. **Completion**: Globe icon, purple text, Play Again button
8. **Reset dialog**: Purple-tinted shadow, Cancel in lavender, Reset in red

- [ ] **Step 3: Fix any visual issues found**

Address any spacing, alignment, or color issues spotted during QA.

- [ ] **Step 4: Run final build and tests**

Run: `npm run build && npm run test`
Expected: Build succeeds, all tests pass.

- [ ] **Step 5: Commit any QA fixes**

```bash
git add -A
git commit -m "fix: visual QA adjustments for redesign"
```
