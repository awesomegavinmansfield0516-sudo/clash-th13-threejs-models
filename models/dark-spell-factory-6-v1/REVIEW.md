# Dark Spell Factory · Level 6

**Review grade: close, not identical.** This is an original procedural three.js model, not an imported or traced game mesh. The reviewed state is idle.

## Tier and exact-level references

- [Supercell’s February 2024 update](https://supercell.com/en/games/clashofclans/blog/release-notes/february-2024-update-patch-notes/) introduced the Overgrowth Spell at Dark Spell Factory 6, unlocked at Town Hall 12. [House of Clashers’ current tier table](https://houseofclashers.com/home-village/army-buildings/dark-spell-factory) lists level 7 at Town Hall 14, making level 6 the TH13 cap. [Goblins Farm’s footprint listing](https://goblinsfarm.com/wiki/buildings/dark-spell-factory.html) gives 3 × 3 tiles.
- [Primary level-6 artwork, 1080 × 861](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/army-buildings/dark-spell-factory/normal/level-6.png); [independent level-6 crop, 83 × 72](https://img.houseofclashers.com/images/dark-spell-factory/dark-spell-factory-level-6.f9f95ff3d70a.webp). Both show substantially the same pose. The scene did not invent a separate roof or chimney: this artwork shows an open furnace and a low elbow/spout, not an enclosed roof.

## Geometry and palette

The body is a closed, chamfered soot-dark casting with an angular crown, four warm-gold lip quadrants and four raised gold pins in slate caps. The deep crimson basin is an actual welded concavity with an uneven triangular bed, not a flat top or mapped artwork. There are deep burgundy uprights, cast gold side shields, a near gold toe and two attached gold wedges, individual grey chain links and a U-link across the near brass pin. The right brass ferrule leads into a lower dark curved pipe above an irregular ash-olive stone. Dark stones and small debris at the lower left are separate, grounded solids; the close comparison background remains white.

Reference image medians used as checkpoints, in sRGB (not raw albedo): upper lip yellow 254/207/68; dark amber side 151/96/20; reflected red 161/71/72; dark red 149/40/35; gray upper clasp 136/134/131; burgundy column 30/5/8; black metal shade 41/35/29; pale stone 157/145/119. The subtle brew highlight and wear are generated in the shader and mesh colors. Both a white Classic render and a separately labeled green-terrain check are included so darkness or washed-out metal can be reviewed against different ground values.

## Performance and integration

**3 × 3 nominal tiles**, +Y up, +Z front, ground-center origin, one unit per tile. Physical height about 1.37 tiles. Use the nominal tile occupancy rather than the tight mesh bounds for layouts.

| LOD | Triangles per model | Shared materials | One copy, no/with shadows | Four instanced, no/with shadows |
| --- | ---: | ---: | ---: | ---: |
| Full | 8,058 | 7 | 7 / 14 | 7 / 14 |
| Reduced | 6,140 | 7 | 7 / 14 | 7 / 14 |

Counts are for the model only and use one directional shadow pass with all copies visible. Use createDarkSpellFactory6(THREE, { detail: true }) or set detail: false. For many placements use instanceDarkSpellFactory6(THREE, placements, { detail: false }) with an array of THREE.Matrix4 transforms. Geo/material batches are shared. The raw named parts are available with batch: false for inspection, not for phone rendering.

## Matched review and remaining differences

**22 distinct matched comparisons**, using the primary color artwork, an independent crop, phone-scale inspection and rear/orbit views. Calibration used the crown, side pins, fortification widths, near toe and spout as anchors. This count excludes repeated exports, package checks and orbit-only screenshots.

- **Rim and basin:** the model’s gold lips are more uniformly beveled and several rim corners are still rounder. The original’s ruby reflection is a stronger, sharper patch, with flatter adjacent facets and deeper, less regular wine-red inner walls. The model’s glossy red patch is softer.
- **Dark casting and fixtures:** the grey shoulder band is more continuous and regular. The reference crown plates, pins and links have less uniform highlights and rougher seating. The near chain, and the angular shoulders and gold inserts by the side piers, differ somewhat in profile and facing angle.
- **Spout, footprint edges and finish:** the exposed elbow has a cleaner bend and narrower ferrule; its shadow and relationship to the pale stone are approximate. The reference stone has a slightly less regular outline and warmer gray, and its tiny debris/contact fringe is more irregular than the reconstructed ground contact. The front toe and its flanking gold wedges have cleaner turns.
- **Inferred:** rear pier footing, rear chain mounts, concealed crucible underside and fasteners, hidden pipe path, and the reverse-side edges and color transitions of the gold shields. The full geometry continues behind the visible equipment, but these surfaces are not independently reference-verified.

## Preview and checks

- Open **preview.html** from the extracted archive. It contains the bundled three.js viewer, works offline, and links to the included side-by-side if the public image can’t load. Without WebGL, the two static renders remain available.
- Use **Next angle**, **Rear view**, **Cauldron close-up**, **Pipe close-up**, **Reset view**, **Try reduced detail**, and the Classic terrain link. The clean white presentation is the default; green terrain is labeled separately.
- **preview-module.html** is the editable served entry. For Node/source verification: install pinned three.js 0.180.0 with npm ci, then run npm test. verify-render.html runs actual WebGL counts independently of the terrain.
- The archive documents extracted desktop/mobile viewport and offline tests and the no-WebGL fallback in RENDER-VERIFICATION.json. Mobile tests are emulated viewports, not a physical phone test. Public reference artwork is used only in review images, never as a model texture or model asset. The MIT license for Three is included.
