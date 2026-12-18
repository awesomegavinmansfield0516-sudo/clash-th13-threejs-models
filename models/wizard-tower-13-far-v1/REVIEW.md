# Wizard Tower 13 FAR v1 · Review

**Close, not identical. Far use only.** Friday, December 18, 2026. Start and hard cap: **04:11:19–04:41:19 CST**. Spend: **$0**, no extra-usage credits, paid services, paid tiers, or paid assets. Single building, no changes to near assets, catalog or front end.

## Source and fit

- [Exact Level 13 catalog still](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/wizard-tower/normal/level-13.png) is the empty-deck reference for the ice, dark pier caps, gold waist and violet rock. [Supercell’s 2020 occupied press image](https://apptrigger.com/2020/06/18/clash-clans-summer-troop-building-levels/) is the separate source for the wizard's static face-right posture. [House of Clashers’ Level 13 image](https://img.houseofclashers.com/images/wizard-tower/wizard-tower-level-13.76c04c1a44d2.webp) is a third visual check. Do not combine these into a new pose. Catalog/press pixels appear only in the comparison sheet, never in the model, lighting, or offline preview.
- [Supercell June balance notes](https://supercell.com/en/games/clashofclans/blog/game-updates/june-balance-changes/) identify Level 13 at TH13; the [TH13 building catalog](https://clashmasters.app/items/buildings/wizard-tower/?th=13) and released v1 spec give **3 × 3 tiles, five placements**. Centered ground origin; 1 tile = 1 unit; yaw zero faces +Z, Y up. Six-axis visual bounds match v1 full exactly in both poses: height **3.813644** units occupied, **2.952662** empty; all rotations within the footprint. Height and hidden geometry are v1 interpretations, not published game-unit measurements.
- v1 full and reduced are the swap targets for the rendering comparisons. Same vertex-color family and material settings. FAR default is occupied, same as v1, with an explicit empty option. No weapon effects, spells, projectiles or animation.

## Rendering cost

| Pose | Tris, one | Stored verts, one shared buffer | Tris, one with shadow | Tris, five color | Tris, five incl. shadow | Logical verts, five |
|---|---:|---:|---:|---:|---:|---:|
| Occupied | 2,496 | 6,601 | 4,992 | 12,480 | 24,960 | 33,005 |
| Unoccupied | 2,114 | 5,693 | 4,228 | 10,570 | 21,140 | 28,465 |

**One material, zero model textures.** One tower or five of the same pose instanced: **1 draw without shadows / 2 with one directional shadow pass**. Five unbatched: **5 / 10**. Two simultaneous poses need separate batches. Draw and triangle counts exclude the stage and any unrelated renderer passes.

Occupied v1 full is 8,223 triangles; v1 reduced is 3,407. The occupied FAR saves **26.7%** vs reduced and **69.6%** vs full. Empty full is 7,221; empty reduced is 2,869; FAR saves **26.3%** vs reduced. FAR is a sibling, not an edit or re-export of either v1 mode.

## Matched-size evidence

- The five occupied towers at native **390 × 844, 1×** are **19.53–20.88 CSS px** tall. Outline XOR vs full: **5, 6, 7, 4, 4** device pixels per tower; vs reduced: **6, 6, 7, 6, 8**. At **1280 × 720**, FAR is still ≤21 CSS px and uses the same test numbers at 1× when the camera framing has the same CSS scale.
- At the smaller **75%** follow-frame proxy, **10.24–10.95 CSS px** tall, the outline XOR vs full is **1, 0, 2, 0, 1** device pixels; vs reduced: **2, 1, 3, 2, 1**. Under matching lighting the blue chest, charcoal caps, ochre cuffs, violet rock and purple head remain distinct. Small differences at the toe and crown still exist; no claim of a pixel-identical swap.
- A local perspective sweep uses eight angles, three target heights and both poses. For occupied FAR vs full, average outline-mask IoU is **97.84%**, maximum XOR **6 device pixels** and largest occupied height change **0.47 CSS px** along that sweep. The corresponding numbers against v1 reduced are **96.87%**, **7 px** and **0.88 CSS px**. These are isolated synthetic camera checks, not integrated frames. All transforms are unchanged.
- Best late refinements: restored selected irregular toe chips within the original extent, seated bevel edges into the violet field, and concentrated the extra gold facets on the reference-facing valley. The last experimental cuts to robe caps and shale rings were rejected after low-orbit and side-by-side rendering. The White Classic sheet is an enlarged diagnostic, not authorization to use FAR in Classic.

## Software frame time

Five occupied instances, one directional shadow pass, contained 44-tile stage only. Chromium/SwiftShader synchronous WebGL render, gl.finish and 1-pixel readback, 96 measured frames per row across two interleaved runs. Compare medians and tails only as local evidence; the file contains the raw samples and the empty-pose rows.

| CSS viewport | Raster px | Mode | Median (ms) | p95 (ms) |
|---|---|---|---:|---:|
| 390 × 844 | 390 × 844 | full | 28.25 | 50.60 |
| 390 × 844 | 390 × 844 | reduced | 12.70 | 20.20 |
| 390 × 844 | 390 × 844 | far | 11.90 | 16.00 |
| 390 × 844 | 292 × 633 | full | 21.85 | 29.00 |
| 390 × 844 | 292 × 633 | reduced | 11.00 | 17.50 |
| 390 × 844 | 292 × 633 | far | 9.15 | 14.60 |
| 1280 × 720 | 1280 × 720 | full | 22.90 | 27.20 |
| 1280 × 720 | 1280 × 720 | reduced | 12.90 | 16.30 |
| 1280 × 720 | 1280 × 720 | far | 10.85 | 16.00 |
| 1280 × 720 | 960 × 540 | full | 21.30 | 27.10 |
| 1280 × 720 | 960 × 540 | reduced | 12.65 | 36.00 |
| 1280 × 720 | 960 × 540 | far | 11.30 | 21.40 |

**Not physical-phone, integrated Duet-scene, or 30-fps certification.** The smaller scene and software renderer have different bottlenecks and timing behavior. No production frame-time savings are claimed.

## Offline, integrity, and composition

- Standalone opened directly from disk in Chromium: desktop 1280, 390 × 844 at 1× and 2×, both poses × both views × four rotations (48 render checks), with zero outside requests, zero console errors, zero failed requests and zero WebGL errors. Offline UI control and actual instancing verified.
- Twenty-four full → FAR → full swaps recovered the exact original render bytes across all four tested headings and both poses. Repeated 96 mount/remove cycles with one shadow map kept the warmed buffer count steady and the same pixels on revisit. Prewarm the required FAR pose before its first attack-frame swap; no integration changes were made.
- Checked exact loader matrix parity for instance and batch APIs and local silhouette parity against loose placement. The offline buttons rotate camera, not the asset; the audit separately rotates actual placement matrices. Depth-order reversals cover 24 pairs including low views: maximum 3 isolated changed pixels at threshold 8 in a pair; largest connected patch 1 pixel. The extended sweep added 120 same-model pairs across three camera clip ranges and five inclinations; no silhouette changes and the largest order-sensitive patch was still one pixel. No visible z-fighting, floating pieces, or through-gaps in the inspected views. This is not an all-view topological proof.
- The released v1 model JS and original White Classic PNG were byte-identical in the existing local and previous native-delivery archives. Before and after hashes match for both archives independently. Original Classic PNG SHA-256: **ef405cf51f361797bf17ab556b34a32bf4bfd738e23e527ce58299b0c7ac0fcd**; the copy in this ZIP matches. This proves preservation of original assets, not the behavior of Duet’s integration. Details in ORIGINAL-INTEGRITY.json.
- All shipped JS/MJS and the bundled preview script are syntax checked. The ZIP round-trips byte-for-byte; SHA256SUMS covers the package files and FILE-LIST.txt lists the exact names. This ZIP does not contain a v1 model or depend on v1 at runtime.

## What remains different

- **Ice chest:** the seven ice plates still separate, but the flare between ice and slate is simpler; far plate faces are cleaner and more broadly shaded, with less speckled frost, fewer vein forks and more evident polygon boundaries than the catalog.
- **Caps and waist:** the four dark caps have fewer broken bevel planes; the front gold valley retains its stepped highlight, while the side and rear returns are less sculpted and gold wear and small lip chips are gone. Dark puce/lilac rails merge into simpler shapes on the rear.
- **Rock:** three selected toe breaks remain distinct at a diagnostic zoom, but many other thin shard tips and small dark cracks merge into a smoother violet/indigo skirt. The far slopes are coarser and less mottled than the original; the reference’s ground-edge grass is intentionally not baked into the building.
- **Wizard:** head, purple robe, gold hem and forearms stay present. The pose switch changes 4–5 pixels around the deck at 10.95 CSS px (same range as v1 full), mostly within the existing tower silhouette; it is not a separately legible character at that size. Sleeve bends and boot separation are simpler; face contours, nose and eyes, beard ridges and separate garment folds were reduced or omitted. At the smallest tested size the wizard is readable as a purple head-and-body mass rather than a detailed face.
- **Inferred (orbit/underside):** away-side rock breaks and lower toe joins, rear cap bevels and gold returns, seams hidden below the platform, the hood and robes behind the figure, occluded hand closures, and the sole geometry all continue v1’s inference. They are modeled, but not verified by the public front/occupied shots.

## Handoff

Use the opt-in sibling only at attack distance; keep v1 in Hero, Verdict, Why, Lab, Classic, and close. Match the existing pose and matrices. For a hard swap, do not draw both opaque meshes in the same place at once. See README for exact imports and batching contract.
