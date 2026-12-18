# Pet House 4 · War Base Lab · v1 review

**Grade: close, not identical.** Original procedural reconstruction of the static, placed level-4 exterior. One tile is one world unit, Y is up, the footprint origin is at ground center and the kennel faces +Z. This is a **Town Hall 14 extension**, not something to place in the Town Hall 13 backdrop.

## Verified subject

- [Supercell's TH14 release notes](https://supercell.com/en/games/clashofclans/blog/release-notes/full-patch-notes-th14-update/) establish the unlock at Town Hall 14 and its initial four levels. Level 4 unlocks Unicorn.
- [House of Clashers' TH14 building table](https://houseofclashers.com/your-village/buildings-calculator/town-hall-14) gives level 4 as that Town Hall's cap. The [pinned building record](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/data/home/army-buildings/pet-house.json) records **0** at TH13, **1** at TH14, **3×3** placement, and the first four upgrade requirements at TH14. Level 5 requires TH15.
- [Exact level-4 front render](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/army-buildings/pet-house/normal/level-4.png), cross-checked against the bottom-right image in [Supercell's four-level progression](https://supercell.com/en/games/clashofclans/es/blog/game-updates/meet-the-hero-pets-1-3/). Both are effectively the same view, not independent rear coverage. The small source images do not resolve all surface detail.
- Exterior differences are tied to the building level. Level 4 adds the **gold roof fasteners on blue-grey plates and the rainbow** to the roost/antenna, pavers, tracks and red bowl. The layout model is one fixed exterior, not one variant per assigned pet. Build/upgrade overlays, pet characters and incidental animation are out of scope and not shown. The queue had no specified level, so level 4 is the selected cap at the first eligible Town Hall.

## Comparison and observation

34 distinct matched WebGL renders, detailed in [COMPARISON-LOG.md](COMPARISON-LOG.md). Passes covered silhouette, massing, relative roof slope, door and roost placement, palette/lighting, floor seams, tracks, and bowl/rainbow scale. The final reference panel is scaled uniformly. The reconstruction uses approximately −43° azimuth and 45° elevation; the source's exact camera and light rig aren't known. The official progression image served as a separate level check. The review image alone contains a reference panel; no game pixels, textures, models, shaders or binaries are used by the building or preview.

**Observed:** asymmetric single-pitch jade roof; blue-grey plate faces and three visible gold fasteners; deep timber entrance with a thick red bedroll; cast slate-blue timber shoes; a small raised roost with a recessed arch and capped antenna; pale wavy-edged pavers and dark chipped stones; one large paw and two curved hoof marks; red bone-marked bowl with grey tool heads and a raised multicolor rainbow. The marks are separate original geometry conformed to the stone faces, not a projected game decal. Colors were checked on patches of roof plate, red roll, paving and shoes, then corrected in the WebGL lighting.

**Inferred:** back and far side of the kennel and roost, their board lengths and end grain, roof and platform undersides, hidden roof fastener and metal-plate junction, rear post hardware, depth of the entrance and roost interior, backs and contact ends of the rainbow and bowl tools. These are modeled but cannot be seen well enough in either reference to verify.

**Remaining differences for polish:**
1. The green eave and plate facets are straighter and more evenly beveled than the reference. The roof fasteners read as cleaner discs, with weaker localized steel highlights.
2. The roost canopy is squarer and its timber, antenna mount and lower shoes show more regular seams and less weathering. The entrance bedroll remains a little wider and cleaner.
3. The paving margins and paw/hoof stamps are more regular and less deeply shaded. The bowl tools are less sculpted, and the rainbow reads flatter at the reference angle and is more visibly separated from the bowl.
4. The rear, underside and concealed joinery are inferred, not reference-verified.

## Performance

| Measurement | Full | Reduced |
|---|---:|---:|
| Logical tile footprint | 3×3 | 3×3 |
| Triangles for one model, before shadows | 14,329 | 10,681 |
| Triangles for four instances, before shadows | 57,316 | 42,724 |
| Vertices after exact welding, one model | 28,000 | 22,465 |
| Shared materials across either detail mode | 7 | 7 |
| WebGL calls (one model, no shadows / one directional shadow pass) | 7 / 14 | 7 / 14 |
| WebGL calls (four instanced copies, no shadows / one directional shadow pass) | 7 / 14 | 7 / 14 |

Measurements exclude scenery and floor, and use WebGL render counters. These aren't measurements of Duet's complete scene or frame rate. The planner reservation is not the visual AABB: the measured full envelope is about **3.31 × 3.71 × 3.11** units (W×H×D). The largest overhang is the roost canopy above grade, not an extra placement cell. Outer trim stones can slightly overhang the tile boundary. Reduced removes independent wear details and uses fewer facets on small props and stone marks. Both levels share the seven materials and have no downloaded texture dependencies.

## Use and verification

- Extract the ZIP and open **preview-standalone.html** in a WebGL 2 browser, directly from disk. No server or network needed. Use **Detail**, **Turn 45°**, **Rear**, **Details**, **White Classic**, or **Board scale**. The unbundled preview.html is an editable local-server entry, not the file:// entry.
- For Duet: import PET_HOUSE, createPetHouse and instancePetHouses from pet-house.js. Pass the app's Three.js namespace: createPetHouse(THREE,{detail:false}). Place it at the center of the 3×3 reservation, keeping model scale 1. For repeated placements, instancePetHouses(THREE, matrices, {detail:false}) reuses the seven geometry/material batches. Treat geometry and materials as pooled; don't dispose them individually when removing an instance. Gate placement at TH14 and keep it out of the TH13 backdrop. Materials target WebGLRenderer. Preview Three.js r180 is vendored under MIT (license included).
- node verify.js checks metadata, numeric bounds, valid indices, instance transforms and shared geometry/materials. verify-preview.cjs uses free Chromium/Playwright tooling to check offline desktop **1280×830** and mobile **390×844**, both levels, seven draw batches, shadow and instanced variants, and eight turns in each browser configuration. The mobile render is a **viewport check**, not hardware FPS. The 390px layout crop uses white placeholder neighbors. A separate 390px full-board proxy shows the asset at a true 44×44-board scale (the [grid convention shown by CoC Wiki's layout editor](https://cocwiki.com/tools/base-editor?th=14)). Neither view is an in-game screenshot. The roof and red/multicolor accents survive at full-board scale; small tool and timber details are only readable when zoomed.
- Inline and ZIP images are from the same final model. ZIP images: pet-house-comparison.png, pet-house-white-classic.png, pet-house-rear.png, pet-house-detail.png, pet-house-mobile-390.png, pet-house-layout-390.png, and pet-house-board-390.png. The data proofs are GEOMETRY-VERIFICATION.json and WEBGL-VERIFICATION.json.
