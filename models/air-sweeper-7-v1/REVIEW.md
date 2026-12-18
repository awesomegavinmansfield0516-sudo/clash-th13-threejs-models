# Air Sweeper 7 v1 · fidelity and integration review

**Grade: close, not identical.** The hollow nozzle, dark graphite elbow, scarlet terminal band, rolled silver lip, gold retaining frame and studs, dark leg braces, red pump and pale blue-gray corner armor read as Level 7 in the reference view, on the bounded green Classic plot and in the 44-tile layout view. No unverified rotor geometry has been put in the nozzle. This is the only building in the package.

## Sources and judgment calls

- **Controlling front view:** [Clash of Clans Wiki/Fandom, exact Level 7 catalog still, 145 × 156](https://static.wikia.nocookie.net/clashofclans/images/9/9c/Air_Sweeper7.png/revision/latest). The [jsDelivr catalog mirror](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/air-sweeper/normal/level-7.png) returned the same bytes. The front catalog still governs silhouette, folds, and color.
- **Second view:** [ClashMasters Level 7 thumbnail, 106 × 105](https://clashmasters.app/wp-content/plugins/clashmasters-bases/assets/item-level-icons/air-sweeper-7.webp). It corroborates relative height and the graphite/red/silver outlet, pale corner plates and gold frame. Its crop is squarer and the red folds read flatter and shorter. That could be pose or framing, not a known dimensional change. I followed the primary image rather than averaging them.
- **Level and 2 × 2 allocation:** [ClashMasters TH13 reference](https://clashmasters.app/items/buildings/air-sweeper/?th=13) lists Level 7 as the TH13 cap and a 2 × 2 size. [Clash of Clans Wiki building notes](https://clashofclans.fandom.com/wiki/Building_Strategy_Guides/Home_Village) and [Keepwatch TH table](https://keepwatch.gg/buildings/air-sweeper) report **two** at TH13.
- **Mechanism:** [Clash of Clans Wiki upgrade notes](https://clashofclans.fandom.com/wiki/Air_Sweeper?page=1) describe a pump and nozzle, four supports, Level 7's larger spikes and pale side plate, the red blower ring, and the enlarged tube. Both reviewed stills show an open recessed mouth; neither exposes any countable blades, pitch, or hub. The model has **zero visible blades** and does not claim anything about hidden internals. The slightly downward muzzle pitch is a visual estimate; heading is the separate, plan-view orientation.
- Neither still publishes a physical height or shows the rear or underside. Their proportions were compared visually against the 2-tile allocation. The reconstructed height is **1.607 tiles** (full) or **1.605 tiles** (reduced), not a claimed game measurement. The extra foot at the back, its shoe fixings, underside, and the exact throat shape are inferred. There is no motion or game data in the asset.

## Model and isolated WebGL budget

Y up, ground origin at (0, 0, 0), 1 tile = 1 unit. Nozzle faces +Z at heading 0; rotate around +Y in 45° steps. The visible full geometry reaches a maximum horizontal radius of 0.966 tiles and fits the reserved 2 × 2 footprint at all eight headings. Model geometry has no texture maps.

| LOD | Triangles, one | Triangles, both | Materials shared across instances and LODs | Draws, one, off / one shadow pass | Draws, both batched, off / one shadow pass |
|---|---:|---:|---:|---:|---:|
| Full | 7,840 | 15,680 | 4 | 4 / 8 | 4 / 8 |
| Reduced | 3,130 | 6,260 | same 4 | 4 / 8 | 4 / 8 |

Triangles in the table are geometry triangles, counted once per placement, not duplicated for a shadow map. Draw counts are actual renderer calls in the model-only scene: four visible mesh families, plus four casts for one directional shadow light. No scenery/UI draws included. Two *unbatched* placements render in 8 / 16 calls instead. Reduced removes approximately 60% of triangles, retaining the outlet silhouette and large color blocks. It drops small clips, chips, and low skirting and retessellates smaller profiles. Measurements are verification counters, not phone frame-time measurements.

## Remaining differences to polish

1. Front gold rails still have cleaner, straighter segments and more regular breaks than the source. The slim retainer, outboard clips and fasteners are simpler and their small offsets are approximate.
2. The bellows folds are more regular and angular; their side creases are shallower and the hinge-to-pump transition cleaner than the catalog. The skirt doesn't reproduce the small ragged ground-contact irregularities of the picture.
3. The silver lip and graphite shoulder have less mottled wear, with a simpler recessed throat highlight. The tip bevel and cap edges are also more regular than the source.
4. The boots are slightly squarer at the toe and cleaner at the base, and the gold boss profiles more even. Rear corner armor, the underside, pitch and the hidden throat remain inferred.

Use the visual atlas for the pass-by-pass decisions. All modeling, textures-free proof rendering and testing were done at **$0**, without paid assets, paid services, or extra-usage credits.

## Verification coverage

- Chromium WebGL 2 on desktop (1280 × 820) and emulated phone (390 × 844 at DPR 1 and 2), directly from the standalone file in offline mode. Exercised detail changes, White/Green Classic, front/rear/detail/far views, all eight 45° view turns, and responsive size changes.
- Model-only draw counts checked across 12 isolated cases: one placement, two instances and the two-placement batch helper, both LODs, one directional shadow pass off/on. The separate local-host integration test compared transforms, frames and draws, and exercised 48 LOD/batch rebuilds with stable cached geometry counts.
- 32 independent white-background-free silhouette-mask checks compared the two model LODs at desktop and phone sizes, two inclinations and eight orientations. The test compares the two model LODs, not fidelity to the reference. 24 modular-vs-standalone captures compared pixel hashes across both sizes; local modular preview needs a loopback server, standalone does not.
- 13 companion model captures checked against their SHA-256 hashes, and a 65-pass atlas distinguishing 21 geometry iterations from camera, lighting, material and proof checks. No console errors or external runtime requests in the recorded checks.
