# Motacorn

[Play Motacorn on Acorn Shire](https://ai4betterair.github.io/ACORNSHIRE/motacorn.html). This release covers phases 1–13. It includes twelve bikes, twelve circuits and 24 sequential Crown Series events. It requires WebGL 2. The Coronet concept image appears on the hub and fallback page. The paddock and races use original 3D models in `src/motacorn/bike.js`. Route Atlas uses captures from the game. The environment shares textures with other Acorn Shire games.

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

The race finishes when both riders cross the line. Twin Grid is local to one device. Each rider's last time is saved separately from solo records. Progress and preferences use browser storage under `motacorn.profile.v1`, `motacorn.settings.v1` and `motacorn.twin.v1`. Existing Crown Series progress is retained. Clearing site data removes it.

## Verification

Run `npm ci`, `npm run build`, `npm test` and `npm start`. Install Python Playwright and set SHIRE_URL to the server URL including its trailing slash. CHROMIUM_PATH may specify a WebGL-capable Chromium. CAPTURES selects the screenshot directory. Run `python tests/motacorn-browser.py Desktop`, then repeat with Mobile, Tablet and Flats (landscape phone). Each preset tests a different new route, four views, controls, pause, a split-screen race and resizing. Desktop also checks the two-rider finish. The browser test steps the animation clock and skips intermediate draws on software rendering. It measures behaviour and layout. Physical device performance requires separate testing.

## Phases 9–13

In Open Ride select Bike Bench to try the upright Flint 690, the Ravel 1000 or the Diadem V4. Use Walkaround for fixed camera angles, drag horizontally to turn the bike and vertically to adjust the height. The zoom buttons help with close inspection. Rider toggles the leathers and helmet. The four new venues are Pearlcut Cove, Maple Kilns, Solar Basin and Stormglass Port. Their service areas are closed until a later phase. Levels 25–32 belong to Phase 14.

Ride Setup includes traction control, Calm motion and a suspension readout. Compression is positive in millimetres, extension is negative. Slip is a simulated loss of grip. A severe impact returns the rider to the last ordered checkpoint after a brief fade. Recovery preserves awarded gates and barrier strikes, adds three seconds and disqualifies the current lap for fastest-lap goals. During a solo ride, pause and select Inspect bike to see left, right, nose and tail wear. Restarting restores the chosen finish.

| Graphics | Road in rain | Rear display |
|---|---|---|
| Low | Skyline highlights, reduced panorama and fewer plants | Off |
| Balanced | Skyline highlights and road grain | Off |
| High solo | Local reflection at 384 × 216 with dynamic shadows | 288 × 96 in Visor on B03, B07, B08, B09, B11 and B12 |
| Twin Grid | Skyline highlights with no extra reflection pass | Off |

A Stormglass Port fairing-camera check in software Chromium measured zero additional scene draws for local reflections on Low and Balanced. High added one off-screen pass with 55 draw calls in the inspected wet frame. The cost changes with camera position. A dry road needs no reflection pass. The mirror is a separate view.

For repeatable inspection, bundle `tests/motacorn-inspect.js` separately using esbuild and run the bundle in an empty same-origin page at the site root. Call `await inspectVenue(11, "High", "Rain", "Night")` to check Stormglass Port. Indices run from 0 to 11. Each inspection positions the camera before the braking markers, checks WebGL errors and returns renderer allocation counts after unloading. The test entry point is excluded from the shipped bundle.
