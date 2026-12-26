# Acorn Shire

[Open Acorn Shire](https://ai4betterair.github.io/ACORNSHIRE/) · [Saved games](https://ai4betterair.github.io/ACORNSHIRE/#saved) · [SPOOLWING](https://ai4betterair.github.io/ACORNSHIRE/spoolwing.html)

Acorn Shire is a community games collection from Acorn & Shine. The home page features SPOOLWING, Coastline GP and five Play Together games. Tap a heart to save a favourite in this browser. The hub and board games work without WebGL and without an account.

| Game | How to play |
| --- | --- |
| [Coastline GP](https://ai4betterair.github.io/ACORNSHIRE/gp.html) | Drive 12 cars across 12 circuits, race a friend or try the 32-level Cup or enter the four-round Endurance championship. |
| [Tic-Tac-Toe](https://ai4betterair.github.io/ACORNSHIRE/play.html?game=tic) | Connect three symbols in a row. |
| [Four in a Row](https://ai4betterair.github.io/ACORNSHIRE/play.html?game=four) | Drop counters to make a line of four. |
| [Memory Match](https://ai4betterair.github.io/ACORNSHIRE/play.html?game=memory) | Turn over two cards each turn and collect pairs. |
| [Snakes and Ladders](https://ai4betterair.github.io/ACORNSHIRE/play.html?game=race) | Take turns rolling the die to reach 100. |
| [Maths Battle](https://ai4betterair.github.io/ACORNSHIRE/play.html?game=maths) | Choose the number range and race to five correct sums. |

Each board game supports two people on this device or one player against the computer. Rounds last until the page is closed or the player leaves. The online links open [Acorn & Shine Play Together](https://acornandshine.com/play-together.html), where existing student sign-in and permissions apply. No student account or linked family data is copied here.

## Adding games

The catalogue lives in `js/library.js`. For a new standalone game, add a unique ID, title, image, tag and local href. Add its page and assets to the local server allowlist in `server.mjs`. Use a separate browser storage key for each game. The first entry is the featured adventure. The five board games use `play.html` and `js/together.js`. Test with `npm start` over HTTP so the browser can load ES modules.

## SPOOLWING


**Build an island. Pass the wind.**

A playable WebGL prototype for one to four pilots. Fly to the lighthouse, build a route, then pass the wind to a friend. The release name is provisional.

![Spoolwing title design with its three islands linked by a golden ribbon](design/screens/spoolwing-home.png)

## Play

[Play SPOOLWING in your browser](https://ai4betterair.github.io/ACORNSHIRE/spoolwing.html) on GitHub Pages. Choose **Play Campaign** for three deliveries, Emerald Valley, Coral Harbour, Skyreach Peaks, Amber Canyon and Pearl Trench or **Play as Guest** for the harbour and the original modes. Solo flights and two-leg pass and play work directly on the site. For separate devices, use the private server below.

Use a recent browser with WebGL 2 and hardware acceleration enabled. Landscape gives phones the largest flight view. Portrait has a separate control layout.

- **Solo or pass and play** — download and extract this repository and open `spoolwing.html`. The checked-in game bundle includes its runtime dependencies. For a single self-contained file of the original harbour modes, run `node offline.mjs` and open `dist/Spoolwing.html`.
- **Private room** — use Node.js 22 or newer. Run `npm start` and open [the local game](http://127.0.0.1:4173/). Try two browser profiles. Choose **Invite → Create room** on one and **Invite → Join room** on the other. Enter the host’s eight-character code before joining. The host can start a relay or a team treasure hunt.
- **Local network play** — the server binds to loopback by default. For devices on a trusted private network, set the environment variable `HOST` to the computer’s LAN address before starting the server. Both players open the same address and port. Keep the room code private. Static file hosting alone supports solo and shared-device play.

## The Beacon Run

[Open the campaign](https://ai4betterair.github.io/ACORNSHIRE/campaign.html). The campaign keeps one local save per browser, independent of harbour profiles and the earlier offline trials. Clear each delivery to unlock the next. Emerald Valley, Coral Harbour, Skyreach Peaks, Amber Canyon and Pearl Trench can also be started directly. A station saves completed legs. A reload during a leg takes you back to its start.

| Level | Route | Spools needed in each leg | Unlock |
| --- | --- | --- | --- |
| Lighthouse Post | Drive, glide | 4 of 8 | Coastal kit and coral |
| Reef Run | Boat, glide | 5 of 8 | Alpine kit and plum |
| Summit Signal | Drive, boat, glide | 6 of 8 | Gold |

Tap once per lane or use Left and Right. Hold the action button or Space for a blue raised ring. Brake for orange water rings and release for gold. The cart slows on climbs and picks up speed downhill. Boats drift in currents, and gliders bank in crosswinds. Driving allows one road change before the fifth ring. Collected spools carry over.

The Coastal kit reduces drift and the Alpine kit sharpens steering. Preview each vehicle under Accessories. Equip the brass hook for one rescue or the tempo dial for 25% slower travel. Collect the seventh spool directly to earn a rescue for the next leg. Release the brake at this ring on water.

A delivery earns one star. Collect six or more spools on every leg for another. Completing an entire short route earns the third. Replay to improve your best result.

## Level 4 · Emerald Valley

[Open Emerald Valley](https://ai4betterair.github.io/ACORNSHIRE/valley.html) or choose **04** on the campaign map. Take the jeep from the garage, deliver three parcels, cover three road surfaces and rebuild the river bridge. Visit the mountain lookout, board the skiff, find the cave blueprint, pass both flight hoops and land at the airfield. Finish the 95-second road challenge and bring the golden lens to the beacon. Ten missions award 2,350 spools in total.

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

## Garage and inventory

[Visit the garage](https://ai4betterair.github.io/ACORNSHIRE/coral.html#garage) from the campaign map, Valley pause menu or the harbour. Choose a category and tap an item to see a 3D preview. Turn rotates the preview. **Buy & equip** spends earned spools once. Owned equipment is free to swap. Every mission is playable with the twenty starter items.

- Boats, handling, rods and reels change Coral Harbour play. Try the launch for speed or the catamaran for stability. The keel reduces drift and the rudder sharpens turns.
- The garage paint colours the valley jeep and boat and the harbour fleet. Trail tyres improve the jeep's off-road speed. Jackets and packs follow the courier through all eight campaign levels. The original Accessories screen still controls helmet, scarf, kite and route kits.
- Inventory shows the 61-item collection, equipped items, cargo, catch counts and longest fish. Rewards shows earnings, spending, XP, five ranks and seven badges.
- Each new campaign star adds 100 spools. Emerald Valley and Coral Harbour each award 2,350 spools for ten missions. Each new fish species adds 80. Skyreach Peaks awards 3,200. Amber Canyon awards 3,600. Pearl Trench awards 4,000. The maximum is 16,880 spools, enough to buy all 41 upgrades for 15,720. Previous progress is credited on first use. Previously earned rewards survive a replay and cannot be collected twice.

## Level 5 · Coral Harbour

[Set sail](https://ai4betterair.github.io/ACORNSHIRE/coral.html) directly or select **05**. Follow the marina buoy, land a sand whiting, navigate the three channel gates and recover the reef net. Catch a silver trevally, load a floating parcel and deliver it to the lighthouse. Land a yellowtail kingfish, beat the 60-second sprint and dock at the marina. After docking, open Inventory to choose any of six fishing spots. Coral trout, bluefin tuna and golden snapper are available on free voyages.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Accelerate or brake and reverse | W / S or up / down | Hold Go or Brake |
| Steer | A / D or left / right | Left / right arrows |
| Toggle steering help | G | Guide |
| Interact at a slow stop | E | Gold action button |
| Cast, hook, reel or release | Space | Fishing button |
| Pause or recover | Escape or R | Pause, then Recover boat |

Guide starts enabled. Hold Go and it follows a safe course, slowing as you approach a stop. Turn Guide off to steer freely. Tap the mission title for the log. At a fishing mark, slow down until **Fish** appears. Hold to cast, release in the green zone and wait for the float to dip. Tap to hook. Alternate holding and releasing to keep tension in the green. Release your catch to resume sailing.

The single-player voyage and wallet use `spoolwing.coral.1` and `spoolwing.locker.1` in local browser storage. Continue on the same site in the same browser profile. Clearing site data removes progress. Reloading during a cast resets that cast, and reloading a sprint returns you to its start. A landed catch is recorded immediately. The original portable single-file harbour build remains separate.

## Level 6 · Skyreach Peaks

[Start a flight](https://ai4betterair.github.io/ACORNSHIRE/sky.html) from the alpine runway or choose **06** on the map. Hold Power until you lift off. With Guide on you can then release Power to cruise. Watch for the three gold actions. Guide gives you extra time to tap them. Tap the mission title to open the flight log, including your most recent in-game survey photograph.

| Mission | Task | First completion |
| --- | --- | ---: |
| First departure | Take off and clear the first hoop | 130 |
| Ridge climb | Cross the lake and ridge | 180 |
| Observatory survey | Take a photograph in range | 220 |
| Thermal lift | Climb using the rising air | 250 |
| Balloon slalom | Bank through three gates | 300 |
| Mountain post | Drop the weather kit above the village | 340 |
| Through the pass | Descend and clear the stone arch | 360 |
| Glacier dash | Complete the race in 48 seconds | 460 |
| Line up | Descend, turn north and lower flaps | 400 |
| Touch down | Land on the runway and brake to a stop | 560 |

[Open the hangar](https://ai4betterair.github.io/ACORNSHIRE/coral.html#hangar) for three aircraft. The Sunlark is the free starter. The Bramble biplane turns and lifts off at lower speeds. The Kestrel twin has the highest top speed. Fit a propeller for acceleration or speed, try lift slats or sport ailerons, and choose a trail colour. Guide limits speed around gates. Switch it off to explore the aircraft's full performance.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Add power or brake | W / S | Hold Power or Brake |
| Bank left or right | A / D or left / right | Side arrows |
| Pitch up or down | Up / down | Vertical arrows |
| Take photo, drop parcel or lower flaps | Space or E | Gold action |
| Switch Guide or camera | G or C | Guide or camera |
| Pause or recover | Esc or R | Pause, then Recover |

**Free flight** gives you manual control. Hold Power and pitch up as the aircraft accelerates. A steep turn raises the stall speed. Lower the nose and apply power to recover. For a manual landing, slow below 112 km/h, line up with the runway heading north, level the wings and keep descent below 5 m/s.

Flight progress, landing rate and best race time are stored under `spoolwing.sky.1`. The survey photograph is a frame of the game saved as `spoolwing.survey.1`. Returning from the hangar or reloading resumes at the last gate. During a race it resets to the start line. Free flight preserves mission progress. A replay retains the wallet, equipment, photograph and fastest race.

## Level 7 · Amber Canyon

[Drive into Amber Canyon](https://ai4betterair.github.io/ACORNSHIRE/canyon.html) or select **07** on the map. You can complete all ten missions with the free Trail Scout. Hold Go with Guide on to stay on the mountain road. At a stop, tap the gold button. For a manual drive, turn Guide off and watch the distance, compass map and road surface. Use Recover if you miss a gate.

| Mission | Task | First completion |
| --- | --- | ---: |
| Out of the depot | Pass the first flags | 140 |
| Field supplies | Stop at the station and load the repair kit | 220 |
| Sandstone climb | Follow the gravel hairpins to the rim | 260 |
| Rockfall rescue | Attach the winch and press Pull in the green zone | 350 |
| High crossing | Descend to Copper Bridge and cross the river | 300 |
| Generator pickup | Hitch the generator trailer | 260 |
| Restore power | Tow the generator over sand and connect it at the pump station | 470 |
| Signal ridge | Climb to the radio mast and light the beacon | 440 |
| Sunset rally | Reach the finish via Ribbon Bridge in 55 seconds | 560 |
| Homecoming | Return to the depot and park | 600 |

[Visit the canyon garage](https://ai4betterair.github.io/ACORNSHIRE/coral.html#depot) to preview the faster Dune Viper and the six-wheel Ridge Hauler, which retains more speed while towing. Sand paddles and rock tyres improve grip on different surfaces. Long-travel suspension reduces vibration and roll. The rally kit sharpens steering and braking. The steel winch widens the green zone. The power winch needs just one successful pull.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Accelerate or brake and reverse | W / S or up / down | Hold Go or Brake |
| Steer | A / D or left / right | Turn arrows |
| Interact or pull | E or Space | Gold action |
| Toggle steering help or camera | G or C | Guide or camera |
| Pause or recover | Escape or R | Pause, then Recover |

Use the mission title to review the log. The game saves each checkpoint under `spoolwing.canyon.1` in this browser. Reloading during a rally sends you back to the start line. Free drive preserves your missions and lets you switch between sunlight and sunset from the pause menu. Replay keeps your best rally time, equipment and rewards.

## Level 8 · Pearl Trench

[Start a dive](https://ai4betterair.github.io/ACORNSHIRE/pearl.html) or select **08** on the campaign map. Hold Go with Guide enabled to steer and change depth automatically. Guide slows at each station. Use the gold action to interact. On a scan, tap the digits in the order shown. A wrong digit restarts only that code. The Sun Sprat and free starter equipment can complete all 24 checkpoints.

| Mission | Task | First completion |
| --- | --- | ---: |
| First descent | Pass the gold rings down to the reef shelf | 160 |
| Reef survey | Photograph the coral garden and review it in the log | 260 |
| Lost signal | Follow the ridge and decode a buoy | 320 |
| Kelp passage | Navigate the three forest gates | 350 |
| Wreck recovery | Retrieve the power cell from the wreck | 410 |
| Vent research | Fill the sample vial at the thermal vents | 390 |
| Power the lab | Deliver the cell and sample to the laboratory | 430 |
| Pearl vault | Pass the arch and decode the pearl receiver | 490 |
| Current sprint | Complete the four-ring sprint in 40 seconds | 580 |
| Safe harbour | Follow the docking lights back to the moonpool | 610 |

[Visit the dive garage](https://ai4betterair.github.io/ACORNSHIRE/coral.html#dock). Choose the Swiftfin for speed or the Reef Keeper for steadier manual dives. Sprint drive adds speed, while stabiliser jets resist currents. Rapid ballast changes depth faster and trim ballast stops vertical motion more quickly. The wide receiver increases the detection radius of the rings. The signal reader shortens each code by one digit.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move or brake and reverse | W / S | Hold Go or Brake |
| Steer | A / D or left / right | Side arrows |
| Ascend or descend | Up / down | Vertical arrows |
| Interact | E or Space | Gold action |
| Match a sonar code | 1, 2, 3 | Number buttons |
| Toggle guidance or camera | G or C | Guide or camera |
| Pause or recover | Escape or R | Pause, then Recover |

Depth is the distance below the surface. Seabed shows the remaining clearance below your sub. Turn off Guide to practise compensating for currents. In free dive, switch between daylight and night from the pause menu. Reloading during the timed sprint returns you to its start. Replay keeps your best time and already earned spools. This browser stores checkpoint progress under `spoolwing.pearl.1` and the in-game reef photograph under `spoolwing.reefshot.1`.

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

## Coastline GP

Choose a car and paint colour. Drag across the garage or use Rotate car to inspect the model, then race with arrow keys or touch controls. For split screen, select both cars in turn. Player 1 uses the arrows and Player 2 uses WASD. Hold up to accelerate, steer towards the gold strips for extra speed and use down to brake. Automatic cruise and cornering assistance help beginners. Leave room to overtake. Contact can knock a car off line and hard impacts cut boost. Use P to pause. Solo best times stay in this browser.

The game requires WebGL 2. The published menu offers computer opponents and local split screen. Online student racing is staged separately and remains disabled. The optional embedded mode exchanges only race commands with the Acorn & Shine host. No Acorn account credentials are read by the game.

Build with `npm run build`, run `npm test`, then start the server with `npm start`. Run `python tests/gp-browser.py` with Python Playwright and Chromium installed. The test advances the simulation clock to finish races and checks simultaneous touch inputs and keyboard play.

### Endurance and pit service

Choose **Cup → Endurance**. All four races are open from the start. Each requires at least one completed stop. Your best result per round is worth 10, 7, 5 or 3 points in finishing order. Meet all four position targets to win the championship. Repeat wins do not add extra points. A missed stop earns no points or record. Progress is saved in the same browser alongside the original Cup.

| Race | Circuit | Laps | Target | Conditions |
| --- | --- | --- | --- | --- |
| Beacon relay | Lighthouse Loop | 4 | Podium | Afternoon rain, clearing towards sunset |
| Autumn ascent | Emberleaf Ridge | 4 | Podium | Mist lifts and returns |
| Redgum marathon | Redgum Range | 5 | Top two | Dust crossing the road at dusk |
| Harbour six | Docklight GP | 6 | First | Showers as sunset turns to night |

Press **B** or tap **Pit** to book the next available stop. Book more than 165 m before the end of a lap. Later requests roll forward if another stop is available. You cannot book a stop at the finish. Select **Cancel** to withdraw before automatic entry. Tap **Auto** to switch to Wet or Road tyres. Auto chooses based on the surface at the stop. Wet tyres help on soaked roads and have less dry grip. Wear builds with distance, braking and sliding.

The game brakes for a dedicated lane on the right, stays inside the divider at about 50 km/h and stops beside the numbered garages. The clock keeps running through the five-second stop. The car receives fresh tyres and panel repairs, and its brakes cool down. Existing contact counts, rail hits and lap times stay on the record. The car follows the exit arrows and merges before the timing line. Hold GO to accelerate once released. Rivals make staggered stops in Endurance. In a solo quick race you can choose whether to stop. The original Cup and split screen keep their existing formats.

### Interior and wet driving

In the garage, select **Interior** beside Rotate car. Look at the cutaway, seats, pedals and controls for your chosen car, then press Back to garage. The enclosed cars use tinted transparent glass. The open Solara RS keeps its own visible roadster seats and roll hoops. The garage shows the controls in a separate inspection view.

Rain increases the depth of standing water. At speed, crossing a deep patch temporarily reduces steering grip and braking. Watch for the aquaplaning warning and ease off before a puddle. Wet tyres help. In the cockpit, droplets build between wiper sweeps on enclosed cars. Redgum Range, Alpine Crest and Copper Canyon have lit tunnel sections. Look for steel trusses at Redgum and Docklight.

### Replay and photography

After a local race, select **Replay & photo**. The opening shot follows the final eight seconds at half speed. Choose **Full race** to start at the grid, **Finish** to revisit the closing shot, or drag the timeline to pause at a particular moment. Cycle through Cinema, Chase, Front and High views, switch cars with the car number and change playback speed from 0.25× to 2×. With motion disabled the replay opens paused.

**Photo** freezes the scene. Adjust orbit, height and distance, then select **Save PNG** to save the canvas without game controls. **Results** returns to the same standings without submitting a second finish. The silent replay uses sampled positions and reconstructed weather. Select **Save replay** before leaving the results to keep a race. It stores the race and car settings in IndexedDB on this device. Browsers with compression support use gzip. The garage’s **My races** button lists saved races, their sizes and dates. Select one to play it or choose Delete and confirm to remove it. Playback never awards extra points. Clearing site data removes local replays and progress. Private browsing and storage limits may prevent saving.

**Video** records up to 30 seconds of the current replay view. Tap Stop to save a shorter clip. The game renders a WebM file at 20 frames per second until you select Stop, reach the finish or encounter the 30-second or 56 MB limit. Slower devices can take longer to export. Clips are silent and contain only the race canvas. Browsers without WebP canvas encoding can still use Save PNG.

The trophy cabinet honours a first win, 100 km covered, the 32-level Cup and the Endurance title. Existing Cup and Endurance progress counts. Finishes, wins, podiums, distance, longest drift and pit stops count new solo results on this browser. Split-screen replays can be saved separately.

### Lighting and vehicle details

Select **Settings → Time of day → Day to night** in quick races. The sun moves as the first player's car completes two laps. Light passes through sunset around the halfway mark. The same distance sets the light when seeking through a saved replay. Shaded windows, lit rooms, roadside shrubs and secondary tree growth add depth to the circuits.

Wheel camber responds to suspension travel. The dampers resist rebound more than compression and the bump stops stiffen near the end of travel. Brake rotors glow as they heat up. The cockpit shows throttle and brake bars, compound where available, and warnings for water, high brake temperatures and body damage. Vehicle contacts move the centre of the crease according to the impact offset. The pit rig lowers four wheel guns and retracts them before release.

### Bodywork and road materials

All 12 cars have rounded shoulder sections, individual bonnet louvres and curved splitters and sills. The camera in **Replay & photo** hides a rival only if its body blocks the line of sight to the selected car. Select **Photo** and use Orbit, Height and Distance to inspect the surfaces up close.

The sun, body highlights, shadows and backlit foliage share a direction. The cars reflect a simplified strip of trees and rails along the road, so the reflections move with track position. The asphalt uses four regional aggregate mixes. Dry patches scatter light, worn tyre lines are smoother and collected water flattens the small surface bumps. Rain changes the strength of reflections from cars and lamps. **Economy** omits the extra ground plants and the projected car reflections. **Auto** also drops the ground plants if rendering slows.

### Camera, sound and graphics

Use **Settings** in the garage or pause a local race and choose **Settings**. The camera button or **C** cycles through Chase, Cinematic, Bonnet and Cockpit. Both split-screen drivers share the selected view, with independent steering, gauges and engine sound. **M** toggles sound. The volume starts at 35% and zero mutes it.

Clear, Rain, Mist and Dust change visibility, reflections and wheel effects. Choose a track’s original lighting or switch to Day, Sunset or Night. Lighting uses the original backdrop with colour grading. Each original Cup event has fixed weather, time of day and rival difficulty. Endurance uses a repeatable weather sequence. Its moving sun changes shadow direction and the wetness of the road changes tyre grip. Returning to a quick race restores the preferred conditions. Each model has an original synthesised engine with a six-speed shift pattern. The drivetrain briefly reduces power on upshifts.

Auto adjusts resolution during slow frames. Economy limits resolution, shadow detail and particles and skips speed blur. Balanced and High use fixed quality targets. The motion checkbox controls speed blur, camera roll and moving scenery. Switch it off to freeze the gondolas, turbine blades, observation wheels, race yachts and radio dishes. It defaults to off for reduced-motion users. Driving preferences are stored separately from Cup progress in this browser.

### Cockpit and trackside motion

Cockpit view has a speedometer, tachometer, gear indicator and shift lights. In a wide single-player view, switch graphics to **High** to enable the live rear-view mirror. Enclosed cars sweep the windscreen in rain with motion enabled. The open Solara has no wiper. The motion setting also controls foliage, clouds, water and suspended gondolas. Economy reduces grass density and skips wildflowers. Prototype cockpits show engine speed, tyre temperature, brake temperature and body condition. Rally dashboards pair an analogue tachometer with temperature readouts. Touring cars have twin gauges. Each model has its own upholstery and stitch colours.

### Drifting and repairs

Build speed on a straight. Enter a bend at around 60 km/h or faster, turn and tap **Drift**. On a keyboard use **Space** for Player 1 or **F** for Player 2. Release the handbrake, briefly steer against the slide and ease back onto GO. Wet roads take longer to regain grip. The distance counter stops if you straighten up or hit something. Check your longest drift on the solo results screen.

Front, rear and side impacts affect separate panels. Watch for scuffs, creases and a damage percentage under the weather display. Heavy damage adds drag. Every new race starts with a repaired car at no cost. Drift distance and damage are per race. Cup goals and saved garage parts are unchanged.

### Handling and rivals

Steering assistance and automatic cruise stay on. Holding GO opens the throttle progressively. Speed depends on gradient, aerodynamic drag and tyre load. Braking cancels turbo. Tyres have less braking force available during hard cornering. The red warning shows the direction of a tight bend. Brake on approach and ease back onto GO at the exit. Rail contact costs speed and briefly limits acceleration. Each car has four damped springs, with different tuning for each chassis. Watch the nose dip under braking and the outside wheels compress as the car turns. Crests, dips and raised kerbs change tyre loading.

Watch the tyre temperature under the weather display. Cornering, drifting and braking build heat. Rain cools tyres faster. Road, competition and all-terrain tyres have different ideal temperatures. Competition cars gain the most grip with speed. All-terrain models handle loose dust and standing water better. Avoid wet painted kerbs at speed and brake earlier if the brake fade warning appears. Brake discs cool in the airflow. These are simplified game effects.

The grip percentage is a game tuning value. Clear roads start at 100%, mist at 91%, dust at 81% and rain at 72%. Kerbs and hard turns further reduce available control. Mist limits how far ahead drivers anticipate a turn. Weather changes during a quick race exclude that run from personal records.

Select Rookie, Club or Expert in Settings for quick races. Apex, Comet and Reef use different target speeds, lines, braking thresholds and boost strategies. They anticipate bends, check traffic and commit to a passing lane. Close following in the same lane between 4.6 m and 22 m gives a slipstream benefit to human and computer drivers. Local collisions take account of vehicle size, mass, closing speed and direction. Contact is reported separately from rail hits. Cars retire from contact when they finish.

### Circuits and progression

The original four track cards show concept artwork. The next eight cards show the game engine’s rendering of each track. In the race, tyre marks follow the bends, kerbs mark the apexes and a lower chase camera adjusts for screen shape and vehicle height. The original routes and boost pads remain in place. Earlier best times are retained, although the handling model has changed.

| Circuit | Roadside details |
| --- | --- |
| Lighthouse Loop | A single white lighthouse above a rocky headland, terraced villas, palms, flowering shrubs and sailboats |
| Alpine Crest | Layered granite slopes, lakeside fir stands, mountain lodges and gondola crossings |
| Copper Canyon | Eroded sandstone, juniper, yucca, pit garages and open reservoir viaducts in late sunlight |
| Midnight Quay | Brick warehouses, a cable-stayed crossing, warm street lights, cold floodlights and broken reflections on wet asphalt |
| Skyspan Bay (1.68 km) | Twin cable-stayed crossings, sailboats and palm-lined shore |
| Cedar Pass (1.84 km) | Two climbs, three open-sided avalanche galleries and moving cable cars |
| Sunstone Circuit (1.96 km) | Covered grandstands, glazed pit garages and a ridge of spinning wind turbines |
| Prism Marina (2.04 km) | Cyan and pink illuminated arches and two rotating observation wheels with upright cabins |
| Chalkwater Run (1.88 km) | White cliffs, arched causeways and moving sailboats |
| Emberleaf Ridge (2.09 km) | Autumn slopes and covered timber bridges |
| Redgum Range (2.21 km) | Outback sweepers, a reservoir and tracking radio dishes |
| Docklight GP (2.38 km) | Freight cranes, container stacks and floodlit crossings |

The road uses variable surface roughness, grain, tyre polish and repair seams. Car shadows follow each driver and respect split-screen visibility. Foreground trees combine 3D trunks and branches with crossed foliage. Distant foliage uses lighter textured planes. Each track has its own horizon. In rain and at night, the road reflects nearby vehicles and lights. High updates the reflection every frame. Balanced uses a lower resolution and alternates frames in solo play. Economy and Auto under heavy load use the simpler road highlights.

Use **Tracks** to select any circuit immediately, including Lighthouse Loop (1.2 km), Alpine Crest (1.4 km), Copper Canyon (1.6 km) and Midnight Quay (1.8 km). Each quick race covers two laps. The **Cup** starts with four one-lap challenges. Its second round adds two-lap goals for clean driving, boosts, finishing position and a championship win. Levels 9–12 introduce wet clean driving, a timed lap in mist, a peak speed target on dust and a wet podium with a boost target. Levels 13–16 combine time, control, boosts and finishing position over three laps. Win the Level 16 rain race at Midnight Quay with six or more boosts and at most three rail hits. Levels 17–20 use Skyspan Bay through Prism Marina for two laps each. Levels 21–24 use the same routes for three laps with rain, mist or dust. Collect at least two boosts on **each lap** in Crosswind. Marina Masters requires first place, eight boosts and at most three rail hits. Each event unlocks a part. The level card shows the goal before each race. Finish a level to open the next one. You can retry or replay a level at any time.

Levels 25–28 introduce the new circuits with two-lap challenges. Levels 29–32 revisit them for three laps. Stay clear of the rails in Rising Tide, set a fast lap in mist in Ridge Pursuit and collect three boosts on each lap of Red Horizon. To win Docklight Crown, finish first in rain with at least ten boosts and no more than two rail hits. The eight rewards in order are burnished brass wheels, apricot lights, split eight spokes, Sunflare stripes, obsidian wheels, Arctic lights, fan sixteen spokes and Diamond twin stripes.

**Designs** shows the original front and rear artwork for the original six cars. The other six previews are front and rear 3D renders. Choose a model to see the playable 3D version. The Marlin has ruby paint and graphite stripes. The Ridgeline has teal bodywork, an ivory roof, amber roof lights, a roll bar and a strapped spare. The Vortex has a pearl silver finish, teal accents, a carbon wing and a finned diffuser.

The Kestrel R rally hatch pairs azure paint, white wheels and a white bonnet stripe with a high rear wing. The Skyrill S has a gold long-tail body, graphite wheels and a V-shaped rear light. The open Solara RS has violet bodywork, bronze rims, twin roll hoops and a transparent windscreen.

Brisa GT is a berry grand tourer with a choice of three roof finishes. Torren RX is a yellow all-terrain car with a roof light bar, twin rails or a smooth roof. Velune X is a lavender prototype with a choice of engine covers. Brake with its factory rear aero fitted to see the flap rise.

**Accessories** changes wheel finish, stripes, rear aero, lights, trim and spokes. The seventh menu on the Kestrel changes its roof scoop. On the Skyrill it changes rim, brake and sill accents. On the Solara it changes the upholstery between caramel, espresso and ivory. The Sable V8 has a choice of roof finishes, the Tern XR can carry a basket and the Lucent LM has an adjustable dorsal fin. These options are available immediately. Win Cup levels to unlock more common parts. Each player can keep a separate setup for each of the 12 cars. Use **Factory look** to restore only the selected car's original paint and parts. Changes save automatically and have no effect on top speed, acceleration or grip. The garage saves setups, completed levels and best solo times by Cup event or quick-race circuit and weather in this browser under `shire.gp.cup.1`. The first load imports your earlier Lighthouse Loop best. Clearing browser data removes local progress.

The automated Cup test replays steering inputs derived from the track and physics, checks a failed attempt, then verifies each level and accessory unlock. It reloads the game to check persistence and completes split-screen races on the additional tracks. Run the tests from the repository root with Node installed.
