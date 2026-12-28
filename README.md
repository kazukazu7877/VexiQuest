# VexiQuest

**GUESS THE WORLD, ONE FLAG AT A TIME.**

A GAME BASED ON VEXILLOLOGY

VexiQuest is a retro-arcade flag-guessing and country-discovery web game built around vexillology. Players type country names from memory across timed and untimed quiz modes, or explore interactive maps, country dossiers, and stamp collections in Learning Expedition.

Live website: https://vexiquest.vercel.app

---

## Interface Overview

![VexiQuest desktop homepage](./docs/screenshots/homepage-desktop.png)
*Desktop homepage featuring the pixel-art wordmark, interactive rotating Earth, and Classic, Flag Rush, and Learning Expedition modes.*

<details>
<summary>Mobile Homepage View (390 x 844)</summary>

![VexiQuest mobile homepage](./docs/screenshots/homepage-mobile.png)
*Single-viewport mobile homepage composition with proportional branding, globe showcase, and all three mode cards.*

</details>

---

## Game Modes

### Classic

A freeform flag-guessing expedition across three difficulty levels with repeat-prevented flag decks, alias normalization (common names, acronyms, and local spellings), streak tracking, and post-guess country facts:

| Difficulty | Pool Scope | Starting Lives | Points / Correct | Clue Policy |
| :--- | :--- | :---: | :---: | :--- |
| Easy | Widely recognized flags | 3 lives | 10 pts (+5 no-clue bonus) | 1 free clue per flag |
| Medium | Regional & broader flag pool | 2 lives | 20 pts | Clue costs 1 life |
| Hard | All 195 sovereign nations | 1 life | 30 pts | No clues permitted |

![Classic mode gameplay](./docs/screenshots/classic-mode.png)
*Classic mode stage with proportional vector flag framing, life indicators, and freeform nation input.*

---

### Flag Rush

A 60-second time-attack sprint across all 195 sovereign flags timed by a monotonic deadline clock:

- **Scoring:** Each correct flag awards 1 point and advances immediately.
- **Clue control (`HINT -5 SEC`):** Reveals a contextual clue and deducts 5 seconds from the clock.
- **Skip control (`SKIP -3 SEC`):** Skips difficult flags without revealing the answer, deducts 3,000 ms (3 seconds) from the remaining timer, resets the active streak (preserving longest streak), and ends the run cleanly if 3 seconds or less remain. Skipped and unanswered flags do not count toward incorrect attempts and are excluded from accuracy calculations: `Accuracy = Correct / (Correct + Incorrect) * 100`.
- **Review & sharing:** Displays full post-run statistics (`CORRECT`, `INCORRECT`, `SKIPPED`, `UNANSWERED`, `ACCURACY`, `LONGEST STREAK`), an expandable run review log, and one-click `COPY MY RESULT`.

![Flag Rush gameplay with SKIP -3 SEC](./docs/screenshots/flag-rush-gameplay.png)
*Flag Rush gameplay showing the 60-second clock alongside the SKIP -3 SEC and HINT -5 SEC controls.*

![Flag Rush results scorecard](./docs/screenshots/flag-rush-results.png)
*Post-run Time's Up scorecard with skipped count, accuracy percentage, personal best tracking, and Learning Expedition recommendation.*

---

### Learning Expedition

An interactive geography and vexillology guide hosted by **Mr. Kris**:

- **Five-scene intro & seven-continent world map:** Introduces Mr. Kris and lets players inspect continents across a D3-projected world map (covering 195 sovereign countries across Africa, Asia, Europe, North America, South America, and Oceania, plus informational context for Antarctica).
- **Continent exploration:** Country maps with stable hover readouts, search/filter lists, Pacific Islands zoom toggle and accessible island/microstate selector pins, Quick Country Profiles across all 195 nations, and complete multi-screen lessons.
- **Guided vs. Self-guided styles:** In **Guided** mode, Mr. Kris provides companion commentary across hub and chapter screens; **Self-guided** mode lets players browse lessons independently and can be toggled at any time.
- **Completion & MY ATLAS:** Completing all four chapters for a country awards an atlas stamp, unlocks a downloadable/shareable Country Discovery Pass (`SAVE PNG TICKET` / `COPY SHARE MESSAGE`), and records completion inside **MY ATLAS**.

Currently, **110 countries** include full four-chapter dossiers (**34/54** in Africa, **27/47** in Asia, **20/45** in Europe, all **14/14** in Oceania, and **15** in the Americas—8 North and 7 South), while all 195 sovereign nations include interactive maps, capitals, flag metadata, hints, and facts.

#### Learning Expedition Chapters

Every complete country dossier follows four chapters:

1. **THE FLAG** — Proportions, legal status, symbolism, and color breakdowns.
2. **A LITTLE HISTORY** — Timeline milestones and turning points.
3. **THE COUNTRY** — Geography, landscapes, landmarks, cities, and language notes.
4. **DID YOU KNOW?** — Memorable cultural and historical facts.

![Mr. Kris introduction screen](./docs/screenshots/learning-expedition-intro.png)
*Learning Expedition introduction scene with Mr. Kris.*

![Interactive seven-continent world map](./docs/screenshots/learning-expedition-world-map.png)
*World map view tracking explored countries and full chapter guides.*

![Country learning chapter screen](./docs/screenshots/country-learning-screen.png)
*Chapter 1 lesson view in Guided mode with step navigation and Mr. Kris commentary.*

![Country discovery pass ticket](./docs/screenshots/country-discovery-ticket.png)
*Shareable Country Discovery Pass generated upon completing all four chapters of a nation.*

![MY ATLAS passport stamps collection](./docs/screenshots/my-atlas.png)
*MY ATLAS journal tracking stamped countries and regional progress across 195 nations.*

---

## Features

- 195 sovereign country flags bundled through Vite (`src/assets/flags` and `public/flags`) with explicit SVG dimensions, eager preloading, bounded fallback recovery, and aspect-ratio accuracy (including square and non-rectangular flags such as Switzerland and Nepal)
- Classic Mode with three difficulty tiers, clue economy, and repeat-prevented randomized decks
- 60-second Flag Rush with `HINT -5 SEC`, `SKIP -3 SEC`, strict streak rules, and run review logs
- Accuracy calculation excluding skipped and unanswered flags, plus tailored Learning Expedition recommendations
- Interactive rotating D3 orthographic Earth on the homepage supporting pointer/touch drag
- Seven-continent world and regional SVG maps built from Natural Earth TopoJSON geometry
- Learning Expedition with Mr. Kris companion dialogue, four-chapter dossiers (110 complete dossiers across Africa [34/54], Asia [27/47], Europe [20/45], North America [8/23], South America [7/12], and Oceania [14/14], plus all 195 country profiles), Guided/Self-guided modes, Discovery Passes, and MY ATLAS stamps
- Procedural retro chiptune BGM and sound effects synthesized live with the Web Audio API
- Local browser persistence via `localStorage` for high scores, settings, and atlas progress
- Responsive layouts tailored for both desktop and mobile viewports

---

## Technology Stack

- **UI Framework:** React 19
- **Language:** TypeScript
- **Build Tool:** Vite 8
- **Maps & Projections:** `d3-geo`, `topojson-client`, `world-atlas`
- **Flag Assets:** `flag-icons`, `svg-country-flags`
- **Audio:** Native Web Audio API (procedural synthesis)
- **Typography:** Google Fonts (`Press Start 2P`, `VT323`, `IBM Plex Mono`)
- **Linting:** `oxlint`
- **Hosting:** Vercel

---

## Installation and Local Development

Prerequisites: Node.js (v18+ recommended) and `npm`.

1. Clone the repository:

```bash
git clone https://github.com/kazukazu7877/VexiQuest.git
cd VexiQuest
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Validate assets and dossiers, lint, and build for production:

```bash
npm run validate
npm run lint
npm run build
```

5. Preview the production build locally:

```bash
npm run preview
```

---

## Project Structure

```text
VexiQuest/
├── docs/
│   ├── screenshots/              # Verified application screenshots referenced in README
│   └── social-preview-github.png # 1280x640 GitHub repository social preview asset
├── public/
│   ├── branding/                 # Pixel-art VexiQuest wordmark
│   ├── characters/               # Mr. Kris portrait sprites
│   ├── flags/                    # 195 normalized sovereign flag SVGs (fallback mirror)
│   ├── social/                   # Versioned Open Graph social sharing image
│   └── ...                       # Favicons, robots.txt, sitemap.xml, webmanifest
├── scripts/                      # SVG normalizer, 195-flag validator, and 110-dossier validator
├── src/
│   ├── assets/flags/             # 195 Vite-bundled sovereign flag SVGs
│   ├── components/               # Core screens, HUD, FlagAssetImage, globe, modals, results
│   │   └── expedition/           # Intro, world/continent maps, chapters, ticket, MY ATLAS
│   ├── data/                     # Country database, difficulty pools, flag ratios, 110 dossiers
│   ├── styles/                   # Learning Expedition stylesheets
│   ├── types/                    # TypeScript interfaces and difficulty configuration
│   ├── utils/                    # Flag asset loader, answer checker, accuracy math, audio, storage
│   ├── App.tsx                   # Top-level routing and game state
│   └── main.tsx                  # Application entry point
├── index.html                    # Entry HTML and Open Graph / Twitter metadata
├── package.json
└── vercel.json
```

---

## Credits and Attribution

- **Flag Vectors:** Derived from [flag-icons](https://github.com/lipis/flag-icons) and [svg-country-flags](https://github.com/stefangabos/world_countries).
- **Geographic Data:** World boundaries sourced from [world-atlas](https://github.com/topojson/world-atlas) (Natural Earth public domain TopoJSON datasets) and projected with [d3-geo](https://github.com/d3/d3-geo).
- **Typography:** *Press Start 2P*, *VT323*, and *IBM Plex Mono* loaded via Google Fonts under their respective open font licenses.
- **Audio:** Sound effects and background music generated procedurally using the browser Web Audio API.
