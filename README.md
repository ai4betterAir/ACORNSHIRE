# SPOOLWING

**Build an island. Pass the wind.**

A playable WebGL prototype for one to four pilots. Fly to the lighthouse, build a route, then pass the wind to a friend. The release name is provisional. KITEVERSE is the repository identifier.

![Spoolwing title design with its three islands linked by a golden ribbon](design/screens/spoolwing-home.png)

## Play

[Play SPOOLWING in your browser](https://ai4betterair.github.io/KITEVERSE/) on GitHub Pages. Choose **Play Campaign** for three deliveries and an open-world adventure or **Play as Guest** for the harbour and the original modes. Solo flights and two-leg pass and play work directly on the site. For separate devices, use the private server below.

Use a recent browser with WebGL 2 and hardware acceleration enabled. Landscape gives phones the largest flight view. Portrait has a separate control layout.

- **Solo or pass and play** — download and extract this repository and open `index.html`. The checked-in game bundle includes its runtime dependencies. For a single self-contained file of the original harbour modes, run `node offline.mjs` and open `dist/Spoolwing.html`.
- **Private room** — use Node.js 22 or newer. Run `npm start` and open [the local game](http://127.0.0.1:4173/). Try two browser profiles. Choose **Invite → Create room** on one and **Invite → Join room** on the other. Enter the host’s eight-character code before joining. The host can start a relay or a team treasure hunt.
- **Local network play** — the server binds to loopback by default. For devices on a trusted private network, set the environment variable `HOST` to the computer’s LAN address before starting the server. Both players open the same address and port. Keep the room code private. Static file hosting alone supports solo and shared-device play.

## The Beacon Run

[Open the campaign](https://ai4betterair.github.io/KITEVERSE/campaign.html). The campaign keeps one local save per browser, independent of harbour profiles and the earlier offline trials. Clear each delivery to unlock the next. Emerald Valley can also be started directly. A station saves completed legs. A reload during a leg takes you back to its start.

| Level | Route | Spools needed in each leg | Unlock |
| --- | --- | --- | --- |
| Lighthouse Post | Drive, glide | 4 of 8 | Coastal kit and coral |
| Reef Run | Boat, glide | 5 of 8 | Alpine kit and plum |
| Summit Signal | Drive, boat, glide | 6 of 8 | Gold |

Tap once per lane or use Left and Right. Hold the action button or Space for a blue raised ring. Brake for orange water rings and release for gold. The cart slows on climbs and picks up speed downhill. Boats drift in currents, and gliders bank in crosswinds. Driving allows one road change before the fifth ring. Collected spools carry over.

The Coastal kit reduces drift and the Alpine kit sharpens steering. Preview each vehicle under Accessories. Equip the brass hook for one rescue or the tempo dial for 25% slower travel. Collect the seventh spool directly to earn a rescue for the next leg. Release the brake at this ring on water.

A delivery earns one star. Collect six or more spools on every leg for another. Completing an entire short route earns the third. Replay to improve your best result.

## Level 4 · Emerald Valley

[Open Emerald Valley](https://ai4betterair.github.io/KITEVERSE/valley.html) or choose **04** on the campaign map. Take the jeep from the garage, deliver three parcels, cover three road surfaces and rebuild the river bridge. Visit the mountain lookout, board the skiff, find the cave blueprint, pass both flight hoops and land at the airfield. Finish the 95-second road challenge and bring the golden lens to the beacon. Ten missions award 2,350 spools in total.

**Start with Guide** assists with steering and flight altitude. Hold Walk or Go to move, slow near each marker and tap the gold action. Steering manually overrides the guide. The guide points directly to the next marker. If you take a detour, steer around buildings yourself or select **Pause → Recover vehicle**.

| Action | Keyboard | Touch |
|---|---|---|
| Move and turn | W, A, D or arrows | Walk or Go and turn arrows |
| Brake and reverse | S or Down | Brake |
| Interact, board or exit | E | Gold action button |
| Climb or descend | Space or Shift | Climb or Dive |
| Camera, headlights, guide | C, L, G | Camera, Lights, Guide |
| Map, pause, recover | M, Escape, R | Map, pause button, Recover vehicle |

Open **Free explore** to visit the garage, marina, island, runway or lookout via the map. Before completion this is a separate excursion. Use **Pause → Return to missions** to resume. Completing the journey retains the jeep and station access, adds the explorer pack trim and improves off-road traction.

The valley has a separate browser save under `spoolwing.valley.1`. It reads the campaign's chosen colours. Completed tasks persist, and reloading during the timed challenge sends the player to the starting line. The valley is a single-player experience. The portable original harbour file does not include it.

## Controls

| Screen | Things to try |
| --- | --- |
| Start | Play as Guest, create a local player, reopen a saved profile or mute effects. |
| My Courier | Rotate the model. Pick a helmet, scarf, outfit, pack and kite. Save Look applies the colours to your pilot. The kite appears in flight. |
| Spool Harbour | Walk using WASD, arrow keys or the stick. Jump with Space or the arrow button. Choose Fly, Explore, My Island or Studio. Sunny and Moss are guides until a room is joined. |
| Explore | Pick Beacon Flight, Island Relay or Treasure Hunt. Save a favourite with the heart. Friends shows the relay. |
| My Island | Enter House opens the cottage controls. Review scores in Storage, change flags in Decorate or launch a flight. |
| Studio | Pick one of six pieces and tap a free square. Select a piece to turn, move or delete it. Tap the counter for help. Test Flight uses the current draft. Save keeps the layout. |

Steer with A/D or the left and right arrows. Hold Lift, Space or Up to climb. Escape goes back or pauses. Touch users can hold two controls at once. In Beacon Flight, collect four rings. In Treasure Hunt, collect three chests. Completing a challenge earns a pennant.

In a relay, the pilot flies their island while the rest of the group waits. A high ring, arch or checkpoint gives the next pilot a starting speed boost. A private room uses the saved courses in join order. Pass and play uses the first player's layout and a sample second leg. See [the design notes](DESIGN.md) for the longer-term proposal.

## Scope and limits

- Profiles are local saves in this browser. Anyone using the same browser can select them. There is no password, cloud account, recovery service or cross-device sync. Clearing site data removes progress. Local file storage varies by browser.
- Rooms use an in-memory Node service. A code admits its holder until the room closes or fills. Positions update periodically. Flight results come from each player's browser. A departing pilot cancels an active relay. Inactive sessions expire after a minute. There is no public directory, free text, voice or upload feature.
- Intended for supervised private testing. Public multiplayer hosting, moderation, guardian controls, production identity and authoritative score verification remain outside this build. No third-party game service is required.
- Artwork combines illustrated backgrounds with real-time 3D couriers, a grid editor and flight scenes. The approved [screen studies](design/screens) are visual references. See [asset origins](PROVENANCE.md) and [test coverage](TESTING.md).

## Development

The Node server uses only built-in modules. To rebuild after changing `src/`, run `npm ci` then `npm run build`. Run `npm test` for the simulation and room tests. No API key is needed.
