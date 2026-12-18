# Archer Tower 19 v1 · Delivery review

**Grade: close, not identical.** Start: **20:10:00 CST Thu 2026-12-17**. Hard cap: **20:40:00 CST**. ZIP: `archer-tower-19-v1.zip`. Review images: `archer-tower-19-comparison.png` and `archer-tower-19-classic.png`. No spend and no extra-usage credits.

## Reference and variant

- Matched the standard [Level 19 Fandom catalog still](https://static.wikia.nocookie.net/clashofclans/images/4/49/Archer_Tower19.png/revision/latest), 190 × 245 at source. [Catalog mirror](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/archer-tower/normal/level-19.png) has identical raster bytes and is not counted as an independent visual source.
- Cross-checked the [2020 launch render](https://i.imgur.com/xWQA6lU.png), published with the [October update notes](https://ar.clashchamps.com/2020/10/12/the-clash-of-clans-autumn-2020-update-is-here-read-the-full-patch-notes/). It confirms the open timber deck, extended ice shoulders, dark metal under gold, and the bright low wedge detail. Its pose and ground treatment differ; the catalog takes priority in the front comparison. Fast/geared builds are not a color or part reference for this model.
- [Clash Masters TH13 catalog](https://clashmasters.app/items/buildings/archer-tower/?th=13) lists 3 × 3 and cap level 19; [House of Clashers TH13 calculator](https://houseofclashers.com/your-village/buildings-calculator/town-hall-13) lists eight. [CoC Map](https://cocmap.com/fr/clash-of-clans/unit/archer-tower-home-village) also describes the enlarged icy corners and lowered dark edging with gold.
- Both reference views show the standard tower as an **open fighting deck, not a canopy or a roof**. Kept it unoccupied as in the catalog and retained an inert anchor for the planner. No invented figure, pose, weapon state or animation; no fast mode, alternate state, or damage.
- No game mesh, texture, sprite projection or asset extraction. Procedural geometry and vertex color are the model; the two source images are only visible as comparison insets. The photo match is a visual angle/scale match, not recovery of a game camera or lighting rig. `REFERENCE-FIT.json` records the projected width-to-height diagnostic: 0.792 delivered, down from 0.856, against 0.761 catalog and 0.773 launch. This is one mask measurement, not a fidelity score.

## Scale and integration

- `createArcherTower19`, `instanceArcherTower19`, `batchArcherTower19`; metadata `archerTower19Spec`, cleanup `removeArcherTower19`. One tile is one unit, **3 × 3** footprint, ground origin centered at **(0, 0, 0)**, **Y up, +Z forward**. Cardinal rotations checked. Use the planner's authoritative grid for occupancy.
- Mesh height **2.601 units**, an inferred scale from the front proportions, not a game measurement. Roughly **2.70×** the existing Wall 14 straight crest including the ripple (0.964) and **83%** of the Barracks 15 mesh height including the pole (3.125). Exact bounds and read-only measurements of those versions in `SCALE-VERIFICATION.json`. The plinth and toe soles reach Y=0; no game grass baked into the model.
- `detail:false` keeps the four ice shoulders, open deck, faceted slate boots, gold and dark armor, green drops and turquoise frame; it removes small bevel tiers, fine grain, part of the fringe and inferred hidden braces, and simplifies fasteners and faceted variation. Recommended for the full base. The full variant earns its additional triangles at close zoom, not from extra material calls.

## Render cost

| Geometry | Triangles, one | Triangles, eight | Triangles for eight with one directional shadow pass |
|---|---:|---:|---:|
| Full | 7,312 | 58,496 | 116,992 |
| Reduced | 3,608 | 28,864 | 57,728 |

One indexed vertex-color mesh and **one shared material** across both detail levels and all placements, with **zero model textures**. In an isolated Three renderer, one tower is **1 call / 2 with one directional shadow pass**; eight instanced towers are still **1 / 2** in either LOD. Eight separate meshes are **8 / 16**. Shadow numbers exclude scenery and other passes; renderer-created shadow maps are not textures supplied by this asset. The reduced variant cuts base-pass triangles by **50.7%**. If the host uses both LODs at the same time, it needs one instanced batch per active LOD, not one for the mix. A measured four-full/four-reduced split uses 43,680 triangles and 2 calls before shadows, 87,360 and 4 including the shadow pass.

## Verification

- **84 captured passes**: `COMPARISON-LOG.md` and `iteration-atlas.jpg` distinguish geometry edits from camera, lighting, presentation, and LOD checks. Late passes narrowed the overall footprint of the visible body without moving its tile origin or height, corrected the studio key direction, widened the individual ice shoulder tips without enlarging the frame, and reintroduced a fine dark-toe edge break at full only. `ITERATION-MANIFEST.json` ties each documented pass to an actual capture and gives reference SHA-256 fingerprints.
- `GEOMETRY-VERIFICATION.json`: module syntax/API, bounds and cardinal rotations, shared resources, index and normal checks, anchor and batching.
- `ASSEMBLY-VERIFICATION.json`: contact rays hit the four feet and center at Y=0, overhead rays hit the open floor rather than a canopy, and eight sampled 3 × 3 occupancies are non-overlapping.
- `WEBGL-VERIFICATION.json`, `CAPTURE-VERIFICATION.json`: directly opened the standalone HTML from disk in Chromium with the test context offline, desktop and 390 px, full and reduced, front/rear/Classic/close/far, no external requests, page exceptions or console errors. Controls were exercised directly, and programmatic full/reduced changes were checked against the visible selector. The captures include White Classic, 390 px in both detail modes, rear/underside, and eight in a 44-tile board with neutral placeholders only for scale. The proof scene isn't a change to Duet's scenery or app.
- `INTEGRATION-VERIFICATION.json`, `PARITY-VERIFICATION.json`, `LOD-VERIFICATION.json`: renderer draw/triangle counts, eight loose vs. instanced appearance, standalone vs. modular pixel parity, and silhouette checks at multiple azimuths and pitches. `PERFORMANCE-VERIFICATION.json` adds a software-based eight-tower timing diagnostic; it is not a phone benchmark.
- These tests verify standalone behavior, cost and layout in Chromium/SwiftShader, not touch-device GPU performance, Safari support, or the integrated attack scene's 30 fps floor.

## Polish list

- **Ice and inner rail:** edges and mottling still more regular; catalog shoulders are broader and rougher at a few ends and have stronger local blue/white highlights. The narrow lilac/silver inner rail is smoother and has less abrupt hue breaks and scratches; camera fit gives the mouth of the deck a slightly different projected depth.
- **Deck and timber:** the teal floorboard lighting and seam widths differ; the modeled posts have more orderly grain than the rendered reference and lack its fine uneven staining.
- **Gold and armor:** paired clamps, dark plate steps, and brass split fins are simpler; their nicks and bevel spacing are more regular. Low brown/slate joints are simplified and metal values are not an exact match.
- **Green drops and feet:** tapered ragged hems and gentle folds were recreated by observation. Exact hem cuts and whether every hanging surface is fabric are not verified. Some slate toe breaks and turquoise wedge facets are smoother and more symmetric; grass fringing in the catalog was not built into the mesh or texture. The base has simpler corner chips and joins.
- **Inferred surfaces:** rear panels use the same structural language, but unseen fastener placement, back fringe, hidden joinery around the gallery, underside braces and how the closed chassis is assembled are plausible rather than confirmed. Exact game height/ref lighting are also unknown.
