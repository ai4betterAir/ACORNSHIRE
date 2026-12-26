# Motacorn

[Play Motacorn](https://ai4betterair.github.io/ACORNSHIRE/motacorn.html) from Acorn Shire. This release includes six bikes, four circuits, two-lap Open Ride races and eight sequential Crown Series events. WebGL 2 is required. The hub and fallback use the original Coronet concept image. The showroom and race use the model built in src/motacorn/bike.js. Circuit artwork and surface textures are shared with the existing Acorn Shire art collection. No third-party vehicle models or music are used.

## Riding

Hold GO or the up arrow. Move left or right to pass. Brake with the down arrow or Brake. Hold Space or Tuck on a straight. Use C to change view, M to mute and P to pause. The pause menu can change weather in Open Ride. Changing conditions excludes that run from best times. On a phone use both thumbs. Ride Setup supports reversed touch layout, automatic cruise, assisted cornering and a stable horizon.

Each circuit has four turquoise exit gates. Pass an orange approach sign, avoid contact and reduce lean by the gate at 35 km/h or more. Gate credit is limited to once per lap. Earned cosmetics and times stay in this browser. Fit Kit holds separate looks for two riders on each bike. There is no account link or multiplayer in these five phases.

## Verification

The baseline on 26 December 2026 was main at 357a4145. The existing build and 182 automated checks passed before integration. The sibling URLs gp.html, spoolwing.html, play.html and the standalone adventure pages retain their original filenames and bundles.

Run npm ci, npm run build, npm test and npm start. Set SHIRE_URL to http://127.0.0.1:4173/ and CHROMIUM_PATH to a WebGL-capable Chromium. With Python Playwright available, run python tests/motacorn-browser.py followed by one of Desktop, Mobile, Tablet or Flats. The last preset checks a landscape phone at Ironbark Flats. Set CAPTURES to an output directory. The browser test steps the animation clock and skips intermediate drawing for software rendering. It checks controls and rendered frames, not native device frame rates.
