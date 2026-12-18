# Archer Tower 19 Far v1 · Review

**Close, not identical. Attack distance only.** The taper, four slate toes, mint wedges, green drops, gold clips, pale ice and open lilac platform hold their relationship to the original reduced tower. The official-style Level 19 still and shipped v1 both show an **open, empty platform**, not a roof or canopy. The default far state matches that deck. The requested **static archer is opt-in** so a normal v1 LOD switch does not unexpectedly add a figure. Use it only where an occupied pose is wanted. It stays within the same tower bounds and material/draw submission.

## Reference and placement

- [Exact Level 19 catalog still](https://static.wikia.nocookie.net/clashofclans/images/4/49/Archer_Tower19.png/revision/latest), 190 × 245; its [data catalog mirror](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/archer-tower/normal/level-19.png) was previously verified byte-identical, so this is one visual source. The [2020 launch render](https://i.imgur.com/xWQA6lU.png) independently corroborates the enlarged ice corners, teal floorboards and open fighting deck. The catalog controls the broad silhouette. Both are observed visual references, not model textures or extracted meshes.
- [ClashMasters TH13 catalog](https://clashmasters.app/items/buildings/archer-tower/?th=13) lists **3 × 3** and level **19**. [House of Clashers TH13 calculator](https://houseofclashers.com/your-village/buildings-calculator/town-hall-13) lists **eight**. The requested five-copy fixture is also tested and reported separately.
- Ground-centered **(0,0,0)**, **Y up**, **+Z forward**, one tile = one unit. Nominal display height **2.601**; actual **2.600643** in both far states, matching v1 reduced. Planner occupancy remains 3 × 3. Visible X/Z bounds at zero yaw match v1 reduced at **±1.143803**. Exact game dimensions and the camera/lighting rig are not inferred to be authoritative beyond matching the approved visualization.
- The archer's pink head, green torso, wide stance, and small curved bow were built as separate solid color masses. The pose and single figure count are an authored interpretation, **not verified as an exact Level 19 game pose**. The head remains below the ice maximum. At the native attack size, the pink/green presence is readable; fine bow/boot edges are clearer in the 2× and enlarged evidence. No arrow, loaded pose, or animation.
- `archer-tower-19-far.js` is additive, not an edit or re-export of v1. The previously delivered source and ZIP hashes were checked before and after. Neither v1 nor reference art is a runtime dependency. The reference bitmap is present only inside the comparison image.

## Actual triangle, vertex and draw counts

| Mode | Placements | Color-pass triangles | With one directional shadow pass | Vertices across logical copies | Model draws: color only / with shadow |
|---|---:|---:|---:|---:|---:|
| Open deck | 1 | 2,060 | 4,120 | 4,388 | 1 / 2 |
| Open deck | 5 | 10,300 | 20,600 | 21,940 | 1 / 2 |
| Open deck | 8 | 16,480 | 32,960 | 35,104 | 1 / 2 |
| Archer on | 1 | 2,198 | 4,396 | 4,756 | 1 / 2 |
| Archer on | 5 | 10,990 | 21,980 | 23,780 | 1 / 2 |
| Archer on | 8 | 17,584 | 35,168 | 38,048 | 1 / 2 |

The shared open vertex buffer stores **4,388** vertices; occupied stores **4,756**. They share one standard vertex-color material. Counts are indexed triangle submissions, not vertex shader invocation estimates. There are **zero model textures**. Five unbatched are **5 / 10** draws and eight unbatched are **8 / 16**. One batch per uniform state. Both states stay under 2,200 triangles: the empty state cuts **42.9%** from the 3,608-triangle v1 reduced; occupied cuts **39.1%**. The original reduced was already one shared-material draw, so the gain versus it is geometry, not an extra draw-call savings claim. Scenery and the renderer's optional shadow-map allocation are separate.

`createArcherTower19Far`, `instanceArcherTower19Far`, `batchArcherTower19Far`, `removeArcherTower19Far` and `archerTower19FarSpec` are exported. Use the same transforms as the original. See the README for the explicit occupant flag.

## 390px switchover versus original v1 reduced

Identical transforms, lighting and camera in both panels. The attack sheet shows both original-size 390px canvases and labeled enlarged crops. This is a pixel change count, not a similarity score: “changed” means the maximum absolute sRGB byte difference crosses the indicated threshold. The outline is the model-only majority alpha coverage mask, measured separately from shading and shadows.

| Copy | Projected height (CSS px) | Outline-mask changed pixels | Crop changed RGB pixels | ≥8 / 255 | ≥16 / 255 |
|---|---:|---:|---:|---:|---:|
| 01 | 20.00 | 2 | 113 | 58 | 28 |
| 02 | 20.00 | 0 | 117 | 49 | 23 |
| 03 | 19.99 | 0 | 109 | 49 | 31 |
| 04 | 20.00 | 1 | 114 | 48 | 29 |
| 05 | 19.99 | 0 | 103 | 49 | 28 |

**561** RGB pixels changed anywhere in the primary 1× frame, **254** by at least 8, including shadow and antialias edges. This is not pixel identity. Over 210 model-only comparisons, mostly 19–21px with four cardinal headings and subpixel phases, outline overlap averaged **99.69%** and the worst was **98.44%**. No obvious outline or broad hue jump was visible in the inspected 1×, 2×, or repeated camera fixtures.

An additional 18-frame 390px perspective rig (90 placement comparisons) exercised two fields of view, different lighting and shadows on/off. Visible far heights ranged **17.2–20.8 CSS px** and measured silhouette overlap averaged **99.75%**. This is a stand-in camera, not Duet's actual scene.

The optional archer is not silently counted in that v1 switch comparison. It was measured separately at 390px at 1× and 2× through 6 camera directions: its most visible pixels sit inside the roofless opening; **0** was the largest 1× outline-mask delta per tower between the far open and far occupied states. It intentionally adds a color mass that the empty v1 does not have.

In a separate **48-frame moving-camera test at 75% framebuffer scale**, crop masks averaged **99.64%** overlap after scaling to 390 CSS px; the most any of the 240 sample crops changed outline was **4** CSS pixels. This tests crossover stability under a coarser rendering grid, not scene frame time.

## Remaining differences

- The ice shoulders are cleaner, less chipped, and their blue planes are more uniform than the catalog. The lilac inner rim is brighter and more even in places, and the deck strip grain reads smoother.
- Broad gold/clamp and dark corner volumes survive, but fastener nicks, split latch relief, small violet-socket bevels and the granular greens are simpler. The hanging hems are less ragged. The apparent warmer gray at a few plinth corners is inherited from matching the shipped visualization, not a claim of reference-identical stone.
- Slate toes and teal timber carry the same large value zones as v1, but merge shorter rim steps and omit the low grass fringe. Rear armor seams, concealed under-deck fasteners, landing undersides and internal brace arrangement follow the original inference, not a verified rear catalog view.
- The optional figure has a head silhouette, stance and bow mass, not separately modeled hair strands, fingers, string or facial details. The open default keeps the exact visual state the loader already uses.

## Verification

- `node --check` on all JS and MJS, including vendor files; byte-for-byte ZIP extraction, module and baseline checksums, and SHA256SUMS. Assembly rays verify seated toes at ground, and open-deck rays hit the floor rather than a lid.
- Desktop and 390 CSS px, **1× and 2×** device pixel ratios; all four rotations, both occupancy options, shadow and mode controls. 96 offline standalone view/rotation frames; **zero external requests and zero console errors**. Both variants use one shared material.
- 1,006 matched harness captures and 160 isolated draw cases including five and eight towers, solo, instanced, wrapped and separate. In 48 parity tests the batch wrapper and direct instance rendered identically; standalone placements can differ from instance matrices at subpixel edges (at most 12 pixels with ≥8 channel change, largest connected cluster 2). In 90 swaps the geometry count stabilized at one original reduced mesh plus the two far-state buffers.
- 64 depth replays across four rotations, several pitches and both deck states. **No visible z-fighting.** Largest clip-range change was **2/255**, with **0** pixels meeting ≥8 in the worst replay.
- This is Chromium WebGL2 / SwiftShader evidence for geometry, draw counts, shape and reproducible offline playback. It does **not** certify real phone FPS, Safari GPU behavior, or Duet's integrated attack view. **$0 spent, no extra-usage credits.**
