# Eagle Artillery · Level 4 · v1

**Self-grade: close, not identical.** This is a static, original procedural sculpture of the Clash of Clans Level 4 idle asset. Both LODs retain the raked eagle head, staggered silver-and-gold fan, pale blue caps and conduits, gray plinth and dark feet. No firing, moving mechanisms, game files or extracted textures.

**Window:** Dec 18, 2026, **00:07:29–00:37:29 CST**. **$0 spent; no extra-usage credits.**

## References and what is inferred

- [Exact Level 4 catalog still, CoC Data](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/eagle-artillery/normal/level-4.png), 190 × 230. [ClashMasters](https://clashmasters.app/game-icons/eagle-artillery/level-4.png) serves an identical raster; that is corroboration of the image, **not** a second viewing angle. [Supercell's level/TH listing](https://supercell.com/en/games/clashofclans/blog/game-updates/june-balance-changes/) and [CoC Data's catalog entry](https://github.com/chiefpansancolt/clash-of-clans-data/blob/main/data/home/defenses/eagle-artillery.json) confirm the TH13 tier, 4 × 4 and one placement.
- The visible cream head plates, gold wedge, lavender inset, fan blades, outer brackets, dark cap centers and stepped stonework are modeled from the catalog angle. The thumbnail does not resolve a separate eye, so no invented glowing eye was added. The still doesn't verify the far wing's rear faces, the rear collar, underside courses, inner joints or a separate exposed barrel in the idle pose. The reverse structures close the sculpture plausibly without adding a functional interior or unverified gameplay state. The estimated camera angle, upper-left key and display height are not game measurements.
- The catalog raster is used only in the review image; no part of it is projected onto the model or used by the preview.

## Placement and API

- 4 × 4 tiles, one unit per tile, centered ground origin **(0, 0, 0)**, Y up, +Z front (toward the beak). Set the returned group to the grid cell center; the mesh lives entirely inside the footprint. Exactly **one** game placement at TH13; four below is a renderer stress fixture only.
- Display height, measured from the authored mesh: **3.33190 units** in both LODs. Treat the height as an estimate of the game art; the X/Z footprint is verified independently.

```js
import {
  createEagleArtillery4, instanceEagleArtillery4,
  batchEagleArtillery4, removeEagleArtillery4, eagleArtillery4Spec,
} from "./eagle-artillery-4.js";

const building = createEagleArtillery4(THREE, { detail: true });
const reduced = instanceEagleArtillery4(THREE, placementMatrices, { detail: false });
```

The create path returns one Group with one mesh. The instance/batch paths accept an array of existing Three.js `Matrix4` tile transforms and make one instanced mesh. `detail:false` drops crown and stone subdivisions, small ice ribs, chips and much of the bevel/joinery geometry. `castShadow` and `receiveShadow` default to true. `removeEagleArtillery4(group)` detaches the group and frees instance-specific buffers; shared geometry/material stay cached. Three.js r180 used for the offline preview and checks.

## Measured cost

| Measured quantity | Full | Reduced |
|---|---:|---:|
| Triangles, one color pass | 10,386 | 5,022 |
| Vertices stored in the shared mesh | 26,338 | 12,456 |
| Triangles, one placement plus one directional shadow pass | 20,772 | 10,044 |
| Triangles, four placements in one color pass | 41,544 | 20,088 |
| Triangles, four placements plus one directional shadow pass | 83,088 | 40,176 |
| Logical vertices across four placements (one shared vertex buffer) | 105,352 | 49,824 |
| Solo draw calls, no shadow / one shadow | 1 / 2 | 1 / 2 |
| Four instanced draw calls, no shadow / one shadow | 1 / 2 | 1 / 2 |
| Four separate objects, no shadow / one shadow | 4 / 8 | 4 / 8 |
| Shared material objects / model textures | 1 / 0 | 1 / 0 |

Reduced uses **51.6% fewer triangles**. Counts are model-only and come from the geometry buffers and WebGL submission counters, with the shadow pass retained in the counter. Merged geometry uses indexed faces, normalized vertex colors and flat authored normals. The ground and scene lights in the demo are not part of the model.

## Remaining fidelity differences

- **Head and beak:** the champagne rails are flatter, broader and still cleaner between nicks. The lower beak is more angular, the lavender brow outline more regular, and the steel cheek plate lacks some of the dark painted gradient and rubbed lip in the still.
- **Wing and hub:** the near blade tips step more evenly and the silver edges are straighter. The gold lip and the blue rim/cap are less weathered. The far fan is inferred where it sits edge-on in the reference, and the blue lines have larger-radius elbows and more regular ribs.
- **Terrace and foot:** the pale foreground block and gold clasps have simpler cuts. The violet courses are more continuous, mint breaks more geometrically defined and the toe edges less ragged. The lower back, hidden fasteners and underside are plausible procedural continuations, not verified assets.

## Verified files

- `preview.html` runs directly from disk, even on its own. Offline Chromium checks: desktop, 390 px at 1× and 2×, both starting LODs, rotation/reset, keyboard controls, Classic/studio and shadow toggles, zero failed/external requests and zero console errors.
- JS module, preview, scene and embedded bundle pass `node --check`. `node verify.js` checks both triangle/vertex counts, zero exact duplicate/degenerate faces, footprint, height, material/texture counts, four cardinal transforms, placement spacing and batching. ZIP round-tripped byte-for-byte.
- 117 captures include 36 paired LOD orbit views at 12 azimuths and three pitches. Lowest binary silhouette overlap between the two model LODs was **99.1%**; it is not a match score against the catalog. Depth precision replays across four cardinals, both LODs: no visible z-fighting (maximum 1 changed pixels in any near/far-plane replay).
- `eagle-artillery-4-v1-comparison.png`: matched scale large still/model and 390 px phone crops. `eagle-artillery-4-classic.png`: deliberately large White Classic view. `renders/` includes the rear, orbit sheet, close-up and raw 390 px full/reduced images. `COMPARISON-LOG.md` separates geometry, surface, lighting and verification passes.

**Limit:** Chromium SwiftShader proves offline playback, assembly, visibility and render submission counts in these test scenes. It does not measure FPS on a physical phone or in Duet's integrated scene.
