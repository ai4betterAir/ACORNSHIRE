# Motacorn • Build 25

[Play Motacorn on Acorn Shire](https://ai4betterair.github.io/ACORNSHIRE/motacorn.html) in a WebGL 2 browser. Choose from 12 motorcycles and 12 circuits, ride the 32 Crown Series events, or race a second rider in Twin Grid.

## Try it offline

Build **Motacorn-25.html** using the commands under [On-device frame test](#on-device-frame-test) and open it in a browser with WebGL 2 and hardware acceleration enabled. The file includes the artwork, fonts and game code. On mobile, a file preview may disable JavaScript. Opening the game in a WebGL browser or serving the extracted game over local HTTP avoids preview limitations.

Offline progress belongs to that browser and file location. Keep the file in one place. Progress from the published website is stored separately. Do not clear site data if you want to keep your records. If storage is unavailable the game warns you and plays for the current session.

## Graphics and movement in build 25

The championship keeps its 32 levels and 12 circuits. In the paddock open Ride Setup and use Graphics to change the preset. A saved preference takes priority. On a new profile the default is Low if the shorter screen dimension is below 600 CSS pixels. A desktop at least 1200 pixels wide with a fine pointer starts on Performance. Other layouts start on Balanced.

| Setting | When to use it |
|---|---|
| Performance | Target smoother 60 Hz desktop play. Retain active 3D opponents, rain, wet-road reflections, braking lights and animated rider joints. Draw the kerbs in the road shader, limit distant objects and use a lighter race mesh. |
| Low | A compact option for smaller screens. |
| Balanced | Retain spray and more roadside detail with simpler lighting. |
| High | See detailed gear and bodywork, local reflections in the wet, dynamic shadows and a rear display on equipped bikes. More demanding on the GPU. |

Turn on **Show FPS, suspension and grip** before a solo ride. The FPS value uses animation-frame intervals over the last measurement window of about a second. Compare the same circuit, weather, camera and rider over several laps. A 60 Hz target allows about 16.7 ms per frame. Performance depends on the device and available processing time.

### Resolution and performance

In Ride Setup select **High** and **Lock resolution to viewport** for full effects and one render pixel per CSS pixel. At 1366 × 768 the 3D buffer stays at 1366 × 768. Higher-density displays can have multiple physical pixels per CSS pixel. Disabling the lock allows adaptive resolution again. The visibility tests use a separate frustum for each live camera including reflections. Distant rider meshes, painted edges, shadows and course geometry share draw calls. Texture uploads are prepared before launch.

The highest preset keeps the dynamic shadow map centred on the moving bike. The previous 26 m field at 1024 pixels becomes a 6.5 m field at 256 pixels. Both provide 39.38 shadow texels per metre. Only the player's motorcycle and rider cast that dynamic shadow. The new map uses 93.75% fewer texels. This refers to the shadow pass alone.

### Changes in build 25

On High, the rider and motorcycle keep their detailed surfaces, silhouettes and suspension. Compatible parts now share draw calls. Their original linear colour, roughness and metallic parameters travel with each vertex. Four groups cover the plain, textile and other patterned finishes. The shadow pass uses the same transforms. Paint damage, visor, tyres, number plates, changing road materials and brake lights remain independent. The lower presets use the original renderer. Muted tests skip the engine audio graph.

The companion diagnostic records each interval in milliseconds and stores a corresponding row in phases. Its phaseColumns field defines that row. Simulation, scene preparation, optional view submission, main view submission and HUD times measure browser thread work and can include driver stalls. They do not measure GPU execution. Draw and triangle counts cover the main view. During the standard automatic test no user input or saved profile is needed.

Open Motacorn-Frame-Review.html to inspect reports from builds 24 and 25. The viewer checks the frame count and elapsed time, recalculates timings, locates consecutive slow intervals and exports per-frame CSV. Files stay on the device. Use the optional --examples flag when building the viewer to bundle local SwiftShader runs.

### Changes carried over from build 24

The renderer interpolates steering, suspension travel, rider posture and roll together. It reuses the same vectors and keeps the race simulation at 60 ticks per second. A visibility check groups nearby trees and light posts, retains the order of every visible object and updates only changed instance matrices. Rain, flags, spray and haze now move in the vertex shader. Rain streaks recycle individually. A cockpit with a rear display can alternate wet reflection and rear-camera updates across ticks. Camera cuts refresh immediately. The wet texture is still 384 × 216 and the rear camera is still 288 × 96. No target is enforced by changing the resolution or disabling graphical features in the locked test.

### Frame pacing

- The camera uses continuous heading and bank between track samples. Rider lean, wheels and spray use the fractional simulation step. Steering and scoring still run against the original 60 Hz model.
- A single change of drawing-buffer size replaces two successive allocations. Resolution recovers gradually after sustained headroom. In Performance mode the pixel budget starts at 360,000, with a 105,000 floor and 1,049,088 ceiling. It also respects screen size and pixel ratio. The controls stay at display resolution.
- The minimap uses a cached course layer. The instrument text refreshes at roughly 20 Hz during normal riding. The visible bike, controls and background still use the browser animation clock.
- The garage retains the most detailed model. Enable Rider and open the walkaround to inspect the stretch panels, sliders, tail lens, foot controls and leather suit. Race detail varies with the chosen preset.
- The scenery uses banked road lighting, layered autumn vegetation, weathered cliff faces and illuminated terminal windows. Some details, such as lamp halos, are reserved for Balanced and High.
- Split screen stays on the lighter reflection path. Open Ride records and championship progress use the existing storage keys.

## Controls

| Action | Rider 1 | Rider 2 |
|---|---|---|
| Steer | Left / Right | A / D |
| Throttle / brake | Up / Down | W / S |
| Tuck | Space | F |
| Change camera | C | V |
| Pause or resume | P | P |
| Mute | M | M |

On touchscreens, hold GO with one thumb and steer with the other. Automatic cruise, a stable horizon, corner assist, traction control and reversed controls are in Ride Setup. In solo rides choose a camera from Follow, Trackside, Fairing and Visor. High graphics in solo play adds reflections, dynamic shadows and a working rear screen in Visor on B03, B07, B08, B09, B11 and B12. Use Low graphics on slower hardware.

## Race choices

- **Open Ride** gives you all 12 bikes and 12 circuits. Pick Showers under Ride Setup. Tap the tyre strip under the route preview to choose the compound and weather seed. Mixed tyres handle the transition. The same seed repeats the forecast. Changing weather during a race makes that run unranked.
- **Crown Series** continues at the next unlocked level. Turn in at the orange board, avoid contact and reduce lean at the turquoise exit gate at 35 km/h or faster. A recovery costs three seconds and invalidates the current lap. The first win in each round unlocks one cosmetic item. A loan is free and does not replace your selected bike. Champions can reopen all 32 results, revisit a level or ride the finale again.
- **Twin Grid** is for two riders on one device. The split follows screen orientation. You can choose two bikes, suit colours, controls and cameras. A local two-rider result cannot award a solo prize.
- **More + → Endurance Run** offers the four circuits with service lanes. Choose a booking after lap 2, 3 or 4. You must complete one service visit over six laps. Use Service during the race to change an upcoming booking. Entry, the 60 km/h limiter, the stop and the protected merge are automatic. Tyres take four seconds and fairing repairs add three. The clock runs in the box. Pause suspends the countdown. Select Pit drill for an unranked practice stop. An early, missed or abandoned stop does not count.
- **More + → Time Trial** starts one solo lap. Finish without barrier strikes or recovery to set a personal ghost. Choose the same bike, route, weather seed, lighting, compound and assists to race it. A positive gap in metres means you are ahead. The ghost cannot collide or give a slipstream.
- **Watch replay** follows a solo race. Drag the timeline, select five views including Fly-by and change playback from quarter speed to double speed. Replays retain up to eight minutes of recent motion in memory. Results returns to the finish panel without awarding anything twice.

## New Crown rounds

| Level | Venue | Challenge |
|---|---|---|
| 25 • Through the Cut | Pearlcut Cove | Top three and four clean exits |
| 26 • Clay and Leaves | Maple Kilns | Valid lap under 72 s and at most two strikes |
| 27 • Chasing the Sun | Solar Basin | Top two and 205 km/h inside the trap |
| 28 • Ferry Sprint | Stormglass Port | Top two and three exits on each lap |
| 29 • Rain on Limestone | Pearlcut Cove | Top three with no strikes |
| 30 • Village Pursuit | Maple Kilns | Top two and a valid lap under 70 s |
| 31 • Three Lines in Red | Solar Basin | Within 220 s and three exits on each lap |
| 32 • The Motacorn Crown | Stormglass Port | Win with ten exits and at most two strikes |

## What changed

Phases 14–20 expand the Crown Series and add weather, pit strategy, time trials and replay controls.

| Phase | Additions |
|---|---|
| 14 | Eight rounds, honours, compounds, tyre and brake temperatures, grip and brake cooling |
| 15 | Seeded showers, weather forecast, gradual grip changes, drying lines, tunnel shelter, spray and textured materials |
| 16 | Endurance, service bookings, box timers, repairs, opponent stops and a pit drill |
| 17 | Single-lap trials, saved personal ghost, distance gap and isolated records |
| 18 | Race replay, five cameras, slow motion and scrubbing |
| 19 | Fuel filler hardware, brake lines, leathers, suit seams, shoulder sliders, helmet vents and live cockpit instruments |
| 20 | Wind in the trees, bend reflectors, pit equipment, reflective wet roads and weather lighting |

## Build and test locally

From the repository root, run `npm ci`, `npm run build`, `npm test` and `npm start`. Open `motacorn.html` on the local server. The portable build requires Python 3 and the project’s esbuild package.

Use `node tests/motacorn-proof.mjs > ../proof20.json` for reproducible input traces. Each pair gives the simulation tick and the active key mask. GO is 1, tuck is 2, left is 4 and right is 8. The steering driver uses the live racing model. Timing results are scripted, not human benchmarks.

For the Playwright scripts, install Python Playwright and a WebGL 2 Chromium browser. Set SHIRE_URL to the local server address including the trailing slash, CHROMIUM_PATH to the browser executable and CAPTURES to an output directory. The browser and modes tests accept Mobile, Tablet and Desktop. The browser test also accepts Flats and Portrait. The offline test reads MOTO25 and MOTO_PROOF, defaulting to ../Motacorn-25.html and ../proof20.json. Bundle tests/motacorn-visual.js with esbuild into ../visual25.js before running the visual test. The benchmark uses the browser's normal animation clock and records viewport, drawing buffer, frame intervals and WebM output. The functional UI tests step the animation clock between rendered frames and cannot measure frame rate.


## Reproducing the frame rates

The Python timing script needs Playwright and Chromium. It uses unmodified requestAnimationFrame intervals after movement begins. It takes a screenshot after the timed interval. No video encoder runs during measurement. Set CHROMIUM_PATH to a WebGL 2 Chromium executable, and SHIRE_URL to the local server including the trailing slash. Alternatively set GAME_URL to the full address of the offline game.

```sh
TAG=Touch CHECK_DEFAULT=yes SECONDS_PER_RUN=20 python tests/motacorn-fps.py Mobile Tablet
TAG=Long CHECK_DEFAULT=yes METER=yes SECONDS_PER_RUN=60 python tests/motacorn-fps.py Desktop
```

Use QUALITY=Balanced to force Balanced graphics. Use CPU_COMPOSITOR=1 for Chromium software composition. Both test configurations use SwiftShader for WebGL. The desktop test viewport is 1366 × 768. Mobile is 390 × 844 and tablet is 1180 × 820. The functional checks also cover both rotated layouts. Use the in-game FPS meter on a physical device with normal graphics settings before release.


## On-device frame test

Choose **FPS test** in the paddock or open the [live hardware acceleration and FPS test](https://ai4betterair.github.io/ACORNSHIRE/motacorn-test.html) directly. No local server is needed. Confirm the device label, use the same orientation throughout each run and keep the tab visible. The device label only identifies the report. It does not change the graphics. The live page loads the deployed game from the same site and keeps the measurements in memory. For offline use, open Motacorn-25-Frame-Test.html in a WebGL 2 browser.

High and the resolution lock are selected by default. The page runs the included game with an isolated, temporary profile and muted engine. It uses the standard solo Open Ride, corner assist and a held throttle in rainy night conditions. The test ends if the viewport changes or the tab is hidden. Its frame chart shows completed animation intervals per second. The diagnostic labels the 60 Hz target met only when the mean is at least 59 FPS, the 99th percentile interval is no more than 20 ms and no frame exceeds 50 ms. The hardware pass also requires a recognised GPU reported by the game’s WebGL context, at least 60 seconds on High, a locked buffer matching the viewport and a moving race clock. A browser may conceal its GPU. An unknown GPU leaves the hardware result unverified. This measures animation callbacks and cannot certify physical display presentation.

Choose **Download report (JSON)** to save the browser and renderer names, viewport and rendering dimensions, clock readings, timing summary, per-second counts and raw frame intervals. The file name includes the device label and a UTC timestamp. The website does not upload results. On compatible devices, **Share JSON file** also opens the system share menu. For a sustained-load check, repeat this run three times without changing the orientation, window or graphics settings. Compare the last run with the first to check for heat-related slowdowns. Save each JSON file separately.

From the project root, rebuild the portable page, the companion test and the locked desktop benchmark with the following commands. Install Python Playwright, Chromium and the project dependencies first.

```sh
python tools/motacorn-offline.py ../Motacorn-25.html
python tools/motacorn-device.py
python tools/motacorn-review.py
export GAME_URL="file://$(realpath ../Motacorn-25.html)"
LOCK=1 QUALITY=High SECONDS_PER_RUN=60 python tests/motacorn-fps.py Desktop
python tests/motacorn-device-check.py
node tests/motacorn-report.mjs
BENCHMARK_URL=https://ai4betterair.github.io/ACORNSHIRE/motacorn-test.html python tests/motacorn-device-check.py Mobile Tablet Desktop
```

To use the portable pages on trusted home Wi-Fi, run `python tools/motacorn-local.py --host 192.168.1.25` with your own private IPv4 address. Open the printed frame test link on each device. Press Ctrl+C to stop.

The work comparison uses the separately saved build 24 HTML. The driver runs without network access when given both local files.

```sh
QUALITY=High ROUNDS=8 python tests/motacorn-work.py ../Motacorn-24.html ../Motacorn-25.html
```
