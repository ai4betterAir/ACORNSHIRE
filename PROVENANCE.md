# Artwork origins and review notes

## Spoolwing prototype

The approved Spoolwing wordmark and title study are in [art/spoolwing.png](art/spoolwing.png) and [design/screens/spoolwing-home.png](design/screens/spoolwing-home.png). Both were generated for this project. The game uses WebP versions of the mark, four AI-edited background plates from this project and three UI art sheets from the original studies. The 3D models and course geometry are constructed in the game source. Sound effects use synthesised tones. No third-party game assets are included.

The earlier names below describe design history. Spoolwing is the chosen working name pending any further release checks.

| Included resource | Source | Licence |
| --- | --- | --- |
| Three.js, including geometry utilities | [three.js](https://github.com/mrdoob/three.js) | [MIT](licences/three.txt) |
| Interface icons | [Lucide](https://lucide.dev/) | [ISC and MIT notices](licences/lucide.txt) |
| Nunito Latin 900 | [Fontsource](https://fontsource.org/fonts/nunito) | [SIL OFL](licences/nunito.txt) |

## Flight scenery

The lighthouse coast, alpine lake and tropical lagoon are original AI-generated background art made for this project. Each has a landscape and portrait composition. The browser uses the WebP versions in `art/`. No location photography or assets from another game were used as source images. The moving glider, courier, balloons, piers, course objects, clouds and landing beacon use procedural geometry or textures in `src/world.js`. The cliffs and distant water are scenery and cannot be explored separately.

## How the six original images were made

The images were AI-generated for this project's design exercise. The initial illustration established the helmeted pilot, coastal workshops, glider, lighthouse and colour palette. The project’s own illustration and subsequent menu and harbour studies served as visual references for the series. No external game screenshots, source code, character models, music or asset packs were supplied for these screens.

The public entry screen replaces an earlier draft title with three islands connected by a gold ribbon. The other five images are the original design exports. All six are 1672 × 941 PNG files. The [checksums](design/screens/SHA256SUMS) identify these exact versions.

## Design review

Flying between islands, passing through rings and carrying parcels appear in other games. The [Cloudline Courier listing](https://play.google.com/store/apps/details?id=com.asdf.cloudlinecourier) illustrates this overlap. We make no claim to those ideas. The proposed focus here is a course assembled from friends’ individual builds, where a choice on one island changes how the next island plays. See the [handover example](DESIGN.md).

The draft title has an [existing game listing](https://play.google.com/store/apps/details?id=com.g4studio.puzzle.kitewake). The repository identifier also appears in the description of a [creative writing app](https://www.takeoverbeirut.com/imagine-liberation). These references document a preliminary check and were not used as art inputs. Neither name is approved for release.

## Before release

- Check the proposed name, spelling variants and emblem in relevant markets. Start with [IP Australia’s trade mark search guidance](https://www.ipaustralia.gov.au/trade-marks/search-existing-trade-marks). A preliminary search cannot establish clearance.
- Review the final character silhouette, interface, level layouts and sound independently for close similarities. Replace anything of uncertain origin.
- Record the creator, source, date, licence or permission, modifications and attribution requirements for each production asset. Keep the underlying evidence with the project records.
- Retain the source files and design decisions for the production artwork. These previews alone do not establish exclusive rights.

## Reuse

No standalone licence to redistribute these illustrations or use them in another product is offered here. Contact the repository owner about reuse.

## The Beacon Run

The fourteen route thumbnails in `art/path*.webp` were rendered from this game using its Three.js scenes and the project's existing coastal, reef and alpine backdrops. The cart, skiff, wheels, equipment, island geometry, gate markers and kite trails are built in code. The workshop preview renders the player's selected colours and the same attachments used during play. No models from another game were imported.

## Emerald Valley

The landscape, roads, buildings, jeep, terrain, water, markers, bridge and beacon are generated in code in `src/valley-view.js`. The courier, glider and skiff use the existing project models in `src/world.js`. The minimap uses the same road and landmark coordinates as gameplay. The implementation uses the project's bundled Three.js and Nunito resources.

## Coral Harbour

The islands, palm trees, docks, lighthouse, fishing tackle, fish, navigation markers, surface shader and boat modifications are built in code in `src/coral-view.js`. The garage uses the existing workshop illustration, jeep, faceless courier and skiff. The shared Three.js, Lucide and Nunito licences remain in `licences/`.

## Skyreach Peaks

The aircraft, propellers, airfoils, cockpit, wheels and tails are original procedural geometry in `src/aircraft.js`. The same models appear in the hangar and in flight. The terrain, clouds, runway, airport, balloons, observatory, arch, gates and parachute are built in `src/sky-view.js`. The level uses the project's existing faceless courier and local Three.js, Lucide and Nunito resources. The photograph in the flight log comes from the rendered game canvas.

## Amber Canyon

The route, terrain, cliff layers, water, clouds, workshops, vegetation, bridge structures, vehicles, trailer and recovery equipment are generated from code in the canyon and truck modules. The level uses the existing courier, logo, fonts, garage background, Three.js and Lucide icons. No external vehicle models or new texture downloads are required.

## Pearl Trench

The submersibles, reef, terrain, wreck, laboratory, kelp, fish and equipment are original procedural meshes. Water light patterns, particles, surface shading and depth haze use code in the Pearl Trench renderer. The survey image is captured directly from the 3D game. Existing assets include the courier, garage background, logo, typefaces and Lucide icons. No third-party game assets were added.

## Acorn Shire

The five Play Together games are adapted from the [Acorn & Shine public deployment](https://github.com/ai4betterAir/AcornShine-Public/tree/d6040c9bae9d4af8e164a67eb3dc35c60c36bb60). They reuse its strategy modules, worker, board rendering, game artwork, logo and wood texture. The Shire version keeps local and computer play, adds a maths number selector and links out to the original service for approved online play. The Shire acorn doorway icon is an original SVG. SPOOLWING retains its existing title art and logo.

## Coastline GP

The cars, Lighthouse Loop, lighthouse, bridge geometry, boats, race interface and signs were built for Acorn Shire. The catalogue image is a WebGL render of the game. The first four circuit cards use the approved concept illustrations, generated for this project with OpenAI image generation. The races render the circuits in WebGL. The original bay and harbour panoramas, palm, hibiscus shrub and asphalt textures were generated for this project with OpenAI image generation and encoded as WebP. The game uses the existing Three.js and Nunito resources.

The three additional routes and their scenery, vehicle parts, and the speedster, rally truck and prototype are original Three.js geometry. The alpine, canyon and harbour night panoramas and the isolated alpine fir were created with OpenAI image generation and encoded as WebP. The locations and models are fictional. The villa, lodge, workshop and warehouse facades, plane tree, juniper, yucca, flowers, stone, sandstone, granite and ground textures were generated for these circuits with OpenAI image generation and packaged as individual WebP assets. Only the materials for the selected circuit are loaded into the race scene.

The Marlin GT, Kestrel R, Skyrill S, Solara RS, Ridgeline X and Vortex P1 design sheets were generated for this game with OpenAI image generation and encoded as WebP. The Design studio shows these as concept art. Their playable 3D counterparts are built from original body sections, glazing, trim, lights, wheel and accessory geometry in the GP source files. The garage and race use the same geometry.

Skyspan Bay, Cedar Pass, Sunstone Circuit and Prism Marina use new centreline layouts and structures built for this game. Their four panoramas were made for Coastline GP with OpenAI image generation and encoded together in art/gp-horizons.webp. They reuse regional foliage, building and road materials. The moving cable cars, turbines, observation wheels, shutters, vents, doors and braking boards use original geometry. The extra circuit cards and the Sable V8, Tern XR and Lucent LM design sheets are WebP captures of the project’s own WebGL renderer. The three new chassis, body panels, glazing and fittings are generated by the car modules. Engine sounds use the existing Web Audio synthesiser.

The additional cockpit dials, wiper, mirrored rear camera, deformed bodywork, tyre trails, folded grass and shrub leaves, wind animation, moving cloud layer and wave geometry are made in code for Coastline GP. The new effects use existing project assets and Three.js.

The three additional models (Brisa GT, Torren RX and Velune X), accessory meshes and four circuit layouts were built for Coastline GP. Their design previews and the Chalkwater, Emberleaf, Redgum and Docklight cards were rendered with the game's WebGL models. OpenAI image generation provided the four background landscapes in `art/gp-expanse.webp`. The sailboats, arches, trusses, antenna dishes and port infrastructure use procedural geometry.

The Endurance pit rig, service sign, detailed body fittings, cockpit controls, branch and flower geometry, surface shaders and impact particles are generated by project code. The update reuses the existing track horizons and foliage textures.

The cabin cutaways, garage blocks, pit lanes, tunnel sections and truss spans use original procedural geometry. The rain beads, puddle rings and water mask are generated by shaders. Photo mode exports the rendered WebGL canvas and uses no external imagery or recording service.

The additional tyre and rotor geometry, paint highlights, contact deformation, animated wheel guns, sun, building details, window lights, extra vegetation and trophy icons are original procedural work. Browser recordings use the game canvas only. No new external models or recordings were added.

The updated car sections, bonnet vents, splitters, skirts, palms and understorey are original meshes generated in code. The aggregate textures are generated from seeded grain heights. The reflection strips reuse the game's existing tree images at the tree positions along each circuit. This release adds no third-party art, vehicle meshes or brand marks.
