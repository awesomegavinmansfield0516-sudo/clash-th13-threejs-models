# Wall 14 v1 · fidelity, tiling and performance

**Grade: close, not identical.** The square pale crystal, dark slate splay, lilac coping, small teal inserts, and continuous blue connections read as Level 14 in both the catalog inspection and the phone-sized planner. The five requested forms are straight, corner, T-junction, cross, and end cap. An isolated pillar is included for the zero-neighbor pattern. Nothing outside the wall prefab was redesigned; the Classic and grid views reuse prior preview-only scenery.

## Sources and modeled size

- **Isolated appearance:** [Clash of Clans Wiki/Fandom, native Wall14 still (127 × 121)](https://static.wikia.nocookie.net/clashofclans/images/5/53/Wall14.png/revision/latest), byte-identical to the [public jsDelivr catalog mirror](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/wall/normal/level-14.png).
- **Joined appearance:** [9Game's public in-village screenshot](https://www.9game.cn/coc/5102054.html), cropped to the Level 14 blue lattice. It shows contiguous ice strips, violet shoulders, a dark side, buttresses and lighter corner tips. It does not provide orthographic measurements or separate views of each junction. The connected comparison approximately aligns angle and tile pitch, not the layout.
- **Verification of the tile and cap:** [ClashMasters' TH13 Wall entry](https://clashmasters.app/items/buildings/wall/?th=13) reports 1 × 1 and Level 14. [House of Clashers' TH13 calculator](https://houseofclashers.com/your-village/buildings-calculator/town-hall-13) reports 300 Level 14 wall tiles. This is the current TH13 fixture being modeled, not the phased upgrade restriction at launch.
- **Model measurements:** centered 1 × 1 tile, Y up, one tile per unit. The connected rail is **0.959 tiles high**, the end/corner tip is **1.028 full / 1.024 reduced**, and the isolated pillar is **1.224 full / 1.222 reduced** at its crystal. All heights, rear faces and underside are inferred. No textures, extracted meshes, or screenshot-derived geometry are included. Both public references appear only in the review inset sheets.

## Exact triangle and draw budget

| Junction | Full triangles / tile | Reduced standalone / tile | Reduced, attributed per tile in a reciprocal batch |
|---|---:|---:|---:|
| Straight | 490 | 156 | 104 |
| Corner | 544 | 178 | 126 |
| T-junction | 514 | 184 | 106 |
| Cross | 538 | 212 | 108 |
| End cap | 520 | 150 | 124 |
| Isolated pillar | 1,079 | 314 | 314 |

In the reduced batch, each bridge is shared by two neighboring tiles, so its triangles are split evenly for the “attributed” column. Do not multiply a single shape's number to describe a mixed 300-tile layout. The supplied 300-tile fixture has **269 straights, 4 corners, 15 Ts, 9 crosses and 3 end caps**. Its full kit totals **148,098 triangles** and the reduced kit totals **31,414 triangles**, about **79% fewer**. Reduced without stitching would be 47,794 triangles. **315** reduced bridges replace **630** half rails, without altering the visible shape or any planned tile. For that exact fixture **both LODs use 4 model draws with shadows off and 8 renderer draws with one directional shadow pass**. All parts share **one** vertex-color material. Geometry counts are visible-model counts, not doubled for the shadow map. The 300-tile variant with one isolated pillar measures **148,687 / 31,624 triangles** and **5 / 10 draws**. An explicit debug layout with intentionally open unpaired half-ports can create a separate half-rail draw batch in Reduced.

**Recommendation:** Use Reduced for the base and preview full detail for close inspection. The count proof is repeatable and the standalone preview exposes a test for the actual device. Full detail at 300 adds too much cost to assume a 30 fps floor alongside the rest of Duet’s scene. One directional wall shadow pass doubles submitted model triangles; disable or lower shadow cost if the device profile needs it. The software renderer timings below are a measured sample, not a phone or end-to-end certification.

## Seam treatment and evidence

- The flat planner supplies center tiles. Open cardinal rails end on the exact half-tile plane; paired half rails share the same profile coordinates, boundary normals, and boundary vertex colors. No end caps are rendered at the plane, so neighbor pieces do not stack coincident polygons. Reduced matching rails are stitched across that plane entirely. The core, upper bevel and closed faces share subdivisions around their ports. End-caps only close unavailable directions inside the tile.
- Geometry tests exercised **512 mask/rotation/edge checks**, **512 same-LOD neighbor pairs** and **512 mixed-LOD pairs**, verifying matching sections and no coplanar joined faces. The mixed-LOD proof uses the single-tile half rail sections; the reduced bridge has the exact same shape across the removed halfway plane.
- A browser color-buffer audit samples the lower face and crest on all four viewing quadrants, both LODs and two sizes. Visible long run, closed ring, dense T/cross lattice, four corner/T orientations, full-base views, and separate macro seam proof are included. Native browser draws are measured without the optional stage present. The separate loopback host compares loose tiles versus stitched batches and exercises replacement/LOD disposal.
- Standalone Chrome WebGL 2 was tested offline at desktop and 390 px (1× and 2× DPR). The modular version was also compared on a local server. Use `CAPTURE-VERIFICATION.json` and the other evidence JSON files to see exact cases and counters. **No console errors or external runtime requests.**

## Differences left for polish

- **Isolated cap:** the facets are broader/cleaner, the icy color and satin inner highlight are sharper and less mottled than the low-resolution still, and the crown ridge and corner radii are estimates. It has no refractive ice shader.
- **Slate and toe pads:** the lilac collar has more regular bevels. Foot silhouettes and toe cuts are tidier, and teal chips are simplified wedge geometries. The teal/plum throat bands and the lower dark plinth transition are more uniform.
- **Connected geometry:** crest width, lilac coping depth, buttress spacing, flatter cross/T centers and raised corner caps are approximations from the village shot. The source looks grainier and has finer changes of the bright rectangular ice facets. The new rails deliberately avoid the source's painted dark seams so no apparent break implies missing tiles. Reduced removes small buttresses and trim and looks smoother.
- **Rear and underside:** inferred from the front and linked views. The structure is consistent in all cardinal directions; it is not a claim of an identical rear model.

**Spend: $0. No paid assets, services or extra-usage credits.**

### Measured wall-only render sample

Chromium / ANGLE SwiftShader (software) with a fenced WebGL render plus one-pixel readback, 12 warmups then 36 draws per condition. The viewport was 390 × 844. Data for wider desktop and lower shadow-map sizes is in `PERFORMANCE-VERIFICATION.json`.

| Pixel ratio | LOD | Shadows off, median / p95 | One 2048 shadow map, median / p95 |
|---:|---|---:|---:|
| 1× | Full | 64.8 / 109.3 ms | 79.8 / 116.2 ms |
| 1× | Reduced | 15.1 / 23.1 ms | 36.2 / 63.4 ms |
| 2× | Full | 51.0 / 76.2 ms | 99.9 / 134.4 ms |
| 2× | Reduced | 18.8 / 37.0 ms | 40.8 / 53.9 ms |

At the 33.3 ms budget, this run's **390 px 1× reduced/no-wall-shadows** sample stayed under the bar at p95. Shadowed and higher-DPR cases did not all do so. A smaller shadow map did not reliably recover that budget in this software run. A hardware-accelerated handset and Duet's complete scene still need profiling; do not read these wall-only timings as its fps.

The assembled package also includes a **47-pass** comparison atlas, 15 screenshot integrity checks, 208 sampled projected seam planes, 24 standalone/modular pixel comparisons, and 48 host LOD/batch replacements.

As a layout sensitivity check, 300 tiles arranged in a dense 15 × 20 lattice counted **159,936 / 32,348** full/reduced triangles; 25 isolated 4 × 4 closed rings (300 tiles total) counted **152,400 / 33,400**. Both had four model draw groups. A deliberately non-base case with 300 unconnected pillars counted **323,700 / 94,200** triangles in one draw group. Those are mesh counters, not additional GPU-timed runs; they illustrate why the report always states the tested layout mix. See `EXTREMES-VERIFICATION.json`.
