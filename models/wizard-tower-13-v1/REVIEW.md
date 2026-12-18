# Wizard Tower 13 v1 · Delivery review

**Grade: close, not identical.** Start **21:15 CST Thu 2026-12-17**, hard cap **21:45 CST**. Files: `wizard-tower-13-v1.zip`, `wizard-tower-13-v1-comparison.png`, `wizard-tower-13-classic.png`. No spend, paid assets, or extra-usage credits.

## References and choices

- Primary: [CoC Data's 172×205 Level 13 front catalog still](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/wizard-tower/normal/level-13.png). A fresh download exactly matched the retained copy. Primary controls the geometry, colors, matched framing and the **unoccupied** display in the large comparison.
- [AppTrigger's June 2020 reveal coverage and Supercell publicity image](https://apptrigger.com/2020/06/18/clash-clans-summer-troop-building-levels/) is a separate source: its exact same-level tower has a wizard facing right in a purple hood with golden edges and hands held up close. It confirms the gold valley, ice plates, navy shafts and purple cliffs. It **does** differ on occupancy. The main comparison follows the empty primary; the Classic render and default integration view include the static occupied launch pose from this second reference. An inset compares the occupied launch view separately. Side-on camera and grass color in the launch still were not averaged into the clean catalog match.
- [House of Clashers Level 13 picture](https://img.houseofclashers.com/images/wizard-tower/wizard-tower-level-13.76c04c1a44d2.webp) cross-checks front color structure in the empty view. [House of Clashers' TH13 listing](https://houseofclashers.com/home-village/defenses/wizard-tower?th=13) confirms a Level 13 cap and **five placements**. [ClashMasters](https://clashmasters.app/items/buildings/wizard-tower/?th=13) confirms a **3 × 3** footprint. [Supercell's June balance notes](https://supercell.com/en/games/clashofclans/blog/game-updates/june-balance-changes/) independently identify Wizard Tower 13 as TH13.
- No ripped geometry, projected image, sprite or model texture. Review insets are the only source imagery. The terrain and soft contact in the reusable proof scene are not part of the model. There is a flat open ice floor, not an invented roof, and no animated pose, attack, spell, wand or projectile.

## Scale, exports and cost

One tile = one unit, **3 × 3** authoritative grid occupancy, center-ground origin at (0, 0, 0), Y up and +Z forward. **2.953 units** (empty masonry/turret), **3.814 units** including the static hood. These are inferred display heights; the official material does not publish a world-unit dimension. Visual bounds stay inside the tile square at cardinal headings and the measured radial bounds also keep intermediate yaw within it. The projected colored outline is 0.756 width/height versus 0.810 for the catalog mask; the metric includes the outer rock/grass pixels in the published image and does not certify similarity.

`createWizardTower13`, `instanceWizardTower13`, `batchWizardTower13`, `wizardTower13Spec`, and `removeWizardTower13`. One shared vertex-color material across both poses and both detail levels. `pose:'occupied'` is default; `pose:'unoccupied'` is the front gallery equivalent. The figure is merged, not drawn separately or omitted in reduced. Use one batch per pose/LOD combination that is active in the host.

| Static view | Detail | Triangles, one | Triangles, five | Triangles, five including one directional shadow pass |
|---|---|---:|---:|---:|
| Occupied | Full | 8,223 | 41,115 | 82,230 |
| Occupied | Reduced | 3,407 | 17,035 | 34,070 |
| Empty catalog | Full | 7,221 | 36,105 | 72,210 |
| Empty catalog | Reduced | 2,869 | 14,345 | 28,690 |

One model draws **1 / 2 with one directional shadow pass**. Five in one same-pose instanced batch draw **1 / 2**. Five loose placements draw **5 / 10**. Model textures: **0**. Counts exclude ground/scenery/rendering passes unrelated to the model. The occupied reduced model removes **58.6%** of triangles. Use reduced in the full base: shaped crown, gold trough, dark piers, violet rock and the purple-and-gold occupant are preserved; the close version adds thinner fracture breaks, small metal returns and hood/sleeve detail.

## Proof

- `node --check` for model and preview passed. Geometry and assembly cover shared material, unit normals, triangle indices, grid bounds, visible placement contact, the empty/occupied deck and five transforms. Render integration checks actual model draw/triangle counts and direct-vs-instanced parity.
- Direct-from-file standalone Chromium at desktop and 390 CSS px, both detail levels, 1× and 2× on mobile-width tests; no external requests or console errors. The offline figure selector, repeatable turns, responsive resize, far board, release file checksums and modular/standalone rendering were verified. The 64 empty/occupied and full/reduced silhouette comparisons had a minimum 94.2% IoU across the two tested pitches and multiple orientations; that measures LOD agreement, not catalog fidelity. Extra occupied-mode headroom passed all 96 additional 390 px orbit poses without a clipped colored silhouette. These are Chromium/SwiftShader tests, not physical-device or integrated Duet-scene fps proof.
- `COMPARISON-LOG.md`, `ITERATION-MANIFEST.json` and `iteration-atlas.jpg` document **114 actual captured passes**, distinguishing model work, both source angles, LOD, lighting and fit. Late passes focused on true split front stone, slate ridge chops, ice fracture placement, and gold edge width, not more geometry everywhere.

## Specific differences and inferences

- **Ice:** The seven-piece shape and cool blue read are close, but some seam forks and central tile edges differ. Catalog ice has more speckled frost, local white scrape marks and hand-painted cyan breaks; the original geometry uses cleaner, coarser facet changes to avoid tracing the raster.
- **Masonry/metal:** The four charcoal cap blocks are still slightly more planar and broad at their ends. The diagonal blue chest fracture is more angular and readable, but the original blue shadows and central pointed highlight are not exactly reproduced. Gold channel shoulders and lower ties remain more uniformly shaped and less worn, especially around the deepest bend. Violet field edges and the lilac under-band are tidier.
- **Rock:** The visible shale cuts rake in the reference's direction. The new lower lobes are still more crisply faceted and more cyclic than the densely fractured purple/indigo catalog rock. Some front shards are shorter or more isolated; the ragged ground-edge grass in the still is intentionally not copied.
- **Wizard:** Static purple hood, gold edge, crouched bend of sleeves, warm face/beard and feet are modeled from the single occupied source. Hood wrinkles, cheek and hand shapes are simplified. Features on the away side, partially obscured hands and cloth closures are inferred. No unknown accessory has been added.
- **Unverified angles:** Rear fasteners, exact frost fractures on unseen panes, parts of rock on the rear, underside seams and exact real game height are plausible interpretations. The model is closed and present from an orbit; the catalog comparison is not evidence of those hidden surfaces.
