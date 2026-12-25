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
