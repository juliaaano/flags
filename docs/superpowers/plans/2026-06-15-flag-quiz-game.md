# Flag Quiz Game Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-file browser game that teaches country flags through multiple-choice questions with a progressively filling world map.

**Architecture:** One `index.html` file with embedded CSS and JS. Flag images from flagcdn.com CDN. World map rendered from TopoJSON (fetched from CDN at runtime) using an inline decoder and mercator projection. Game state persisted in localStorage.

**Tech Stack:** Vanilla HTML/CSS/JS, Google Fonts (Nunito), flagcdn.com, world-atlas TopoJSON via jsDelivr CDN.

---

### Task 1: Create index.html with HTML structure and country data

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create index.html with full HTML skeleton**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Flag Explorer</title>
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&display=swap" rel="stylesheet">
  <style>
    /* CSS added in Task 2 */
  </style>
</head>
<body>
  <div id="app">
    <div id="header">
      <div id="progress">0 / 195</div>
      <button id="mini-map-btn" title="View World Map">🗺️</button>
      <button id="settings-btn" title="Settings">⚙️</button>
    </div>

    <div id="quiz">
      <div id="flag-container">
        <img id="flag" src="" alt="Country flag">
      </div>
      <div id="options"></div>
    </div>

    <div id="map-overlay" class="hidden">
      <div id="map-header">
        <h2 id="map-title">World Map</h2>
        <button id="close-map-btn">✕</button>
      </div>
      <div id="map-container">
        <svg id="world-map" viewBox="0 0 960 500" preserveAspectRatio="xMidYMid meet"></svg>
      </div>
      <button id="next-flag-btn" class="hidden">Next Flag</button>
    </div>

    <div id="confetti-container"></div>

    <div id="reset-dialog" class="hidden">
      <div id="reset-dialog-content">
        <p>Are you sure? This will reset all progress!</p>
        <button id="reset-confirm">Yes, start over</button>
        <button id="reset-cancel">Cancel</button>
      </div>
    </div>
  </div>

  <script>
    // JS added in Tasks 3-10
  </script>
</body>
</html>
```

- [ ] **Step 2: Open in browser to verify**

Run: Open `index.html` in a browser.
Expected: Blank page loads with no console errors. The title reads "Flag Explorer".

- [ ] **Step 3: Add country data array inside the `<script>` tag**

Replace `// JS added in Tasks 3-10` with the complete country data array. Each entry has `code` (ISO alpha-2 lowercase for flagcdn.com), `name` (English display name), and `tier` (1, 2, or 3).

```js
const COUNTRIES = [
  // ===== TIER 1 (30) — Very distinctive, well-known flags =====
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
  { code: 'tr', name: 'Türkiye', tier: 1 },
  { code: 'us', name: 'United States', tier: 1 },
  { code: 'za', name: 'South Africa', tier: 1 },

  // ===== TIER 2 (65) — Moderately recognizable flags =====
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
  { code: 'cz', name: 'Czechia', tier: 2 },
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

  // ===== TIER 3 (100) — Less commonly known flags =====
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
  { code: 'cd', name: 'DR Congo', tier: 3 },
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
  { code: 'st', name: 'São Tomé and Príncipe', tier: 3 },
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
```

Note: Verify the final count matches the total used in the progress display. Adjust `TOTAL_FLAGS` if needed.

- [ ] **Step 4: Add the numeric-to-alpha2 code mapping below the country data**

This maps ISO 3166-1 numeric codes (used in the world-atlas TopoJSON) to our alpha-2 codes. Add this immediately after the `COUNTRIES` array:

```js
const NUMERIC_TO_CODE = {
  '004': 'af', '008': 'al', '010': 'aq', '012': 'dz', '016': 'as',
  '020': 'ad', '024': 'ao', '028': 'ag', '031': 'az', '032': 'ar',
  '036': 'au', '040': 'at', '044': 'bs', '048': 'bh', '050': 'bd',
  '051': 'am', '052': 'bb', '056': 'be', '060': 'bm', '064': 'bt',
  '068': 'bo', '070': 'ba', '072': 'bw', '076': 'br', '084': 'bz',
  '090': 'sb', '096': 'bn', '100': 'bg', '104': 'mm', '108': 'bi',
  '112': 'by', '116': 'kh', '120': 'cm', '124': 'ca', '132': 'cv',
  '140': 'cf', '144': 'lk', '148': 'td', '152': 'cl', '156': 'cn',
  '170': 'co', '174': 'km', '178': 'cg', '180': 'cd', '188': 'cr',
  '191': 'hr', '192': 'cu', '196': 'cy', '203': 'cz', '204': 'bj',
  '208': 'dk', '212': 'dm', '214': 'do', '218': 'ec', '222': 'sv',
  '226': 'gq', '231': 'et', '232': 'er', '233': 'ee', '242': 'fj',
  '246': 'fi', '250': 'fr', '258': 'pf', '262': 'dj', '266': 'ga',
  '268': 'ge', '270': 'gm', '275': 'ps', '276': 'de', '288': 'gh',
  '296': 'ki', '300': 'gr', '308': 'gd', '320': 'gt', '324': 'gn',
  '328': 'gy', '332': 'ht', '336': 'va', '340': 'hn', '348': 'hu',
  '352': 'is', '356': 'in', '360': 'id', '364': 'ir', '368': 'iq',
  '372': 'ie', '376': 'il', '380': 'it', '384': 'ci', '388': 'jm',
  '392': 'jp', '398': 'kz', '400': 'jo', '404': 'ke', '408': 'kp',
  '410': 'kr', '414': 'kw', '417': 'kg', '418': 'la', '422': 'lb',
  '426': 'ls', '428': 'lv', '430': 'lr', '434': 'ly', '438': 'li',
  '440': 'lt', '442': 'lu', '450': 'mg', '454': 'mw', '458': 'my',
  '462': 'mv', '466': 'ml', '470': 'mt', '478': 'mr', '480': 'mu',
  '484': 'mx', '492': 'mc', '496': 'mn', '498': 'md', '499': 'me',
  '504': 'ma', '508': 'mz', '512': 'om', '516': 'na', '520': 'nr',
  '524': 'np', '528': 'nl', '540': 'nc', '548': 'vu', '554': 'nz',
  '558': 'ni', '562': 'ne', '566': 'ng', '578': 'no', '583': 'fm',
  '584': 'mh', '585': 'pw', '586': 'pk', '591': 'pa', '598': 'pg',
  '600': 'py', '604': 'pe', '608': 'ph', '616': 'pl', '620': 'pt',
  '624': 'gw', '626': 'tl', '634': 'qa', '642': 'ro', '643': 'ru',
  '646': 'rw', '659': 'kn', '662': 'lc', '670': 'vc', '674': 'sm',
  '678': 'st', '682': 'sa', '686': 'sn', '688': 'rs', '690': 'sc',
  '694': 'sl', '702': 'sg', '703': 'sk', '704': 'vn', '705': 'si',
  '706': 'so', '710': 'za', '716': 'zw', '724': 'es', '728': 'ss',
  '729': 'sd', '740': 'sr', '748': 'sz', '752': 'se', '756': 'ch',
  '760': 'sy', '762': 'tj', '764': 'th', '768': 'tg', '776': 'to',
  '780': 'tt', '784': 'ae', '788': 'tn', '792': 'tr', '795': 'tm',
  '798': 'tv', '800': 'ug', '804': 'ua', '807': 'mk', '818': 'eg',
  '826': 'gb', '834': 'tz', '840': 'us', '854': 'bf', '858': 'uy',
  '860': 'uz', '862': 've', '882': 'ws', '887': 'ye', '894': 'zm',
  '-99': 'xk',
};
```

- [ ] **Step 5: Add total count constant and verify in browser**

Add this line after the mapping:

```js
const TOTAL_FLAGS = COUNTRIES.length;
```

Open `index.html` in a browser. Open the console and run:
```
COUNTRIES.length
```
Expected: A number close to 195 (exact count depends on final deduplication). Also verify `Object.keys(NUMERIC_TO_CODE).length` returns a reasonable number (~190+).

- [ ] **Step 6: Commit**

```bash
git add index.html
git commit -m "feat: create index.html with HTML skeleton and country data"
```

---

### Task 2: CSS layout and styling

**Files:**
- Modify: `index.html` (replace the `<style>` block)

- [ ] **Step 1: Replace the empty `<style>` block with complete CSS**

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Nunito', sans-serif;
  background: #fdf6e3;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 16px;
}

#app {
  width: 100%;
  max-width: 480px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

#header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  margin-bottom: 12px;
}

#progress {
  font-size: 14px;
  font-weight: 700;
  color: #888;
}

#mini-map-btn, #settings-btn {
  background: none;
  border: none;
  font-size: 22px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 8px;
  transition: background 0.2s;
}

#mini-map-btn:hover, #settings-btn:hover {
  background: rgba(0,0,0,0.05);
}

#quiz {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

#flag-container {
  width: 100%;
  aspect-ratio: 4/3;
  max-height: 40vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  overflow: hidden;
  padding: 16px;
}

#flag {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 4px;
}

#options {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.option-btn {
  width: 100%;
  padding: 18px 24px;
  font-family: 'Nunito', sans-serif;
  font-size: 20px;
  font-weight: 700;
  border: 3px solid #e0d8c8;
  border-radius: 14px;
  background: #fff;
  color: #333;
  cursor: pointer;
  transition: transform 0.1s, background 0.2s, border-color 0.2s;
  -webkit-tap-highlight-color: transparent;
}

.option-btn:hover:not(:disabled) {
  background: #f5f0e6;
  transform: scale(1.02);
}

.option-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.option-btn:disabled {
  cursor: default;
  opacity: 0.5;
}

.option-btn.correct {
  background: #d4edda;
  border-color: #28a745;
  color: #155724;
}

.option-btn.wrong {
  background: #fce4e4;
  border-color: #dc3545;
  animation: shake 0.5s ease-in-out;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-6px); }
  40% { transform: translateX(6px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
}

/* Map overlay */
#map-overlay {
  position: fixed;
  inset: 0;
  background: rgba(253, 246, 227, 0.97);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  z-index: 100;
  opacity: 1;
  transition: opacity 0.3s ease;
}

#map-overlay.hidden {
  display: none;
}

#map-header {
  width: 100%;
  max-width: 900px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

#map-title {
  font-size: 20px;
  font-weight: 800;
  color: #333;
}

#close-map-btn {
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  padding: 4px 12px;
  border-radius: 8px;
  color: #666;
  transition: background 0.2s;
}

#close-map-btn:hover {
  background: rgba(0,0,0,0.05);
}

#map-container {
  flex: 1;
  width: 100%;
  max-width: 900px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

#world-map {
  width: 100%;
  height: 100%;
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

@keyframes pulse-country {
  0%, 100% { fill: #f5a623; }
  50% { fill: #ffcc02; }
}

#next-flag-btn {
  margin-top: 16px;
  padding: 16px 48px;
  font-family: 'Nunito', sans-serif;
  font-size: 22px;
  font-weight: 800;
  background: #2eaadc;
  color: #fff;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  transition: transform 0.1s, background 0.2s;
}

#next-flag-btn:hover {
  background: #1a8fbf;
  transform: scale(1.05);
}

#next-flag-btn.hidden {
  display: none;
}

/* Confetti */
#confetti-container {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 200;
}

.confetti-piece {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 2px;
  animation: confetti-fall 1.2s ease-out forwards;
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

/* Reset dialog */
#reset-dialog {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 300;
}

#reset-dialog.hidden {
  display: none;
}

#reset-dialog-content {
  background: #fff;
  border-radius: 16px;
  padding: 32px;
  text-align: center;
  max-width: 320px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.15);
}

#reset-dialog-content p {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 24px;
  color: #333;
}

#reset-confirm, #reset-cancel {
  font-family: 'Nunito', sans-serif;
  font-size: 16px;
  font-weight: 700;
  padding: 12px 24px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  margin: 0 6px;
}

#reset-confirm {
  background: #dc3545;
  color: #fff;
}

#reset-cancel {
  background: #e0d8c8;
  color: #333;
}

/* Completion message */
.completion-msg {
  text-align: center;
  padding: 32px;
}

.completion-msg h2 {
  font-size: 28px;
  margin-bottom: 12px;
}

@media (max-width: 480px) {
  body { padding: 8px; }
  .option-btn { font-size: 18px; padding: 14px 18px; }
  #next-flag-btn { font-size: 18px; padding: 14px 36px; }
}
```

- [ ] **Step 2: Open in browser and verify layout**

Open `index.html` in a browser. Expected: Warm cream background, centered layout, empty white flag container with rounded corners, header with progress text and emoji buttons visible. No console errors.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add complete CSS styling and layout"
```

---

### Task 3: Game logic pure functions with console tests

**Files:**
- Modify: `index.html` (add JS inside the `<script>` tag, after the data constants)

- [ ] **Step 1: Write the test function first (TDD — tests before implementation)**

Add this at the end of the `<script>` tag:

```js
function runTests() {
  let passed = 0;
  let failed = 0;

  function assert(condition, msg) {
    if (condition) { passed++; }
    else { failed++; console.error('FAIL:', msg); }
  }

  // Test getAvailableFlags
  const conquered1 = ['jp', 'br'];
  const avail1 = getAvailableFlags(new Set(conquered1), [1]);
  assert(avail1.length === 28, 'getAvailableFlags: 30 tier1 minus 2 conquered = 28');
  assert(!avail1.find(f => f.code === 'jp'), 'getAvailableFlags: jp excluded');
  assert(avail1.every(f => f.tier === 1), 'getAvailableFlags: all tier 1');

  // Test getAvailableFlags with multiple tiers
  const avail2 = getAvailableFlags(new Set(), [1, 2]);
  const tier1Count = COUNTRIES.filter(c => c.tier === 1).length;
  const tier2Count = COUNTRIES.filter(c => c.tier === 2).length;
  assert(avail2.length === tier1Count + tier2Count, 'getAvailableFlags: tier 1+2 combined');

  // Test generateOptions
  const flag = { code: 'jp', name: 'Japan', tier: 1 };
  const pool = COUNTRIES.filter(c => c.tier === 1);
  const opts = generateOptions(flag, pool);
  assert(opts.length === 4, 'generateOptions: returns 4 options');
  assert(opts.some(o => o.code === 'jp'), 'generateOptions: includes correct answer');
  const uniqueCodes = new Set(opts.map(o => o.code));
  assert(uniqueCodes.size === 4, 'generateOptions: all options unique');

  // Test getUnlockedTiers
  const t1Flags = COUNTRIES.filter(c => c.tier === 1);
  const needed = Math.ceil(t1Flags.length * 0.7);
  const fewConquered = new Set(t1Flags.slice(0, needed - 1).map(c => c.code));
  assert(
    arraysEqual(getUnlockedTiers(fewConquered), [1]),
    'getUnlockedTiers: tier 2 not yet unlocked'
  );
  const enoughConquered = new Set(t1Flags.slice(0, needed).map(c => c.code));
  assert(
    arraysEqual(getUnlockedTiers(enoughConquered), [1, 2]),
    'getUnlockedTiers: tier 2 unlocked at 70%'
  );

  console.log(`Tests: ${passed} passed, ${failed} failed`);
  return failed === 0;
}

function arraysEqual(a, b) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}
```

- [ ] **Step 2: Open browser console and verify tests fail**

Open `index.html`, open the console, type `runTests()`.
Expected: Errors like "getAvailableFlags is not defined" — the functions don't exist yet.

- [ ] **Step 3: Implement the game logic functions**

Add these functions above `runTests()`:

```js
function getAvailableFlags(conqueredSet, unlockedTiers) {
  return COUNTRIES.filter(
    c => unlockedTiers.includes(c.tier) && !conqueredSet.has(c.code)
  );
}

function generateOptions(correctFlag, pool) {
  const distractors = pool
    .filter(c => c.code !== correctFlag.code)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const options = [correctFlag, ...distractors];
  return options.sort(() => Math.random() - 0.5);
}

function getUnlockedTiers(conqueredSet) {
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

- [ ] **Step 4: Run tests in browser console**

Open console, type `runTests()`.
Expected: All tests pass. Output: `Tests: X passed, 0 failed`.

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: add game logic functions with tests"
```

---

### Task 4: Quiz UI wiring

**Files:**
- Modify: `index.html` (add JS to wire game logic to DOM)

- [ ] **Step 1: Add game state and UI wiring code**

Add this after the game logic functions (before `runTests`):

```js
let state = {
  conquered: new Set(),
  currentFlag: null,
  currentOptions: [],
  unlockedTiers: [1],
};

function loadNextFlag() {
  const available = getAvailableFlags(state.conquered, state.unlockedTiers);

  if (available.length === 0 && state.conquered.size >= TOTAL_FLAGS) {
    showCompletion();
    return;
  }

  if (available.length === 0) {
    state.unlockedTiers = getUnlockedTiers(state.conquered);
    const retryAvailable = getAvailableFlags(state.conquered, state.unlockedTiers);
    if (retryAvailable.length === 0) {
      showCompletion();
      return;
    }
    state.currentFlag = retryAvailable[Math.floor(Math.random() * retryAvailable.length)];
  } else {
    state.currentFlag = available[Math.floor(Math.random() * available.length)];
  }

  const pool = COUNTRIES.filter(c => state.unlockedTiers.includes(c.tier));
  state.currentOptions = generateOptions(state.currentFlag, pool);

  renderQuiz();
}

function renderQuiz() {
  const flagImg = document.getElementById('flag');
  flagImg.src = `https://flagcdn.com/w640/${state.currentFlag.code}.png`;
  flagImg.alt = 'Guess this flag';

  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = '';

  state.currentOptions.forEach((option, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = option.name;
    btn.addEventListener('click', () => handleAnswer(btn, option));
    optionsDiv.appendChild(btn);
  });

  updateProgress();
}

function updateProgress() {
  document.getElementById('progress').textContent =
    `${state.conquered.size} / ${TOTAL_FLAGS}`;
}

function handleAnswer(btn, selectedOption) {
  if (btn.disabled) return;

  if (selectedOption.code === state.currentFlag.code) {
    btn.classList.add('correct');
    disableAllOptions();
    state.conquered.add(state.currentFlag.code);
    state.unlockedTiers = getUnlockedTiers(state.conquered);
    updateProgress();
    setTimeout(() => loadNextFlag(), 1000);
  } else {
    btn.classList.add('wrong');
    btn.disabled = true;
  }
}

function disableAllOptions() {
  document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = true);
}

function showCompletion() {
  const quiz = document.getElementById('quiz');
  quiz.innerHTML = `
    <div class="completion-msg">
      <h2>You learned all the flags!</h2>
      <p>Amazing job! You conquered every country.</p>
    </div>
  `;
}

// Initialize
loadNextFlag();
```

- [ ] **Step 2: Open in browser and test the quiz flow**

Open `index.html` in a browser.
Expected:
- A flag image loads from flagcdn.com
- 4 country name buttons appear below
- Clicking the wrong answer: button shakes and becomes disabled
- Clicking the correct answer: button turns green, new flag loads after 1 second
- Progress counter updates

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: wire quiz UI with flag display and answer handling"
```

---

### Task 5: Confetti celebration animation

**Files:**
- Modify: `index.html` (add confetti JS function)

- [ ] **Step 1: Add confetti function**

Add this function above the `handleAnswer` function:

```js
function launchConfetti() {
  const container = document.getElementById('confetti-container');
  const colors = ['#f5a623', '#2eaadc', '#7ed321', '#d0021b', '#9013fe', '#f8e71c'];
  const pieces = 40;

  for (let i = 0; i < pieces; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.left = `${40 + Math.random() * 20}%`;
    piece.style.top = `${30 + Math.random() * 10}%`;
    piece.style.setProperty('--x', `${(Math.random() - 0.5) * 500}px`);
    piece.style.setProperty('--y', `${-200 + Math.random() * 500}px`);
    piece.style.setProperty('--r', `${Math.random() * 1080}deg`);
    piece.style.animationDelay = `${Math.random() * 0.3}s`;
    container.appendChild(piece);
  }

  setTimeout(() => { container.innerHTML = ''; }, 1600);
}
```

- [ ] **Step 2: Call confetti from the correct-answer handler**

In the `handleAnswer` function, find the line `btn.classList.add('correct');` and add `launchConfetti();` right after it. The relevant section becomes:

```js
  if (selectedOption.code === state.currentFlag.code) {
    btn.classList.add('correct');
    launchConfetti();
    disableAllOptions();
```

- [ ] **Step 3: Test in browser**

Open `index.html`, answer correctly. Expected: Colorful confetti bursts from the center of the screen and fades away over ~1 second.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: add confetti celebration animation on correct answer"
```

---

### Task 6: World map — fetch, decode, and render

**Files:**
- Modify: `index.html` (add map loading and rendering JS)

- [ ] **Step 1: Add TopoJSON decoder function**

Add this before the game state declaration:

```js
function decodeTopology(topo) {
  const { scale, translate } = topo.transform;

  const arcs = topo.arcs.map(arc => {
    let x = 0, y = 0;
    return arc.map(([dx, dy]) => {
      x += dx;
      y += dy;
      return [x * scale[0] + translate[0], y * scale[1] + translate[1]];
    });
  });

  function arcCoords(idx) {
    if (idx >= 0) return arcs[idx];
    return [...arcs[~idx]].reverse();
  }

  function ring(indices) {
    const coords = [];
    indices.forEach(idx => {
      const c = arcCoords(idx);
      coords.push(...(coords.length ? c.slice(1) : c));
    });
    return coords;
  }

  const geoms = topo.objects.countries.geometries;
  return geoms.map(g => {
    let coordinates;
    if (g.type === 'Polygon') {
      coordinates = g.arcs.map(ring);
    } else if (g.type === 'MultiPolygon') {
      coordinates = g.arcs.map(poly => poly.map(ring));
    } else {
      coordinates = [];
    }
    return { id: g.id, type: g.type, coordinates };
  });
}
```

- [ ] **Step 2: Add mercator projection and SVG path builder**

Add right after the decoder:

```js
function projectMercator(lon, lat, w, h) {
  const x = (lon + 180) * (w / 360);
  const latRad = lat * Math.PI / 180;
  const y = (h / 2) - (w * Math.log(Math.tan(Math.PI / 4 + latRad / 2)) / (2 * Math.PI));
  return [x, y];
}

function coordsToSvgPath(ring, w, h) {
  return ring.map(([lon, lat], i) => {
    const [x, y] = projectMercator(lon, lat, w, h);
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join('') + 'Z';
}
```

- [ ] **Step 3: Add map loading and rendering function**

```js
let mapLoaded = false;

function loadMap() {
  fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
    .then(r => r.json())
    .then(topo => {
      const features = decodeTopology(topo);
      const svg = document.getElementById('world-map');
      const w = 960, h = 500;

      features.forEach(f => {
        const code = NUMERIC_TO_CODE[f.id];
        if (!code) return;

        const rings = [];
        if (f.type === 'Polygon') {
          rings.push(f.coordinates[0]);
        } else if (f.type === 'MultiPolygon') {
          f.coordinates.forEach(poly => rings.push(poly[0]));
        }

        const d = rings.map(r => coordsToSvgPath(r, w, h)).join(' ');
        if (!d) return;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', d);
        path.setAttribute('id', `country-${code}`);
        path.classList.add('country-path');
        svg.appendChild(path);
      });

      mapLoaded = true;
      refreshMapHighlights();
    })
    .catch(err => console.warn('Map load failed:', err));
}

function refreshMapHighlights() {
  if (!mapLoaded) return;
  state.conquered.forEach(code => {
    const path = document.getElementById(`country-${code}`);
    if (path) {
      path.classList.add('conquered');
      path.classList.remove('just-conquered');
    }
  });
}

function highlightNewCountry(code) {
  if (!mapLoaded) return;
  refreshMapHighlights();
  const path = document.getElementById(`country-${code}`);
  if (path) {
    path.classList.add('just-conquered');
    path.classList.remove('conquered');
  }
}
```

- [ ] **Step 4: Call `loadMap()` at initialization**

At the bottom of the script, where `loadNextFlag()` is called, add `loadMap()` before it:

```js
loadMap();
loadNextFlag();
```

- [ ] **Step 5: Test in browser**

Open `index.html`. Open the Network tab to verify the TopoJSON file loads (~100KB). Open the Elements panel and verify `<path>` elements with `id="country-XX"` appear inside the `#world-map` SVG. The map won't be visible yet (it's behind the hidden overlay), but the paths should exist in the DOM.

- [ ] **Step 6: Commit**

```bash
git add index.html
git commit -m "feat: add world map rendering from TopoJSON"
```

---

### Task 7: Map pop-up view and mini-map

**Files:**
- Modify: `index.html` (add map display/hide logic, update answer handler)

- [ ] **Step 1: Add map show/hide functions**

Add these after `highlightNewCountry`:

```js
function showMapOverlay(newCountryCode) {
  if (newCountryCode) {
    highlightNewCountry(newCountryCode);
    document.getElementById('map-title').textContent =
      COUNTRIES.find(c => c.code === newCountryCode)?.name + ' found!';
    document.getElementById('next-flag-btn').classList.remove('hidden');
    document.getElementById('close-map-btn').style.display = 'none';
  } else {
    refreshMapHighlights();
    document.getElementById('map-title').textContent = 'World Map';
    document.getElementById('next-flag-btn').classList.add('hidden');
    document.getElementById('close-map-btn').style.display = '';
  }
  document.getElementById('map-overlay').classList.remove('hidden');
}

function hideMapOverlay() {
  document.getElementById('map-overlay').classList.add('hidden');
}
```

- [ ] **Step 2: Update handleAnswer to show map instead of auto-advancing**

Replace the correct-answer branch in `handleAnswer` with:

```js
  if (selectedOption.code === state.currentFlag.code) {
    btn.classList.add('correct');
    launchConfetti();
    disableAllOptions();
    state.conquered.add(state.currentFlag.code);
    state.unlockedTiers = getUnlockedTiers(state.conquered);
    updateProgress();
    setTimeout(() => showMapOverlay(state.currentFlag.code), 800);
  } else {
    btn.classList.add('wrong');
    btn.disabled = true;
  }
```

- [ ] **Step 3: Wire up the button event listeners**

Add these at the bottom of the script, before the `loadMap()` / `loadNextFlag()` calls:

```js
document.getElementById('next-flag-btn').addEventListener('click', () => {
  hideMapOverlay();
  loadNextFlag();
});

document.getElementById('close-map-btn').addEventListener('click', () => {
  hideMapOverlay();
});

document.getElementById('mini-map-btn').addEventListener('click', () => {
  showMapOverlay(null);
});
```

- [ ] **Step 4: Test the full flow in browser**

Open `index.html` and answer a flag correctly.
Expected:
1. Confetti plays
2. After ~0.8s, the map overlay appears full-screen
3. The map title shows the country name
4. The newly conquered country pulses with a gold color
5. "Next Flag" button is visible — clicking it hides the map and loads a new flag
6. The mini-map button (🗺️) in the header opens the map anytime — conquered countries show in blue, no "Next Flag" button, close button (✕) works

- [ ] **Step 5: Commit**

```bash
git add index.html
git commit -m "feat: add map pop-up with country highlighting and mini-map"
```

---

### Task 8: Progressive difficulty with smart distractors

**Files:**
- Modify: `index.html` (update `generateOptions` for smarter distractor selection)

- [ ] **Step 1: Update the test for smart distractors**

In `runTests()`, add this test:

```js
  // Test smart distractor selection
  const t1Flag = COUNTRIES.find(c => c.code === 'jp');
  const smartOpts = generateOptions(t1Flag, COUNTRIES.filter(c => c.tier === 1));
  assert(smartOpts.length === 4, 'generateOptions smart: returns 4');
  assert(
    smartOpts.filter(o => o.tier === 1).length >= 3,
    'generateOptions smart: at least 3 from same tier'
  );
```

- [ ] **Step 2: Run test to verify it passes (current implementation already prefers same tier)**

Open browser console, run `runTests()`.
Expected: This test should pass already since `generateOptions` receives a pre-filtered pool from the same tier. If it passes, the existing implementation is sufficient.

- [ ] **Step 3: Add tier unlock notification**

Add a brief visual indicator when a new tier unlocks. Add this function:

```js
function checkTierUnlock(previousTiers) {
  const newTiers = getUnlockedTiers(state.conquered);
  if (newTiers.length > previousTiers.length) {
    const newTier = newTiers[newTiers.length - 1];
    const tierNames = { 2: 'Medium', 3: 'Expert' };
    document.getElementById('map-title').textContent +=
      ` — ${tierNames[newTier]} flags unlocked!`;
  }
  return newTiers;
}
```

- [ ] **Step 4: Call `checkTierUnlock` in the correct-answer handler**

In `handleAnswer`, update the correct-answer branch to track tier changes:

```js
  if (selectedOption.code === state.currentFlag.code) {
    btn.classList.add('correct');
    launchConfetti();
    disableAllOptions();
    const previousTiers = [...state.unlockedTiers];
    state.conquered.add(state.currentFlag.code);
    state.unlockedTiers = checkTierUnlock(previousTiers);
    updateProgress();
    setTimeout(() => showMapOverlay(state.currentFlag.code), 800);
  } else {
```

- [ ] **Step 5: Test in browser**

Play through several flags. Verify that:
- All 4 options come from the same difficulty tier
- The game stays on Tier 1 until ~70% of Tier 1 flags are conquered
- When a new tier unlocks, the map title shows a notification

- [ ] **Step 6: Commit**

```bash
git add index.html
git commit -m "feat: add progressive difficulty with tier unlock notification"
```

---

### Task 9: localStorage persistence and reset

**Files:**
- Modify: `index.html` (add save/load/reset functions)

- [ ] **Step 1: Add save and load functions**

Add these before the initialization code at the bottom:

```js
function saveState() {
  const data = {
    conquered: [...state.conquered],
    currentFlagCode: state.currentFlag?.code || null,
  };
  try {
    localStorage.setItem('flag-explorer-state', JSON.stringify(data));
  } catch (e) {
    console.warn('Save failed:', e);
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem('flag-explorer-state');
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.conquered)) return false;
    state.conquered = new Set(data.conquered);
    state.unlockedTiers = getUnlockedTiers(state.conquered);
    return true;
  } catch (e) {
    console.warn('Load failed, starting fresh:', e);
    return false;
  }
}
```

- [ ] **Step 2: Call saveState after each correct answer**

In `handleAnswer`, add `saveState();` after `state.conquered.add(...)`:

```js
    state.conquered.add(state.currentFlag.code);
    saveState();
    state.unlockedTiers = checkTierUnlock(previousTiers);
```

- [ ] **Step 3: Call loadState at initialization**

Replace the initialization block at the bottom of the script with:

```js
document.getElementById('next-flag-btn').addEventListener('click', () => {
  hideMapOverlay();
  loadNextFlag();
});

document.getElementById('close-map-btn').addEventListener('click', () => {
  hideMapOverlay();
});

document.getElementById('mini-map-btn').addEventListener('click', () => {
  showMapOverlay(null);
});

document.getElementById('settings-btn').addEventListener('click', () => {
  document.getElementById('reset-dialog').classList.remove('hidden');
});

document.getElementById('reset-cancel').addEventListener('click', () => {
  document.getElementById('reset-dialog').classList.add('hidden');
});

document.getElementById('reset-confirm').addEventListener('click', () => {
  localStorage.removeItem('flag-explorer-state');
  state.conquered = new Set();
  state.unlockedTiers = [1];
  state.currentFlag = null;
  state.currentOptions = [];
  document.getElementById('reset-dialog').classList.add('hidden');
  loadNextFlag();
});

loadState();
loadMap();
loadNextFlag();
```

- [ ] **Step 4: Test persistence**

1. Open `index.html`, answer 2-3 flags correctly
2. Refresh the page
3. Expected: Progress counter shows the previously conquered count. Conquered flags don't reappear.
4. Open DevTools > Application > localStorage: verify `flag-explorer-state` entry exists with correct data.

- [ ] **Step 5: Test reset**

1. Click the ⚙️ button
2. Expected: Dialog appears asking "Are you sure?"
3. Click "Cancel" — dialog closes, progress unchanged
4. Click ⚙️ again, click "Yes, start over"
5. Expected: Progress resets to 0, localStorage cleared, game starts from Tier 1

- [ ] **Step 6: Commit**

```bash
git add index.html
git commit -m "feat: add localStorage persistence and reset functionality"
```

---

### Task 10: Final integration testing and polish

**Files:**
- Modify: `index.html` (minor fixes only)

- [ ] **Step 1: Run the test suite**

Open `index.html` in browser, open console, run `runTests()`.
Expected: All tests pass with 0 failures.

- [ ] **Step 2: Test the complete happy path**

Play through the following flow:
1. Page loads with a flag and 4 buttons
2. Pick wrong answer: button shakes, turns red, gets disabled
3. Pick wrong answer again: same behavior on second button
4. Pick correct answer: button turns green, confetti plays
5. After ~0.8s: map overlay appears, showing the country highlighted in gold, pulsing
6. Map title shows country name
7. Click "Next Flag": map hides, new flag loads
8. Click 🗺️ in header: map opens showing conquered countries in blue. Close button (✕) returns to quiz
9. Progress counter updates correctly
10. Refresh page: progress persists
11. Click ⚙️ → "Yes, start over": progress resets

- [ ] **Step 3: Test responsive behavior**

Open browser DevTools, toggle device toolbar (Ctrl/Cmd+Shift+M). Test at:
- iPhone SE (375×667): all buttons fit, flag is visible, text is readable
- iPad (768×1024): layout centered, comfortable spacing
- Desktop (1440×900): max-width constraint keeps content centered

- [ ] **Step 4: Test edge cases**

1. Open with no network (after first load): flag images won't load but game logic still works. Map may not render if TopoJSON hasn't been cached.
2. Clear localStorage manually, refresh: game starts fresh.
3. Corrupt localStorage (`localStorage.setItem('flag-explorer-state', 'bad')`), refresh: game handles gracefully, starts fresh.

- [ ] **Step 5: Fix any issues found, then commit**

```bash
git add index.html
git commit -m "chore: final polish and integration testing"
```
