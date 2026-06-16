# Vite + React + TypeScript + Tailwind Refactor — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor the single-file `index.html` flag quiz game into a multi-file Vite + React + TypeScript + Tailwind project while preserving all features 1:1.

**Architecture:** Pure TypeScript modules (`data/`, `game/`, `map/`) contain zero React — game logic, data, persistence, and map utilities are framework-agnostic and independently testable. React components are presentational, receiving state via props and forwarding events. A `useReducer`-based hook manages game state. Tailwind CSS replaces the embedded `<style>` block, with custom `@theme` tokens and `@keyframes` for animations.

**Tech Stack:** Vite 6, React 19, TypeScript 5, Tailwind CSS 4 (Vite plugin — no PostCSS or tailwind.config needed), Vitest

**Spec deviation:** Tailwind CSS v4 uses CSS-based `@theme` configuration instead of `tailwind.config.ts`, and the `@tailwindcss/vite` plugin eliminates `postcss.config.js`. The project structure is simpler than the spec listed.

---

## File Structure

```
flags/
├── .gitignore
├── index.html              ← Vite entry (replaces old single-file app)
├── index.html.old           ← Original file, kept for reference during migration, deleted at end
├── vite.config.ts
├── tsconfig.json
├── package.json
├── src/
│   ├── vite-env.d.ts
│   ├── main.tsx
│   ├── index.css           ← Tailwind @import + @theme + @keyframes + SVG map styles
│   ├── App.tsx
│   ├── data/
│   │   └── countries.ts    ← COUNTRIES array, NUMERIC_TO_CODE map, Country type
│   ├── game/
│   │   ├── logic.ts        ← getAvailableFlags, generateOptions, getUnlockedTiers
│   │   ├── persistence.ts  ← saveState, loadState, clearState (localStorage)
│   │   └── state.ts        ← GameState type, gameReducer, useGameState hook
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Quiz.tsx
│   │   ├── OptionButton.tsx
│   │   ├── MapOverlay.tsx
│   │   ├── WorldMap.tsx
│   │   ├── Confetti.tsx
│   │   ├── ResetDialog.tsx
│   │   └── Completion.tsx
│   ├── map/
│   │   ├── topojson.ts     ← decodeTopology
│   │   └── projection.ts   ← projectMercator, coordsToSvgPath
│   └── tests/
│       └── game.test.ts
```

---

## Task 1: Project Scaffold

**Files:**
- Create: `.gitignore`, `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/vite-env.d.ts`, `src/main.tsx`, `src/App.tsx`, `src/index.css`
- Rename: `index.html` → `index.html.old`

- [ ] **Step 1: Rename old index.html**

```bash
mv index.html index.html.old
```

- [ ] **Step 2: Create .gitignore**

```gitignore
node_modules/
dist/
```

- [ ] **Step 3: Create package.json**

```json
{
  "name": "flag-quiz",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.0.0",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.8.0",
    "vite": "^6.0.0",
    "vitest": "^3.0.0"
  }
}
```

- [ ] **Step 4: Create vite.config.ts**

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

- [ ] **Step 5: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
```

- [ ] **Step 6: Create index.html**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Flag Quiz Game</title>
    <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 7: Create src/vite-env.d.ts**

```ts
/// <reference types="vite/client" />
```

- [ ] **Step 8: Create src/index.css**

```css
@import "tailwindcss";

@theme {
  --color-cream: #fdf6e3;
  --color-sand: #e0d8c8;
  --color-correct: #d4edda;
  --color-correct-border: #28a745;
  --color-correct-text: #155724;
  --color-wrong: #fce4e4;
  --color-wrong-border: #dc3545;
  --color-primary: #2eaadc;
  --color-primary-dark: #1a8fbf;
  --color-highlight: #f5a623;
  --color-highlight-pulse: #ffcc02;
  --font-sans: 'Nunito', sans-serif;
  --animate-shake: shake 0.5s ease-in-out;
  --animate-confetti-fall: confetti-fall 1.2s ease-out forwards;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-6px); }
  40% { transform: translateX(6px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
}

@keyframes confetti-fall {
  0% {
    transform: translate(0, 0) rotate(0deg) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(var(--x), var(--y)) rotate(var(--r)) scale(0.3);
    opacity: 0;
  }
}

@keyframes pulse-country {
  0%, 100% { fill: #f5a623; }
  50% { fill: #ffcc02; }
}

.country-path {
  fill: #ddd;
  stroke: #fff;
  stroke-width: 0.5;
  transition: fill 0.4s ease;
}

.country-path.conquered {
  fill: #2eaadc;
}

.country-path.just-conquered {
  fill: #f5a623;
  animation: pulse-country 1s ease-in-out 3;
}
```

- [ ] **Step 9: Create src/App.tsx (placeholder)**

```tsx
export default function App() {
  return (
    <div className="min-h-screen bg-cream font-sans flex justify-center items-start p-4">
      <p className="text-xl font-bold text-gray-800">Flag Quiz — scaffold works!</p>
    </div>
  )
}
```

- [ ] **Step 10: Create src/main.tsx**

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 11: Install dependencies and verify**

```bash
npm install
npm run dev
```

Expected: Vite dev server starts, browser shows "Flag Quiz — scaffold works!" on a cream background with Nunito font.

- [ ] **Step 12: Commit**

```bash
git add .gitignore package.json vite.config.ts tsconfig.json index.html src/ index.html.old
git commit -m "feat: scaffold Vite + React + TypeScript + Tailwind project"
```

---

## Task 2: Country Data Module

**Files:**
- Create: `src/data/countries.ts`

- [ ] **Step 1: Create src/data/countries.ts**

Extract the `COUNTRIES` array and `NUMERIC_TO_CODE` mapping from `index.html.old` (lines 386–630) and add TypeScript types.

```ts
export interface Country {
  code: string;
  name: string;
  tier: number;
}

export const COUNTRIES: Country[] = [
  // Tier 1
  { code: 'ar', name: 'Argentina', tier: 1 },
  { code: 'au', name: 'Australia', tier: 1 },
  { code: 'br', name: 'Brazil', tier: 1 },
  { code: 'ca', name: 'Canada', tier: 1 },
  { code: 'ch', name: 'Switzerland', tier: 1 },
  { code: 'cn', name: 'China', tier: 1 },
  { code: 'cu', name: 'Cuba', tier: 1 },
  { code: 'de', name: 'Germany', tier: 1 },
  { code: 'dk', name: 'Denmark', tier: 1 },
  { code: 'fi', name: 'Finland', tier: 1 },
  { code: 'fr', name: 'France', tier: 1 },
  { code: 'gb', name: 'United Kingdom', tier: 1 },
  { code: 'gr', name: 'Greece', tier: 1 },
  { code: 'il', name: 'Israel', tier: 1 },
  { code: 'in', name: 'India', tier: 1 },
  { code: 'is', name: 'Iceland', tier: 1 },
  { code: 'it', name: 'Italy', tier: 1 },
  { code: 'jm', name: 'Jamaica', tier: 1 },
  { code: 'jp', name: 'Japan', tier: 1 },
  { code: 'kr', name: 'South Korea', tier: 1 },
  { code: 'mx', name: 'Mexico', tier: 1 },
  { code: 'no', name: 'Norway', tier: 1 },
  { code: 'np', name: 'Nepal', tier: 1 },
  { code: 'nz', name: 'New Zealand', tier: 1 },
  { code: 'pk', name: 'Pakistan', tier: 1 },
  { code: 'sa', name: 'Saudi Arabia', tier: 1 },
  { code: 'se', name: 'Sweden', tier: 1 },
  { code: 'tr', name: 'Turkey', tier: 1 },
  { code: 'us', name: 'United States', tier: 1 },
  { code: 'za', name: 'South Africa', tier: 1 },

  // Tier 2
  { code: 'ae', name: 'United Arab Emirates', tier: 2 },
  { code: 'af', name: 'Afghanistan', tier: 2 },
  { code: 'at', name: 'Austria', tier: 2 },
  { code: 'bd', name: 'Bangladesh', tier: 2 },
  { code: 'be', name: 'Belgium', tier: 2 },
  { code: 'bg', name: 'Bulgaria', tier: 2 },
  { code: 'bh', name: 'Bahrain', tier: 2 },
  { code: 'bo', name: 'Bolivia', tier: 2 },
  { code: 'cl', name: 'Chile', tier: 2 },
  { code: 'co', name: 'Colombia', tier: 2 },
  { code: 'cr', name: 'Costa Rica', tier: 2 },
  { code: 'cz', name: 'Czech Republic', tier: 2 },
  { code: 'do', name: 'Dominican Republic', tier: 2 },
  { code: 'dz', name: 'Algeria', tier: 2 },
  { code: 'ec', name: 'Ecuador', tier: 2 },
  { code: 'eg', name: 'Egypt', tier: 2 },
  { code: 'es', name: 'Spain', tier: 2 },
  { code: 'et', name: 'Ethiopia', tier: 2 },
  { code: 'gh', name: 'Ghana', tier: 2 },
  { code: 'gt', name: 'Guatemala', tier: 2 },
  { code: 'hr', name: 'Croatia', tier: 2 },
  { code: 'ht', name: 'Haiti', tier: 2 },
  { code: 'hu', name: 'Hungary', tier: 2 },
  { code: 'id', name: 'Indonesia', tier: 2 },
  { code: 'ie', name: 'Ireland', tier: 2 },
  { code: 'iq', name: 'Iraq', tier: 2 },
  { code: 'ir', name: 'Iran', tier: 2 },
  { code: 'jo', name: 'Jordan', tier: 2 },
  { code: 'ke', name: 'Kenya', tier: 2 },
  { code: 'kh', name: 'Cambodia', tier: 2 },
  { code: 'kp', name: 'North Korea', tier: 2 },
  { code: 'kw', name: 'Kuwait', tier: 2 },
  { code: 'la', name: 'Laos', tier: 2 },
  { code: 'lb', name: 'Lebanon', tier: 2 },
  { code: 'lk', name: 'Sri Lanka', tier: 2 },
  { code: 'ly', name: 'Libya', tier: 2 },
  { code: 'ma', name: 'Morocco', tier: 2 },
  { code: 'mm', name: 'Myanmar', tier: 2 },
  { code: 'mn', name: 'Mongolia', tier: 2 },
  { code: 'my', name: 'Malaysia', tier: 2 },
  { code: 'ng', name: 'Nigeria', tier: 2 },
  { code: 'ni', name: 'Nicaragua', tier: 2 },
  { code: 'nl', name: 'Netherlands', tier: 2 },
  { code: 'om', name: 'Oman', tier: 2 },
  { code: 'pa', name: 'Panama', tier: 2 },
  { code: 'pe', name: 'Peru', tier: 2 },
  { code: 'ph', name: 'Philippines', tier: 2 },
  { code: 'pl', name: 'Poland', tier: 2 },
  { code: 'ps', name: 'Palestine', tier: 2 },
  { code: 'pt', name: 'Portugal', tier: 2 },
  { code: 'py', name: 'Paraguay', tier: 2 },
  { code: 'qa', name: 'Qatar', tier: 2 },
  { code: 'ro', name: 'Romania', tier: 2 },
  { code: 'rs', name: 'Serbia', tier: 2 },
  { code: 'ru', name: 'Russia', tier: 2 },
  { code: 'sg', name: 'Singapore', tier: 2 },
  { code: 'sv', name: 'El Salvador', tier: 2 },
  { code: 'sy', name: 'Syria', tier: 2 },
  { code: 'th', name: 'Thailand', tier: 2 },
  { code: 'tn', name: 'Tunisia', tier: 2 },
  { code: 'tt', name: 'Trinidad and Tobago', tier: 2 },
  { code: 'tz', name: 'Tanzania', tier: 2 },
  { code: 'ua', name: 'Ukraine', tier: 2 },
  { code: 'uy', name: 'Uruguay', tier: 2 },
  { code: 've', name: 'Venezuela', tier: 2 },
  { code: 'vn', name: 'Vietnam', tier: 2 },
  { code: 'ye', name: 'Yemen', tier: 2 },

  // Tier 3
  { code: 'ad', name: 'Andorra', tier: 3 },
  { code: 'ag', name: 'Antigua and Barbuda', tier: 3 },
  { code: 'al', name: 'Albania', tier: 3 },
  { code: 'am', name: 'Armenia', tier: 3 },
  { code: 'ao', name: 'Angola', tier: 3 },
  { code: 'az', name: 'Azerbaijan', tier: 3 },
  { code: 'ba', name: 'Bosnia and Herzegovina', tier: 3 },
  { code: 'bb', name: 'Barbados', tier: 3 },
  { code: 'bf', name: 'Burkina Faso', tier: 3 },
  { code: 'bi', name: 'Burundi', tier: 3 },
  { code: 'bj', name: 'Benin', tier: 3 },
  { code: 'bn', name: 'Brunei', tier: 3 },
  { code: 'bs', name: 'Bahamas', tier: 3 },
  { code: 'bt', name: 'Bhutan', tier: 3 },
  { code: 'bw', name: 'Botswana', tier: 3 },
  { code: 'by', name: 'Belarus', tier: 3 },
  { code: 'bz', name: 'Belize', tier: 3 },
  { code: 'cd', name: 'Democratic Republic of the Congo', tier: 3 },
  { code: 'cf', name: 'Central African Republic', tier: 3 },
  { code: 'cg', name: 'Republic of the Congo', tier: 3 },
  { code: 'ci', name: 'Ivory Coast', tier: 3 },
  { code: 'cm', name: 'Cameroon', tier: 3 },
  { code: 'cv', name: 'Cape Verde', tier: 3 },
  { code: 'cy', name: 'Cyprus', tier: 3 },
  { code: 'dj', name: 'Djibouti', tier: 3 },
  { code: 'dm', name: 'Dominica', tier: 3 },
  { code: 'ee', name: 'Estonia', tier: 3 },
  { code: 'er', name: 'Eritrea', tier: 3 },
  { code: 'fj', name: 'Fiji', tier: 3 },
  { code: 'fm', name: 'Micronesia', tier: 3 },
  { code: 'ga', name: 'Gabon', tier: 3 },
  { code: 'gd', name: 'Grenada', tier: 3 },
  { code: 'ge', name: 'Georgia', tier: 3 },
  { code: 'gm', name: 'Gambia', tier: 3 },
  { code: 'gn', name: 'Guinea', tier: 3 },
  { code: 'gq', name: 'Equatorial Guinea', tier: 3 },
  { code: 'gw', name: 'Guinea-Bissau', tier: 3 },
  { code: 'gy', name: 'Guyana', tier: 3 },
  { code: 'hn', name: 'Honduras', tier: 3 },
  { code: 'kg', name: 'Kyrgyzstan', tier: 3 },
  { code: 'ki', name: 'Kiribati', tier: 3 },
  { code: 'km', name: 'Comoros', tier: 3 },
  { code: 'kn', name: 'Saint Kitts and Nevis', tier: 3 },
  { code: 'kz', name: 'Kazakhstan', tier: 3 },
  { code: 'lc', name: 'Saint Lucia', tier: 3 },
  { code: 'li', name: 'Liechtenstein', tier: 3 },
  { code: 'lr', name: 'Liberia', tier: 3 },
  { code: 'ls', name: 'Lesotho', tier: 3 },
  { code: 'lt', name: 'Lithuania', tier: 3 },
  { code: 'lu', name: 'Luxembourg', tier: 3 },
  { code: 'lv', name: 'Latvia', tier: 3 },
  { code: 'mc', name: 'Monaco', tier: 3 },
  { code: 'md', name: 'Moldova', tier: 3 },
  { code: 'me', name: 'Montenegro', tier: 3 },
  { code: 'mg', name: 'Madagascar', tier: 3 },
  { code: 'mh', name: 'Marshall Islands', tier: 3 },
  { code: 'mk', name: 'North Macedonia', tier: 3 },
  { code: 'ml', name: 'Mali', tier: 3 },
  { code: 'mr', name: 'Mauritania', tier: 3 },
  { code: 'mt', name: 'Malta', tier: 3 },
  { code: 'mu', name: 'Mauritius', tier: 3 },
  { code: 'mv', name: 'Maldives', tier: 3 },
  { code: 'mw', name: 'Malawi', tier: 3 },
  { code: 'mz', name: 'Mozambique', tier: 3 },
  { code: 'na', name: 'Namibia', tier: 3 },
  { code: 'ne', name: 'Niger', tier: 3 },
  { code: 'nr', name: 'Nauru', tier: 3 },
  { code: 'pg', name: 'Papua New Guinea', tier: 3 },
  { code: 'pw', name: 'Palau', tier: 3 },
  { code: 'rw', name: 'Rwanda', tier: 3 },
  { code: 'sb', name: 'Solomon Islands', tier: 3 },
  { code: 'sc', name: 'Seychelles', tier: 3 },
  { code: 'sd', name: 'Sudan', tier: 3 },
  { code: 'si', name: 'Slovenia', tier: 3 },
  { code: 'sk', name: 'Slovakia', tier: 3 },
  { code: 'sl', name: 'Sierra Leone', tier: 3 },
  { code: 'sm', name: 'San Marino', tier: 3 },
  { code: 'sn', name: 'Senegal', tier: 3 },
  { code: 'so', name: 'Somalia', tier: 3 },
  { code: 'sr', name: 'Suriname', tier: 3 },
  { code: 'ss', name: 'South Sudan', tier: 3 },
  { code: 'st', name: 'Sao Tome and Principe', tier: 3 },
  { code: 'sz', name: 'Eswatini', tier: 3 },
  { code: 'td', name: 'Chad', tier: 3 },
  { code: 'tg', name: 'Togo', tier: 3 },
  { code: 'tj', name: 'Tajikistan', tier: 3 },
  { code: 'tl', name: 'Timor-Leste', tier: 3 },
  { code: 'tm', name: 'Turkmenistan', tier: 3 },
  { code: 'to', name: 'Tonga', tier: 3 },
  { code: 'tv', name: 'Tuvalu', tier: 3 },
  { code: 'ug', name: 'Uganda', tier: 3 },
  { code: 'uz', name: 'Uzbekistan', tier: 3 },
  { code: 'va', name: 'Vatican City', tier: 3 },
  { code: 'vc', name: 'Saint Vincent and the Grenadines', tier: 3 },
  { code: 'ws', name: 'Samoa', tier: 3 },
  { code: 'xk', name: 'Kosovo', tier: 3 },
  { code: 'zm', name: 'Zambia', tier: 3 },
  { code: 'zw', name: 'Zimbabwe', tier: 3 },
];

export const NUMERIC_TO_CODE: Record<string, string> = {
  '004': 'af', '008': 'al', '012': 'dz', '020': 'ad', '024': 'ao',
  '028': 'ag', '032': 'ar', '051': 'am', '036': 'au', '040': 'at',
  '031': 'az', '044': 'bs', '048': 'bh', '050': 'bd', '052': 'bb',
  '112': 'by', '056': 'be', '084': 'bz', '204': 'bj', '064': 'bt',
  '068': 'bo', '070': 'ba', '072': 'bw', '076': 'br', '096': 'bn',
  '100': 'bg', '854': 'bf', '108': 'bi', '132': 'cv', '116': 'kh',
  '120': 'cm', '124': 'ca', '140': 'cf', '148': 'td', '152': 'cl',
  '156': 'cn', '170': 'co', '174': 'km', '178': 'cg', '180': 'cd',
  '188': 'cr', '191': 'hr', '192': 'cu', '196': 'cy', '203': 'cz',
  '208': 'dk', '262': 'dj', '212': 'dm', '214': 'do', '218': 'ec',
  '818': 'eg', '222': 'sv', '226': 'gq', '232': 'er', '233': 'ee',
  '748': 'sz', '231': 'et', '242': 'fj', '246': 'fi', '250': 'fr',
  '266': 'ga', '270': 'gm', '268': 'ge', '276': 'de', '288': 'gh',
  '300': 'gr', '308': 'gd', '320': 'gt', '324': 'gn', '624': 'gw',
  '328': 'gy', '332': 'ht', '340': 'hn', '348': 'hu', '352': 'is',
  '356': 'in', '360': 'id', '364': 'ir', '368': 'iq', '372': 'ie',
  '376': 'il', '380': 'it', '384': 'ci', '388': 'jm', '392': 'jp',
  '400': 'jo', '398': 'kz', '404': 'ke', '296': 'ki', '408': 'kp',
  '410': 'kr', '414': 'kw', '417': 'kg', '418': 'la', '428': 'lv',
  '422': 'lb', '426': 'ls', '430': 'lr', '434': 'ly', '438': 'li',
  '440': 'lt', '442': 'lu', '450': 'mg', '454': 'mw', '458': 'my',
  '462': 'mv', '466': 'ml', '470': 'mt', '584': 'mh', '478': 'mr',
  '480': 'mu', '484': 'mx', '583': 'fm', '498': 'md', '492': 'mc',
  '496': 'mn', '499': 'me', '504': 'ma', '508': 'mz', '104': 'mm',
  '516': 'na', '520': 'nr', '524': 'np', '528': 'nl', '554': 'nz',
  '558': 'ni', '562': 'ne', '566': 'ng', '807': 'mk', '578': 'no',
  '512': 'om', '586': 'pk', '585': 'pw', '275': 'ps', '591': 'pa',
  '598': 'pg', '600': 'py', '604': 'pe', '608': 'ph', '616': 'pl',
  '620': 'pt', '634': 'qa', '642': 'ro', '643': 'ru', '646': 'rw',
  '659': 'kn', '662': 'lc', '670': 'vc', '882': 'ws', '674': 'sm',
  '678': 'st', '682': 'sa', '686': 'sn', '688': 'rs', '690': 'sc',
  '694': 'sl', '702': 'sg', '703': 'sk', '705': 'si', '090': 'sb',
  '706': 'so', '710': 'za', '728': 'ss', '724': 'es', '144': 'lk',
  '729': 'sd', '740': 'sr', '752': 'se', '756': 'ch', '760': 'sy',
  '762': 'tj', '834': 'tz', '764': 'th', '626': 'tl', '768': 'tg',
  '776': 'to', '780': 'tt', '788': 'tn', '792': 'tr', '795': 'tm',
  '798': 'tv', '800': 'ug', '804': 'ua', '784': 'ae', '826': 'gb',
  '840': 'us', '858': 'uy', '860': 'uz', '336': 'va', '862': 've',
  '704': 'vn', '887': 'ye', '894': 'zm', '716': 'zw', '-99': 'xk',
};

export const TOTAL_FLAGS = COUNTRIES.length;
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/data/countries.ts
git commit -m "feat: extract country data module with TypeScript types"
```

---

## Task 3: Game Logic with TDD

**Files:**
- Create: `src/tests/game.test.ts`, `src/game/logic.ts`

- [ ] **Step 1: Write failing tests**

Create `src/tests/game.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { getAvailableFlags, generateOptions, getUnlockedTiers } from '../game/logic'
import { COUNTRIES } from '../data/countries'

describe('getAvailableFlags', () => {
  it('excludes conquered flags from results', () => {
    const conquered = new Set(['jp', 'br']);
    const avail = getAvailableFlags(conquered, [1]);
    expect(avail.length).toBe(28);
    expect(avail.find(f => f.code === 'jp')).toBeUndefined();
  });

  it('filters by unlocked tiers only', () => {
    const avail = getAvailableFlags(new Set(), [1]);
    expect(avail.every(f => f.tier === 1)).toBe(true);
  });

  it('combines multiple unlocked tiers', () => {
    const tier1Count = COUNTRIES.filter(c => c.tier === 1).length;
    const tier2Count = COUNTRIES.filter(c => c.tier === 2).length;
    const avail = getAvailableFlags(new Set(), [1, 2]);
    expect(avail.length).toBe(tier1Count + tier2Count);
  });
});

describe('generateOptions', () => {
  it('returns 4 unique options including the correct answer', () => {
    const flag = COUNTRIES.find(c => c.code === 'jp')!;
    const pool = COUNTRIES.filter(c => c.tier === 1);
    const opts = generateOptions(flag, pool);
    expect(opts.length).toBe(4);
    expect(opts.some(o => o.code === 'jp')).toBe(true);
    const uniqueCodes = new Set(opts.map(o => o.code));
    expect(uniqueCodes.size).toBe(4);
  });

  it('draws distractors from the provided pool', () => {
    const flag = COUNTRIES.find(c => c.code === 'jp')!;
    const pool = COUNTRIES.filter(c => c.tier === 1);
    const opts = generateOptions(flag, pool);
    expect(opts.filter(o => o.tier === 1).length).toBeGreaterThanOrEqual(3);
  });
});

describe('getUnlockedTiers', () => {
  it('starts with only tier 1', () => {
    expect(getUnlockedTiers(new Set())).toEqual([1]);
  });

  it('does not unlock tier 2 below 70% threshold', () => {
    const t1Flags = COUNTRIES.filter(c => c.tier === 1);
    const needed = Math.ceil(t1Flags.length * 0.7);
    const fewConquered = new Set(t1Flags.slice(0, needed - 1).map(c => c.code));
    expect(getUnlockedTiers(fewConquered)).toEqual([1]);
  });

  it('unlocks tier 2 at 70% of tier 1 conquered', () => {
    const t1Flags = COUNTRIES.filter(c => c.tier === 1);
    const needed = Math.ceil(t1Flags.length * 0.7);
    const enoughConquered = new Set(t1Flags.slice(0, needed).map(c => c.code));
    expect(getUnlockedTiers(enoughConquered)).toEqual([1, 2]);
  });
});
```

- [ ] **Step 2: Run tests — verify they fail**

```bash
npm run test
```

Expected: FAIL — `Cannot find module '../game/logic'`.

- [ ] **Step 3: Implement game logic**

Create `src/game/logic.ts`:

```ts
import { COUNTRIES, type Country } from '../data/countries';

export function getAvailableFlags(conqueredSet: Set<string>, unlockedTiers: number[]): Country[] {
  return COUNTRIES.filter(
    c => unlockedTiers.includes(c.tier) && !conqueredSet.has(c.code)
  );
}

export function generateOptions(correctFlag: Country, pool: Country[]): Country[] {
  const distractors = pool
    .filter(c => c.code !== correctFlag.code)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const options = [correctFlag, ...distractors];
  return options.sort(() => Math.random() - 0.5);
}

export function getUnlockedTiers(conqueredSet: Set<string>): number[] {
  const tiers = [1];
  const tier1Flags = COUNTRIES.filter(c => c.tier === 1);
  const tier1Conquered = tier1Flags.filter(c => conqueredSet.has(c.code)).length;
  if (tier1Conquered >= Math.ceil(tier1Flags.length * 0.7)) {
    tiers.push(2);
    const tier2Flags = COUNTRIES.filter(c => c.tier === 2);
    const tier2Conquered = tier2Flags.filter(c => conqueredSet.has(c.code)).length;
    if (tier2Conquered >= Math.ceil(tier2Flags.length * 0.7)) {
      tiers.push(3);
    }
  }
  return tiers;
}
```

- [ ] **Step 4: Run tests — verify they pass**

```bash
npm run test
```

Expected: all 7 tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/game/logic.ts src/tests/game.test.ts
git commit -m "feat: extract game logic with Vitest tests"
```

---

## Task 4: Persistence Module

**Files:**
- Create: `src/game/persistence.ts`

- [ ] **Step 1: Create src/game/persistence.ts**

```ts
const STORAGE_KEY = 'flag-explorer-state';

export function saveState(conquered: string[], currentFlagCode: string | null): void {
  try {
    const data = {
      conquered,
      currentFlagCode,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Save failed:', e);
  }
}

export function loadState(): string[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.conquered)) return null;
    return data.conquered;
  } catch (e) {
    console.warn('Load failed, starting fresh:', e);
    return null;
  }
}

export function clearState(): void {
  localStorage.removeItem(STORAGE_KEY);
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/game/persistence.ts
git commit -m "feat: extract localStorage persistence module"
```

---

## Task 5: Map Utilities

**Files:**
- Create: `src/map/topojson.ts`, `src/map/projection.ts`

- [ ] **Step 1: Create src/map/topojson.ts**

```ts
export interface TopoJSON {
  transform: {
    scale: [number, number];
    translate: [number, number];
  };
  arcs: number[][][];
  objects: {
    countries: {
      geometries: Array<{
        id: string;
        type: string;
        arcs: number[][] | number[][][];
      }>;
    };
  };
}

export interface DecodedFeature {
  id: string;
  type: string;
  coordinates: number[][][] | number[][][][];
}

export function decodeTopology(topo: TopoJSON): DecodedFeature[] {
  const { scale, translate } = topo.transform;

  const arcs = topo.arcs.map(arc => {
    let x = 0, y = 0;
    return arc.map(([dx, dy]) => {
      x += dx;
      y += dy;
      return [x * scale[0] + translate[0], y * scale[1] + translate[1]];
    });
  });

  function arcCoords(idx: number): number[][] {
    if (idx >= 0) return arcs[idx];
    return [...arcs[~idx]].reverse();
  }

  function ring(indices: number[]): number[][] {
    const coords: number[][] = [];
    indices.forEach(idx => {
      const c = arcCoords(idx);
      coords.push(...(coords.length ? c.slice(1) : c));
    });
    return coords;
  }

  const geoms = topo.objects.countries.geometries;
  return geoms.map(g => {
    let coordinates: number[][][] | number[][][][];
    if (g.type === 'Polygon') {
      coordinates = (g.arcs as number[][]).map(ring);
    } else if (g.type === 'MultiPolygon') {
      coordinates = (g.arcs as number[][][]).map(poly => poly.map(ring));
    } else {
      coordinates = [];
    }
    return { id: g.id, type: g.type, coordinates };
  });
}
```

- [ ] **Step 2: Create src/map/projection.ts**

```ts
export function projectMercator(lon: number, lat: number, w: number, h: number): [number, number] {
  const clampedLat = Math.max(-85, Math.min(85, lat));
  const x = (lon + 180) * (w / 360);
  const latRad = clampedLat * Math.PI / 180;
  const y = (h / 2) - (w * Math.log(Math.tan(Math.PI / 4 + latRad / 2)) / (2 * Math.PI));
  return [x, y];
}

export function coordsToSvgPath(ring: number[][], w: number, h: number): string {
  const segments: string[][] = [];
  let current: string[] = [];
  let prevLon: number | null = null;

  for (let i = 0; i < ring.length; i++) {
    const [lon, lat] = ring[i];
    const [x, y] = projectMercator(lon, lat, w, h);

    if (prevLon !== null && Math.abs(lon - prevLon) > 180) {
      if (current.length > 0) segments.push(current);
      current = [];
    }
    current.push(`${current.length === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    prevLon = lon;
  }
  if (current.length > 0) segments.push(current);

  return segments.map(s => s.join('') + 'Z').join(' ');
}
```

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add src/map/topojson.ts src/map/projection.ts
git commit -m "feat: extract TopoJSON decoder and mercator projection"
```

---

## Task 6: Game State Hook

**Files:**
- Create: `src/game/state.ts`

- [ ] **Step 1: Create src/game/state.ts**

```ts
import { useReducer, useEffect } from 'react';
import { COUNTRIES, type Country } from '../data/countries';
import { getAvailableFlags, generateOptions, getUnlockedTiers } from './logic';
import { saveState, loadState, clearState } from './persistence';

export interface GameState {
  conquered: string[];
  currentFlag: Country | null;
  currentOptions: Country[];
  unlockedTiers: number[];
}

type GameAction =
  | { type: 'SET_NEXT_FLAG'; flag: Country; options: Country[] }
  | { type: 'ANSWER_CORRECT' }
  | { type: 'COMPLETE' }
  | { type: 'RESET'; flag: Country; options: Country[] };

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_NEXT_FLAG':
      return {
        ...state,
        currentFlag: action.flag,
        currentOptions: action.options,
      };
    case 'ANSWER_CORRECT': {
      const conquered = [...state.conquered, state.currentFlag!.code];
      return {
        ...state,
        conquered,
        unlockedTiers: getUnlockedTiers(new Set(conquered)),
      };
    }
    case 'COMPLETE':
      return { ...state, currentFlag: null, currentOptions: [] };
    case 'RESET':
      return {
        conquered: [],
        currentFlag: action.flag,
        currentOptions: action.options,
        unlockedTiers: [1],
      };
  }
}

function pickNextFlag(conquered: string[], unlockedTiers: number[]): { flag: Country; options: Country[] } | null {
  const conqueredSet = new Set(conquered);
  let available = getAvailableFlags(conqueredSet, unlockedTiers);

  if (available.length === 0) {
    const newTiers = getUnlockedTiers(conqueredSet);
    available = getAvailableFlags(conqueredSet, newTiers);
    if (available.length === 0) return null;
  }

  const flag = available[Math.floor(Math.random() * available.length)];
  const pool = COUNTRIES.filter(c => unlockedTiers.includes(c.tier));
  const options = generateOptions(flag, pool);
  return { flag, options };
}

function getInitialState(): GameState {
  const saved = loadState();
  const conquered = saved ?? [];
  const conqueredSet = new Set(conquered);
  const unlockedTiers = getUnlockedTiers(conqueredSet);

  const next = pickNextFlag(conquered, unlockedTiers);
  if (!next) {
    return { conquered, currentFlag: null, currentOptions: [], unlockedTiers };
  }

  return {
    conquered,
    currentFlag: next.flag,
    currentOptions: next.options,
    unlockedTiers,
  };
}

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, null, getInitialState);

  useEffect(() => {
    if (state.conquered.length > 0) {
      saveState(state.conquered, state.currentFlag?.code ?? null);
    }
  }, [state.conquered, state.currentFlag]);

  function loadNextFlag(): boolean {
    const next = pickNextFlag(state.conquered, state.unlockedTiers);
    if (!next) {
      dispatch({ type: 'COMPLETE' });
      return false;
    }
    dispatch({ type: 'SET_NEXT_FLAG', flag: next.flag, options: next.options });
    return true;
  }

  function answerCorrect(): { tierUnlocked: string | null } {
    const previousLength = state.unlockedTiers.length;
    const newConquered = [...state.conquered, state.currentFlag!.code];
    const newTiers = getUnlockedTiers(new Set(newConquered));

    dispatch({ type: 'ANSWER_CORRECT' });

    if (newTiers.length > previousLength) {
      const tierNames: Record<number, string> = { 2: 'Medium', 3: 'Expert' };
      return { tierUnlocked: tierNames[newTiers[newTiers.length - 1]] ?? null };
    }
    return { tierUnlocked: null };
  }

  function reset(): void {
    clearState();
    const unlockedTiers = [1];
    const next = pickNextFlag([], unlockedTiers);
    if (next) {
      dispatch({ type: 'RESET', flag: next.flag, options: next.options });
    }
  }

  return { state, loadNextFlag, answerCorrect, reset };
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/game/state.ts
git commit -m "feat: add useGameState hook with reducer and persistence"
```

---

## Task 7: Leaf Components

**Files:**
- Create: `src/components/Completion.tsx`, `src/components/Header.tsx`, `src/components/OptionButton.tsx`, `src/components/ResetDialog.tsx`, `src/components/Confetti.tsx`

- [ ] **Step 1: Create src/components/Completion.tsx**

```tsx
export default function Completion() {
  return (
    <div className="text-center py-8">
      <h2 className="text-[28px] font-extrabold mb-3">You learned all the flags!</h2>
      <p>Amazing job! You conquered every country.</p>
    </div>
  );
}
```

- [ ] **Step 2: Create src/components/Header.tsx**

```tsx
interface HeaderProps {
  conqueredCount: number;
  totalFlags: number;
  onShowMap: () => void;
  onShowSettings: () => void;
}

export default function Header({ conqueredCount, totalFlags, onShowMap, onShowSettings }: HeaderProps) {
  return (
    <div className="w-full flex justify-between items-center py-2 mb-3">
      <div className="text-sm font-bold text-gray-400">
        {conqueredCount} / {totalFlags}
      </div>
      <div>
        <button
          onClick={onShowMap}
          aria-label="Show map"
          className="bg-transparent border-none text-[22px] cursor-pointer px-2 py-1 rounded-lg transition-colors hover:bg-black/5"
        >
          🗺️
        </button>
        <button
          onClick={onShowSettings}
          aria-label="Settings"
          className="bg-transparent border-none text-[22px] cursor-pointer px-2 py-1 rounded-lg transition-colors hover:bg-black/5"
        >
          ⚙️
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Create src/components/OptionButton.tsx**

```tsx
interface OptionButtonProps {
  name: string;
  state: 'default' | 'correct' | 'wrong';
  disabled: boolean;
  onClick: () => void;
}

export default function OptionButton({ name, state, disabled, onClick }: OptionButtonProps) {
  const base = 'w-full py-3.5 px-[18px] sm:py-[18px] sm:px-6 font-sans text-lg sm:text-xl font-bold border-[3px] rounded-[14px] cursor-pointer transition-transform duration-100';

  const stateClasses = {
    default: 'bg-white text-gray-800 border-sand hover:bg-[#f5f0e6] hover:scale-[1.02] active:scale-[0.98]',
    correct: 'bg-correct text-correct-text border-correct-border',
    wrong: 'bg-wrong border-wrong-border animate-shake',
  };

  const disabledClass = disabled ? 'cursor-default opacity-50' : '';

  return (
    <button
      className={`${base} ${stateClasses[state]} ${disabledClass}`}
      disabled={disabled}
      onClick={onClick}
    >
      {name}
    </button>
  );
}
```

- [ ] **Step 4: Create src/components/ResetDialog.tsx**

```tsx
interface ResetDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ResetDialog({ onConfirm, onCancel }: ResetDialogProps) {
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[300]">
      <div className="bg-white rounded-2xl p-8 text-center max-w-[320px] shadow-[0_8px_30px_rgba(0,0,0,0.15)]">
        <p className="text-lg font-bold mb-6 text-gray-800">
          Are you sure you want to reset all progress?
        </p>
        <button
          onClick={onConfirm}
          className="font-sans text-base font-bold py-3 px-6 border-none rounded-[10px] cursor-pointer mx-1.5 bg-wrong-border text-white"
        >
          Yes, Reset
        </button>
        <button
          onClick={onCancel}
          className="font-sans text-base font-bold py-3 px-6 border-none rounded-[10px] cursor-pointer mx-1.5 bg-sand text-gray-800"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Create src/components/Confetti.tsx**

```tsx
import { useState, useEffect } from 'react';

interface ConfettiPiece {
  id: number;
  color: string;
  left: number;
  top: number;
  x: number;
  y: number;
  r: number;
  delay: number;
}

const COLORS = ['#f5a623', '#2eaadc', '#7ed321', '#d0021b', '#9013fe', '#f8e71c'];

export default function Confetti({ trigger }: { trigger: number }) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (trigger === 0) return;
    const newPieces: ConfettiPiece[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      left: 40 + Math.random() * 20,
      top: 30 + Math.random() * 10,
      x: (Math.random() - 0.5) * 500,
      y: -200 + Math.random() * 500,
      r: Math.random() * 1080,
      delay: Math.random() * 0.3,
    }));
    setPieces(newPieces);
    const timer = setTimeout(() => setPieces([]), 1600);
    return () => clearTimeout(timer);
  }, [trigger]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[200]">
      {pieces.map(p => (
        <div
          key={p.id}
          className="absolute w-2.5 h-2.5 rounded-sm animate-confetti-fall"
          style={{
            background: p.color,
            left: `${p.left}%`,
            top: `${p.top}%`,
            '--x': `${p.x}px`,
            '--y': `${p.y}px`,
            '--r': `${p.r}deg`,
            animationDelay: `${p.delay}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
```

- [ ] **Step 6: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 7: Commit**

```bash
git add src/components/Completion.tsx src/components/Header.tsx src/components/OptionButton.tsx src/components/ResetDialog.tsx src/components/Confetti.tsx
git commit -m "feat: add leaf components (Header, OptionButton, Confetti, ResetDialog, Completion)"
```

---

## Task 8: Quiz Component

**Files:**
- Create: `src/components/Quiz.tsx`

- [ ] **Step 1: Create src/components/Quiz.tsx**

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
    <div className="w-full flex flex-col items-center gap-6">
      <div className="w-full aspect-[4/3] max-h-[40vh] flex justify-center items-center bg-sand rounded-2xl overflow-hidden p-4">
        <img
          src={`https://flagcdn.com/w640/${currentFlag.code}.png`}
          alt="Guess this flag"
          className="max-w-full max-h-full block rounded-sm shadow-[0_2px_12px_rgba(0,0,0,0.15)]"
        />
      </div>
      <div className="w-full flex flex-col gap-3">
        {currentOptions.map(option => (
          <OptionButton
            key={option.code}
            name={option.name}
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

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/Quiz.tsx
git commit -m "feat: add Quiz component with flag display and answer handling"
```

---

## Task 9: Map Components

**Files:**
- Create: `src/components/WorldMap.tsx`, `src/components/MapOverlay.tsx`

- [ ] **Step 1: Create src/components/WorldMap.tsx**

```tsx
import { useMemo } from 'react';
import { NUMERIC_TO_CODE } from '../data/countries';
import type { DecodedFeature } from '../map/topojson';
import { coordsToSvgPath } from '../map/projection';

interface WorldMapProps {
  features: DecodedFeature[];
  conqueredSet: Set<string>;
  justConqueredCode: string | null;
}

interface MapPath {
  code: string;
  d: string;
}

export default function WorldMap({ features, conqueredSet, justConqueredCode }: WorldMapProps) {
  const paths = useMemo(() => {
    const result: MapPath[] = [];
    const w = 960, h = 500;

    for (const f of features) {
      const code = NUMERIC_TO_CODE[f.id];
      if (!code) continue;

      const rings: number[][][] = [];
      if (f.type === 'Polygon') {
        rings.push((f.coordinates as number[][][])[0]);
      } else if (f.type === 'MultiPolygon') {
        (f.coordinates as number[][][][]).forEach(poly => rings.push(poly[0]));
      }

      const d = rings.map(r => coordsToSvgPath(r, w, h)).join(' ');
      if (!d) continue;

      result.push({ code, d });
    }
    return result;
  }, [features]);

  return (
    <svg viewBox="0 0 960 500" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      {paths.map(p => (
        <path
          key={p.code}
          d={p.d}
          className={`country-path${
            p.code === justConqueredCode ? ' just-conquered' :
            conqueredSet.has(p.code) ? ' conquered' : ''
          }`}
        />
      ))}
    </svg>
  );
}
```

- [ ] **Step 2: Create src/components/MapOverlay.tsx**

```tsx
import type { DecodedFeature } from '../map/topojson';
import WorldMap from './WorldMap';

interface MapOverlayProps {
  title: string;
  mode: 'found' | 'browse';
  features: DecodedFeature[];
  conqueredSet: Set<string>;
  justConqueredCode: string | null;
  onNextFlag: () => void;
  onClose: () => void;
}

export default function MapOverlay({
  title, mode, features, conqueredSet, justConqueredCode, onNextFlag, onClose,
}: MapOverlayProps) {
  return (
    <div className="fixed inset-0 bg-cream flex flex-col items-center p-4 z-[100]">
      <div className="w-full max-w-[900px] flex justify-between items-center mb-3">
        <h2 className="text-xl font-extrabold text-gray-800">{title}</h2>
        {mode === 'browse' && (
          <button
            onClick={onClose}
            aria-label="Close map"
            className="bg-transparent border-none text-[28px] cursor-pointer px-3 py-1 rounded-lg text-gray-500 transition-colors hover:bg-black/5"
          >
            ✕
          </button>
        )}
      </div>
      <div className="flex-1 w-full max-w-[900px] flex justify-center items-center overflow-hidden">
        <WorldMap
          features={features}
          conqueredSet={conqueredSet}
          justConqueredCode={justConqueredCode}
        />
      </div>
      {mode === 'found' && (
        <button
          onClick={onNextFlag}
          className="mt-4 py-4 px-12 font-sans text-lg sm:text-[22px] font-extrabold bg-primary text-white border-none rounded-[14px] cursor-pointer transition-all duration-100 hover:bg-primary-dark hover:scale-105"
        >
          Next Flag
        </button>
      )}
    </div>
  );
}
```

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/WorldMap.tsx src/components/MapOverlay.tsx
git commit -m "feat: add WorldMap and MapOverlay components"
```

---

## Task 10: App.tsx — Wire Everything Together

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Replace src/App.tsx with full implementation**

```tsx
import { useState, useEffect } from 'react';
import { TOTAL_FLAGS } from './data/countries';
import { useGameState } from './game/state';
import { decodeTopology, type DecodedFeature, type TopoJSON } from './map/topojson';
import Header from './components/Header';
import Quiz from './components/Quiz';
import Completion from './components/Completion';
import MapOverlay from './components/MapOverlay';
import Confetti from './components/Confetti';
import ResetDialog from './components/ResetDialog';

export default function App() {
  const { state, loadNextFlag, answerCorrect, reset } = useGameState();
  const [mapFeatures, setMapFeatures] = useState<DecodedFeature[]>([]);
  const [showMap, setShowMap] = useState(false);
  const [mapMode, setMapMode] = useState<'found' | 'browse'>('browse');
  const [mapTitle, setMapTitle] = useState('World Map');
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [justConqueredCode, setJustConqueredCode] = useState<string | null>(null);

  useEffect(() => {
    fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
      .then(r => r.json())
      .then((topo: TopoJSON) => setMapFeatures(decodeTopology(topo)))
      .catch(err => console.warn('Map load failed:', err));
  }, []);

  const conqueredSet = new Set(state.conquered);
  const isCompleted = state.currentFlag === null && state.conquered.length > 0;

  function handleCorrectAnswer() {
    const countryName = state.currentFlag!.name;
    const countryCode = state.currentFlag!.code;
    const { tierUnlocked } = answerCorrect();
    setConfettiTrigger(t => t + 1);

    let title = `${countryName} found!`;
    if (tierUnlocked) {
      title += ` — ${tierUnlocked} flags unlocked!`;
    }
    setMapTitle(title);
    setJustConqueredCode(countryCode);

    setTimeout(() => {
      setMapMode('found');
      setShowMap(true);
    }, 800);
  }

  function handleNextFlag() {
    setShowMap(false);
    setJustConqueredCode(null);
    loadNextFlag();
  }

  function handleBrowseMap() {
    setMapTitle('World Map');
    setJustConqueredCode(null);
    setMapMode('browse');
    setShowMap(true);
  }

  function handleCloseMap() {
    setShowMap(false);
  }

  function handleReset() {
    reset();
    setShowResetDialog(false);
    setShowMap(false);
    setJustConqueredCode(null);
  }

  return (
    <div className="min-h-screen bg-cream font-sans flex justify-center items-start p-2 sm:p-4">
      <div className="w-full max-w-[480px] flex flex-col items-center">
        <Header
          conqueredCount={state.conquered.length}
          totalFlags={TOTAL_FLAGS}
          onShowMap={handleBrowseMap}
          onShowSettings={() => setShowResetDialog(true)}
        />
        {isCompleted ? (
          <Completion />
        ) : state.currentFlag ? (
          <Quiz
            key={state.currentFlag.code}
            currentFlag={state.currentFlag}
            currentOptions={state.currentOptions}
            onCorrect={handleCorrectAnswer}
          />
        ) : null}
      </div>

      {showMap && (
        <MapOverlay
          title={mapTitle}
          mode={mapMode}
          features={mapFeatures}
          conqueredSet={conqueredSet}
          justConqueredCode={justConqueredCode}
          onNextFlag={handleNextFlag}
          onClose={handleCloseMap}
        />
      )}

      <Confetti trigger={confettiTrigger} />

      {showResetDialog && (
        <ResetDialog
          onConfirm={handleReset}
          onCancel={() => setShowResetDialog(false)}
        />
      )}
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Verify tests still pass**

```bash
npm run test
```

Expected: all 7 tests pass.

- [ ] **Step 4: Start dev server and verify the game works**

```bash
npm run dev
```

Verify in browser:
1. Flag displays with 4 answer buttons
2. Wrong answer shakes and disables the button
3. Correct answer shows confetti, then map overlay after 800ms
4. "Next Flag" button on map works
5. Map button in header shows browse mode
6. Settings button shows reset dialog
7. Progress counter updates
8. Page reload preserves progress (localStorage)

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx
git commit -m "feat: wire up App with game state, components, and map"
```

---

## Task 11: Verification, Cleanup, and CLAUDE.md Update

**Files:**
- Delete: `index.html.old`
- Modify: `CLAUDE.md`

- [ ] **Step 1: Run full build**

```bash
npm run build
```

Expected: successful build, output in `dist/`.

- [ ] **Step 2: Preview the built app**

```bash
npm run preview
```

Verify the production build works identically to dev.

- [ ] **Step 3: Delete old file**

```bash
rm index.html.old
```

- [ ] **Step 4: Update CLAUDE.md**

Replace the content of `CLAUDE.md` to reflect the new project structure:

```markdown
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
```

- [ ] **Step 5: Run tests one final time**

```bash
npm run test
```

Expected: all tests pass.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: remove old index.html, update CLAUDE.md for new architecture"
```
