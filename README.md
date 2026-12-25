# SPOOLWING

**Build an island. Pass the wind.**

A playable WebGL prototype for one to four pilots. Fly to the lighthouse, build a route, then pass the wind to a friend. The release name is provisional. KITEVERSE is the repository identifier.

![Spoolwing title design with its three islands linked by a golden ribbon](design/screens/spoolwing-home.png)

## Play

[Play SPOOLWING in your browser](https://ai4betterair.github.io/KITEVERSE/) on GitHub Pages. Choose **Play as Guest** to start. Solo flights and two-leg pass and play work directly on the site. For separate devices, use the private server below.

Use a recent browser with WebGL 2 and hardware acceleration enabled. Landscape gives phones the largest flight view. Portrait has a separate control layout.

- **Solo or pass and play** — download and extract this repository and open `index.html`. The checked-in game bundle includes its runtime dependencies. For a single self-contained file, run `node offline.mjs` and open `dist/Spoolwing.html`.
- **Private room** — use Node.js 22 or newer. Run `npm start` and open [the local game](http://127.0.0.1:4173/). Try two browser profiles. Choose **Invite → Create room** on one and **Invite → Join room** on the other. Enter the host’s eight-character code before joining. The host can start a relay or a team treasure hunt.
- **Local network play** — the server binds to loopback by default. For devices on a trusted private network, set the environment variable `HOST` to the computer’s LAN address before starting the server. Both players open the same address and port. Keep the room code private. Static file hosting alone supports solo and shared-device play.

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
