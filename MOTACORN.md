# Motacorn

[Play Motacorn on Acorn Shire](https://ai4betterair.github.io/ACORNSHIRE/motacorn.html). This release covers phases 1–8. It includes nine bikes, eight circuits and 24 sequential Crown Series events. It requires WebGL 2. The Coronet concept image appears on the hub and fallback page. The paddock and races use original 3D models in `src/motacorn/bike.js`. Route Atlas uses captures from the game. The environment shares textures with other Acorn Shire games.

## Riding

Hold GO or ↑. Steer with ← and →. Brake with ↓. Hold Space to tuck at speed on a straight. Use C to change view, M to mute and P to pause. Ride Setup includes corner assist, automatic cruise, a stable horizon and reversed touch controls. Changing the weather during Open Ride excludes that run from best times.

There are four turquoise exit gates per lap. Stay on the road from the orange approach sign, avoid contact and reduce lean by the gate at 35 km/h or faster. In rain, brake early and avoid painted edges. The slipstream indicator appears when following closely behind a moving rival. Recovery in a solo race adds three seconds and invalidates that lap for fastest-lap goals.

Choose Crown Series to continue from your last unlocked level. Two free loan options appear at Levels 11 and 17. Level 21 requires at least two clean exits on **each** lap. Missed laps are highlighted in amber. Use Practise to rehearse the first sector of a circuit without affecting records. Select Windlass Sound for the barrage approach or Lantern Reach for the underpass and hairpin.

## Twin Grid

Choose two motorcycles, suit colours, views, corner assists and control layouts. Fit Kit keeps the complete look for each rider and bike. The split switches from side by side to stacked in portrait. Both halves accept touch. On keyboard use the following controls.

| Action | Rider 1 | Rider 2 |
|---|---|---|
| Accelerate and brake | ↑ and ↓ | W and S |
| Steer | ← and → | A and D |
| Tuck | Space | F |
| Camera | C | V |

The race finishes when both riders cross the line. Twin Grid is local to one device. Each rider's last time is saved separately from solo records. Progress and preferences use browser storage under `motacorn.profile.v1`, `motacorn.settings.v1` and `motacorn.twin.v1`. Existing eight-level progress is retained. Clearing site data removes it.

## Verification

Run `npm ci`, `npm run build`, `npm test` and `npm start`. Install Python Playwright and set SHIRE_URL to the server URL including its trailing slash. CHROMIUM_PATH may specify a WebGL-capable Chromium. CAPTURES selects the screenshot directory. Run `python tests/motacorn-browser.py Desktop`, then repeat with Mobile, Tablet and Flats (landscape phone). Each preset tests a different new route, four views, controls, pause, a split-screen race and resizing. Desktop also checks the two-rider finish. The browser test steps the animation clock and skips intermediate draws on software rendering. It measures behaviour and layout. Physical device performance requires separate testing.
