# Inferno Tower 7 FAR v1 / Review

**Close, not identical; suitable for controlled attack-distance integration review, not near viewing.** The full and reduced originals are immutable and remain the production defaults elsewhere. Only this one building was authored. Original geometry is Mitch’s procedural work, not extracted game art, and the sibling is authored from that geometry’s construction language. No purchase, account, extra credits, paid tier, or game automation.

## References and supported appearances

- [Exact Level 7 Single Target catalog still](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/inferno-tower/normal/level-7.png) and [exact Level 7 Multi Target catalog still](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/inferno-tower/multi-target/level-7.png) govern the visible Ready head, copper collar, ice-blue crown, two lava strips, shaft, and plinth. The front camera/light are visually fit to those stills, not known game camera settings.
- [Supercell’s TH13 update notes](https://supercell.com/en/games/clashofclans/blog/news/december-update-patch-notes/) confirm Level 7 for TH13. [Building catalog](https://coc.guide/defense/dark-tower) supports 2×2 and three at TH13.
- Original v1 Full and Reduced, read-only, govern the swap and world dimensions. [Clash Ninja’s depletion examples](https://www.clash.ninja/guides/the-inferno-tower) illustrate the distinction at other levels, not an exact Level 7 depleted still. Both Depleted versions carry over the original’s interpretation: dark optics and hearth, no molten curtains and no emissive term. No active beam, smoke, effects, state logic or animation.
- Colors are original procedural readings, close but not identical to the still. Bronze/ice/basalt keep their own hue blocks. Lava is vertex color plus an emissive vertex channel on the shared material; no exterior illumination is generated. No art is used in geometry or at runtime.

## Footprint and costs

Three TH13 placements; exact 2×2 occupancy. Y up, +Z front, origin at centered ground plane, 1 unit per tile. Heights 2.754350 / 2.834418 units by head. Cardinal AABB 1.855138×1.820757 units at 0°, X/Z exchanged at 90°/270°. [Geometry replay](evidence/GEOMETRY-VERIFICATION.json) compares all world bounds and gives the maximum delta; all four models touch Y=0.

|Part|Single ready|Multi ready|Single depleted|Multi depleted|
|---|---:|---:|---:|---:|
|Apron and hearth|161|161|161|161|
|Supports and ash ledges|692|692|692|692|
|Shaft and panels|492|492|492|492|
|Ice crown and teal sockets|560|560|560|560|
|Side wings|132|132|132|132|
|Lava curtains|124|124|0|0|
|Copper collar|80|80|80|80|
|Head and optic wells|141|240|141|240|
|**Total**|2,382|2,481|2,258|2,357|

|Appearance|Stored vertices|Original full → FAR tris|Original reduced → FAR tris|Three, color|Three + shadow|
|---|---:|---:|---:|---:|---:|
|Single / Ready|5,212|9,935 → 2,382 (76.0% fewer)|4,032 → 2,382 (40.9% fewer)|7,146|14,292|
|Multi / Ready|5,509|9,907 → 2,481 (75.0% fewer)|4,119 → 2,481 (39.8% fewer)|7,443|14,886|
|Single / Depleted|4,908|9,557 → 2,258 (76.4% fewer)|3,876 → 2,258 (41.7% fewer)|6,774|13,548|
|Multi / Depleted|5,205|9,535 → 2,357 (75.3% fewer)|3,963 → 2,357 (40.5% fewer)|7,071|14,142|

**1 shared material, 0 model textures.** Model-only draw counts without/with one directional shadow pass: solo **1/2**, three instanced **1/2**, three separate **3/6**, mixed **1/2**. Measured mixed batch submits **7,121 / 14,242** triangles. An InstancedMesh does not allocate three geometry copies; stored vertex count is for one cached geometry. The mixed batch owns its merged buffer.

## 390 px swap check

The three-tower 390×844 board renders at **18.59–19.24 CSS px** across appearances. In the fixed catalog-facing threshold frame Original Full is **21.000 CSS px**; FAR is **20.754–20.757 CSS px** with exactly the same transform and camera. The projection fits the original, not separately resized screenshots.

|Appearance|Board XOR, 1× (slots 1/2/3)|Board XOR, 2×|21 px front XOR, 1×|21 px front XOR, 2×|
|---|---:|---:|---:|---:|
|Single / Ready|11/9/5|35/32/29|12|45|
|Multi / Ready|12/9/5|33/32/29|10|48|
|Single / Depleted|10/11/5|36/37/29|13|50|
|Multi / Depleted|11/11/5|34/37/29|13|54|

Each XOR count is a *device-pixel* count where only one model has alpha ≥128 in its fixed crop against the **original Full**, with the same camera, pixel phase and point transform. The 2× count has four times the pixel area density. Edge displacement in the cardinal threshold frames is at most **1.00 CSS px** in this check; native 1× and 2× panels show the same identity, but small foot, collar and lava pixel changes remain. No claim of an invisible or bit-identical crossover. Roof/shoulder and colder dark spacing read the same at native scale; the crop makes the dimmer, narrower hot windows and simpler ash fringe easier to see.

See [Attack swap](evidence/ATTACK-SWAP-VERIFICATION.json) for both baselines, projected height and common-RGB deltas. [Walk swap](evidence/WALK-SWAP-VERIFICATION.json) tests additional camera angles, three nominal heights and partial resolution. [Palette](evidence/PALETTE-VERIFICATION.json) compares matched chromatic zones. A large 2× XOR count alone does not translate to CSS distance or a hue jump.

A [256-frame perspective crossover check](evidence/PERSPECTIVE-CROSSOVER-VERIFICATION.json) varies azimuth, zoom, and pixel phase. At one camera where Original Full was 21.000 CSS px, FAR projected to 21.026. Use the FAR projection too when gating at 21 CSS px; the check leaves Full in place until both are in range. This is an eligibility check, not an integration change.

## Named remaining differences

- Facing the catalog, the two lava curtains are smoother, have fewer red/yellow value steps, and run straighter near the base. The forward ember windows are narrower/dimmer than Full from some azimuths. Smoke and ground grass are not modeled.
- The circular Single lens rim has fewer bends and smoother hot flecks. Multi’s wells keep their visible arrangement but have cleaner breaks and plainer rim relief. Fewer copper collar bands and weaker wear on their stops.
- The blue crown shoulders keep the level’s icy mass, but the lower teal sockets and back ice layers are shallower/less chipped. The plum side rails and dark metal have broader, flatter faces and less mottling.
- The four slate heels are simpler and smoother. Some small slate/soil splinters are gone; the pale ash apron is more uniform; ledge breaks, frost nicking, and hearth detail are thinner. No ground card or scenery is baked into the tower.
- Inferred, not catalog-verified: rear optic bowls and fastener backs, copper-collar returns, eighth-wedge and wing-to-shaft seams, recessed rear panel structure and toe joins, rear ash edge, underside slab joins, and both dark/depleted heads and hearth. The actual game-world display height is not official; dimensions reproduce v1.

## Checks and limits

- Chromium 145.0.7632.6, offline file URL, 1280×720 and 390×844 at DPR 1 and 2. 32 appearance/scale/view cases across the four cardinal orientations. Zero outside requests and zero console errors. Draw submissions instrumented at the asset (color + optional directional shadow), not extrapolated from total scene draw calls.
- Uniform batch/instance/separate and mixed/loose parity checked. Mixed maximum channel delta 0, same projections. No visible z-fighting observed. Reversing triangle order across 240 depth pairs changed at most 25 pixels by more than two channel levels in any frame (largest connected island 6); this is not mathematical proof of zero overlap at all possible cameras.
- JavaScript syntax, API/geometry replay, SHA-256 and byte-for-byte ZIP extract/readback. Original archive, JS and White Classic independently hashed before and after. The exact original Classic is included as a control with no recompression.
- SwiftShader evidence measures local rendering and model cost only. It does not certify physical-phone FPS or Duet’s integrated frame rate. No front-end benchmark or integration change was performed.

### Optional software-renderer timing

|Ready head|Viewport / scale|Full median / p95 (ms)|Reduced median / p95 (ms)|FAR median / p95 (ms)|
|---|---|---:|---:|---:|
|Single|390×844 / 100%|25.65 / 71.90|17.95 / 54.80|12.25 / 25.20|
|Single|1280×720 / 100%|24.80 / 82.50|17.05 / 76.00|15.50 / 29.50|
|Single|390×844 / 75%|17.90 / 36.60|9.20 / 15.20|7.30 / 18.40|
|Single|1280×720 / 75%|20.10 / 48.10|11.85 / 27.60|8.70 / 17.60|
|Multi|390×844 / 100%|20.70 / 28.20|11.90 / 17.90|9.40 / 14.50|
|Multi|1280×720 / 100%|22.00 / 35.10|13.40 / 18.20|12.40 / 17.90|
|Multi|390×844 / 75%|17.10 / 24.10|9.40 / 15.10|7.90 / 13.20|
|Multi|1280×720 / 75%|19.30 / 31.70|10.80 / 17.60|9.00 / 13.60|

144 warmed samples per cell, two alternating runs. Synchronous render, GPU completion and 1-pixel readback include the diagnostic board and shadow-driver overhead. Variability is not smoothed out and is not a promise of speedup or FPS on a device.
