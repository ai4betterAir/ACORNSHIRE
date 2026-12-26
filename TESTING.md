# Spoolwing prototype checks

Tests were conducted on 25 December 2026 using Chromium with software WebGL. Touch events and screen dimensions were emulated. Real phones, physical tablets, Safari, native apps, production hosting and a public load test were outside this pass.

| Test | Coverage |
| --- | --- |
| Screen checks | Start, harbour, wardrobe, Explore, island, Studio and test flight at 1366×768, 1024×768, 768×1024, 390×844 and 844×390. Checked onscreen control bounds, output images and console errors. |
| Interaction | Local profile creation, mute toggle, rotation, colour selection, favourites, pausing and leaving a flight, cottage actions, flags, placing and rotating a checkpoint, undo, redo, deletion, save, test flight and reopening the profile after reload at 1280×720, 1024×768 and 390×844. |
| Connected play | Two separate browser sessions, a private code, sequential pilots, both team summaries, and leaving the room. |
| Logic tests | Independent saves, permitted piece and palette values, all four flight variants, wind transfer, room capacity, host handover, duplicate completion handling and cancelled relays. |

## Repeat the tests

Use Node 22 or newer. Run `npm test` in the repository. For the browser suite start `npm start`, then in a separate terminal with a Python virtual environment run the following commands.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
```

To select a subset, append one or more of `pc`, `phone`, `tablet` and `rooms`. The test uses fresh browser contexts. Set `SPOOLWING_URL` for an alternate test server or `CHROMIUM_PATH` for an installed browser. No credentials are required.

### Flight artwork and controls

Run `python tests/flight_art.py` with the server running. The optional arguments are `desktop`, `phone`, `landscape`, `tablet` and `portrait`. Set `SPOOLWING_URL` to the deployed site to test GitHub Pages. The suite checks the six screens, the expected landscape or portrait image, WebGL availability, visible button bounds and pause/return navigation for Beacon Flight, Island Relay, Treasure Hunt and a Studio test flight. Use the room test above on a Node server.

## Campaign checks

Run `python tests/campaign.py` against the local server after `npm run build`. Optional arguments are `phone`, `tablet` and `desk`. Set `SHOTS` for the screenshot directory or `DPR` for render scale. The three Chromium viewports are 390 × 844, 1024 × 768 and 1366 × 768. The phone and tablet use touch input for the menus. The pilot follows on-screen instructions with lane buttons and Space using an accelerated clock. The checks cover seven legs, equipment locks, route images, checkpoint reloads, all three rewards, nine stars and returning to the title. The run checks gameplay and layout. It does not benchmark physical hardware.

`npm test` also checks all fourteen routes, tool and kit combinations, brake thresholds, drift, slope acceleration and wave height. The independent runs use three simulation step sizes.

## Emerald Valley

Run `npm test` to check routing, rewards, checks after a reload, vehicle handling, bridge restrictions and race recovery. Run `python tests/valley.py` with the Node server running to play Level 4 from the campaign menu at 390 × 844, 1024 × 768 and 1366 × 768. To check one size, append `phone`, `tablet` or `desk`.

This Chromium test selects Guide, holds touch or keyboard acceleration, and presses the on-screen mission buttons automatically. It checks all 27 objectives in order, rewards, the timed race, saved completion, map travel and the log. `DPR` sets the renderer sampling ratio. The test advances the clock and uses software WebGL, so its results measure behaviour and layout rather than hardware frame rate.

## Garage and Coral Harbour

Run `npm test` for migration, spending, replay protection, vessel handling, the three complete boat routes, fishing failures, guide routing and race recovery. With `npm start` running, use `python tests/coral.py` for Chromium at 390 × 844, 1024 × 768 and 1366 × 768. Append `phone`, `tablet` or `desk` for one viewport. Set `SPOOLWING_URL` to the published site root with a trailing slash to check Pages. The script accepts `CHROMIUM_PATH`, `DPR` and `SHOTS`.

Each isolated browser profile starts with an empty wallet. The test checks unaffordable gear, handles all sixteen objectives, lands three species, finishes the sprint, buys equipment, selects a free fishing spot, reloads and replays. It drives the visible interface with touch or desktop input, automated action clicks and Space events. The accelerated clock and optional reduced render sampling are for software WebGL. These runs do not measure mobile hardware performance.

## Skyreach Peaks

Run `npm test` for all 27 aircraft, wing and propeller combinations, all gate restarts, the timed race, manual banking, stall recovery, the arch, terrain and landing checks. The tests also exercise migration from a pre-flight wallet, replay protection and buying all upgrades.

With the local server running, run `python tests/sky.py` or append `phone`, `tablet` or `desk`. Set `SPOOLWING_URL` to the deployed site root with a trailing slash to check GitHub Pages. The test supports `CHROMIUM_PATH`, `DPR` and `SHOTS`. Isolated Chromium contexts use 390 × 844, 1024 × 768 and 1366 × 768 CSS pixels. The phone and tablet emulate touch. Software WebGL with an accelerated frame clock and reduced render sampling tests behaviour and layout. It does not benchmark physical hardware.

The player starts with an empty wallet and the Sunlark. The test switches cameras and Guide, holds Power for take-off, lets Guide fly the route and taps the three actions. It checks all 22 objectives without a recovery, the race time, landing rate, survey image and badge. It buys the Kestrel, speed prop, lift slats and gold trails, verifies spending and balance separately, then checks the inventory, reload, free flight and replay.

## Amber Canyon

Run `npm test` for 27 combinations of chassis, tyres and springs across the three winches, all 26 checkpoint starts, surfaces, towing, pull timing, manual driving, blocked terrain, race timeout, replay credit and locker migration.

Run `python tests/canyon.py` against `npm start`, or point `SPOOLWING_URL` at the Pages root with a trailing slash. The optional selectors are `phone`, `tablet` and `desk`. Set `CHROMIUM_PATH`, `SHOTS` and `DPR` to change the browser binary, output folder and rendering scale. The test uses Chromium and software WebGL with an accelerated frame clock. Phone and tablet use touch emulation. The test holds Go or W, uses the visible action buttons and tension gauge, then checks all 26 checkpoints, rally results, the badge, purchases, inventory, persistence, free drive, lighting and replay. Hardware performance and native operating systems require separate device tests.

## Pearl Trench

Run `npm test` for all 81 submersible, thruster, ballast and sonar configurations, 24 checkpoint restarts, cargo state, wrong sonar input, manual depth and current response, surface and seabed limits, sprint expiry, replay and garage migration.

With `npm start` running, use `python tests/pearl.py`. Pass `phone`, `tablet` or `desk` for one viewport. Set `SPOOLWING_URL` to the deployed site root with a trailing slash to test Pages. The script supports `CHROMIUM_PATH`, `SHOTS` and `DPR`. The Chromium test uses software WebGL, touch emulation on phone and tablet, an accelerated frame clock, and automated interactions with the visible buttons. It checks every gate, both sonar codes, the saved photograph, wallet, badge, purchases, persistence, free dive and replay. The tests check behaviour and layout, without measuring hardware frame rates.

## Acorn Shire

Run `npm test` for the shared catalogue, game logic and server checks. With `npm start` running, use `python tests/shire.py` for Chromium checks at 390 × 844, 1024 × 768 and 1366 × 768. Pass `phone`, `tablet` or `desk` to select one layout. Set `CHROMIUM_PATH` if using a local executable and `SHIRE_URL` to test the published site with a trailing slash.

The browser checks cover favourites after a reload, SPOOLWING navigation, the eight-level map and Pearl Trench launch. They complete each board game in shared mode, restart it and exercise computer responses. A fixed memory deck and die sequence make results reproducible. The checks inspect external links without signing into Acorn & Shine.

## Coastline GP

Run `npm test` for driving, Cup goals, track geometry, accessory unlocks, legacy saves and per-car setup checks. Start `npm start` and run `python tests/gp-browser.py` with Python Playwright and Chromium. Optional arguments are `phone`, `tablet` and `desk`. Set `CHROMIUM_PATH` for a local Chromium binary and `SHIRE_URL` for a published base URL ending in a slash. Choose one of `STUDIO_ONLY=1`, `QUICK_ONLY=1` or `CUP_ONLY=1` to isolate a suite.

Set `GRAND_ONLY=1` with `STUDIO_ONLY=1` for the Brisa GT, Torren RX and Velune X. Set `SERIES_ONLY=1` with `STUDIO_ONLY=1` to focus on the Kestrel R, Skyrill S and Solara RS. The full studio suite opens each design preview, uses the car, fits parts, restores its factory look and completes a two-lap race. Quick races exercise split-screen input and solo results. Cup replays include one failed event, 32 goals and a reload to check rewards. These are emulated viewports with touch or keyboard input. The automated clock skips intermediate GPU draws while advancing physics. It does not measure hardware frame rates.

Run `LATE_CUP=1 python tests/gp-browser.py` to start an isolated browser with a returning profile with 24 completed events. The test plays levels 25–32 in order and checks locked conditions, new parts and persisted progress. Set `CUP_SHOTS` to an existing directory for gameplay frames. The Cup replay aligns the simulation with a 100 ms input clock and requires both a visible completion dialog and an updated save after every win. The Python driver uses the same road geometry as the Node pilot. No live student data is used.

Run `DRIFT_ONLY=1 python tests/gp-browser.py` to test keyboard and touch initiation, countersteer, a deliberate rail hit, damage feedback, automatic repairs, a replay and a change to rain in the cockpit. Set `DRIFT_SHOTS` to an existing output directory to capture these stages.

The handling tests exercise brake fade and cooling, tyre temperatures, wet kerbs, upshifts, stopping distance and corner speed for every model, uphill and downhill acceleration, blocked passing lanes, advance braking, lap splits, wet-weather rival pace, save migration and each part of the finale. The Cup simulation attempts all 384 car and event combinations.

The scenery tests build each circuit's banks and landmarks, check the lap seam and test triangles for intersections with a series of boxes along the driving lanes. Animated objects are tested in world coordinates at several times. Dynamics tests check suspension recovery, wheel movement on kerbs, impacts across the lap seam, momentum transfer, moving scenery and upright wheel cabins. The studio suite checks the selected circuit title and canvas label, verifies all 12 track cards decode, and checks for a track-specific facade texture in each environment. Set `GP_SHOTS` to an existing directory for screenshots during the studio run.

Use `TRACKS_ONLY=1` with the same browser test for two-lap races across the original four circuits with the original six cars. The script changes weather, lighting and graphics from Settings, cycles through all cameras and checks settings after a reload. A Web Audio analyser samples the output bus during play, mute, unmute and pause. This checks signal levels and does not assess speaker quality. Use `TRACK_SHOTS` for an existing output directory of PNG screenshots. Add `WIDE_CAPTURE=1` for a 1672 × 941 desktop capture. Each capture retains the entire viewport and HUD. The test skips intermediate draws between selected frames, then captures the actual WebGL output.

The scenery checks also cover the single lighthouse, open spans, rock and tree clearance, finite instance matrices, shadow continuity across the start line and hidden drivers. Inspect the Alpine switchback and lake views for repeating cliff patterns and a visible seam between water and backdrop.

### Endurance

Run `ENDURANCE_ONLY=1 python tests/gp-browser.py phone tablet desk` to play the four events with the normal menus, touch or keyboard booking, one cancellation, tyre selection and automated steering. Set `GP_SHOTS` to an existing directory for screenshots. Check the service timer, tyre replacement, cleared damage, changing conditions, championship points and a reload at 40/40. The test profile uses a fresh browser context. The automated clock skips intermediate WebGL draws. Use real hardware for performance measurement.

The Node tests include 48 endurance combinations plus surface transitions, tyre wear, repair history, late requests and rejection of no-stop finishes. `DRIFT_ONLY=1` exercises sliding, damage and cockpit views. `QUICK_ONLY=1` covers solo and local split screen.

### Replay, cabins and pit lane

The endurance browser run also checks all four Interior views. It captures the lane, service and exit, tunnel, bridge and wet cockpit. After Harbour six it opens the cinematic finish, restarts at the grid, changes camera and speed, seeks, adjusts all three photo controls and downloads a PNG. It follows the second car and returns to results. The saved profile must remain byte-for-byte unchanged. The tests do not upload race data or photos.

Run `node --test tests/gp-replay.test.mjs` for replay interpolation, bounded memory, end-frame retention, water depth on successive laps, all four service slots and tunnel lighting. For a manual check use a local race, follow each driver, pause over the finish and save a photo. Verify that the downloaded PNG has no game overlays.

### Saved races and video

Run `ARCHIVE_ONLY=1 python tests/gp-browser.py phone tablet desk` on a browser supporting WebP canvas encoding. Use a fresh context. The test plays a two-lap race in Day to night, saves a replay, reloads the garage, reopens the recording and seeks through changing light. It records a short clip and deletes the test replay after checking the download. Career totals must be unchanged. Set `GP_SHOTS` to a directory to save captures and clips. Use `ffprobe -count_frames` to check that each video has multiple decodable frames. The Endurance test also saves a full six-lap race and checks the trophy cabinet after reload.

The six tests in `tests/gp-career.test.mjs` cover scoring, saved poses, impact bounds, suspension settling, wheel gun timing and lighting preferences.

### Road and vehicle rendering

Run `VISUAL_ONLY=1 GP_SHOTS=/tmp/pictures python tests/gp-browser.py phone tablet desk` with an existing output directory. Each run covers the 12 tracks and the 12 stock cars once, including day, sunset, night, rain, mist and dust. Set `GP_ROUTES` to comma-separated zero-based track numbers to run a subset in a fresh context. The test uses the actual race controls, checks speed, weather, results and browser errors, and exports front and rear views on selected circuits via the photo controls. As in the other browser tests, the clock skips intermediate draws. Check the PNGs visually for clipping and gaps. Use a normal browser session for frame-rate measurements.

The rendering tests in `tests/gp-render.test.mjs` cover shell symmetry, vegetation geometry, material repeatability, light endpoints and replay sight lines.
