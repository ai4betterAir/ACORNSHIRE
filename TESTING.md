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
