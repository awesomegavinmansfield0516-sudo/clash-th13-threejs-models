# Air Defense 11 FAR v1 · Review

**Self-grade: close, not identical; attack use only.** Window: **05:06:45–05:36:45 CST on December 18, 2026**. See the in-thread delivery for its timestamp and the ZIP’s SHA-256. $0 spent; no paid tools, assets, or extra-usage credits.

## Reference and placement

- [Exact level-11 catalog still](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/air-defense/normal/level-11.png) is the front geometry and palette target, same source as original v1; fresh reference checksum matched the retained audit. [House of Clashers exact level-11 still](https://img.houseofclashers.com/images/air-defense/air-defense-level-11.906d9021cb0c.webp) cross-checks the four distinct forms, gold/charcoal, teal, violet bridge and ice. These are both front views, not rear evidence. The catalog remains the primary art reference; the released v1 meshes are the swap targets. No disagreement about the tier or placement was resolved by mixing art.
- [Supercell's TH13 release notes](https://supercell.com/en/games/clashofclans/blog/news/december-update-patch-notes/) confirm this level. [House of Clashers TH13 defense listing](https://houseofclashers.com/home-village/defenses/air-defense?th=13) and [Clash Masters exact tier](https://clashmasters.app/items/buildings/air-defense/?level=11&th=13) are placement and footprint references: **4 placements**, **3 × 3** each.
- Height **2.990681171** world units is the exact original full mesh vertex height, rounded to **2.991** in the API. Ground center **(0, 0, 0)**; one tile equals one unit; Y up, +Z forward; radians for yaw. Same occupancy, positions, resting form and idle facing as v1. The footprint is planner occupancy, not a claim that the carved plinth literally fills every square inch. Max measured radial envelope **1.14028**; inside the 3 × 3 zone at any yaw. Exact game dimensions and away-side geometry were not published in these stills.
- Static, attack-only scenic sibling. No added states, gameplay, internals, animation or effects. Use only in attack at **≤21 CSS px**, explicitly enabled by the loader. Hero, Verdict, Why, Lab, Classic and every close view retain the original. The enlarged White Classic and orbit images serve review only.

## Costs measured

| Representation | Triangles / copy | Stored vertices / shared mesh | Triangles / four (color) | Four incl. one directional shadow pass | Four logical vertex references by copy* |
|---|---:|---:|---:|---:|---:|
| Original full | 9,387 | 12,941 | 37,548 | 75,096 | 51,764 |
| Original reduced | 3,192 | 5,098 | 12,768 | 25,536 | 20,392 |
| **FAR** | **2,197** | **3,724** | **8,788** | **17,576** | **14,896** |

*Mesh-level stored vertex count multiplied by placements, not actual vertex-shader invocations. The four copies share one stored mesh; no multiplied vertex buffers. FAR saves **31.2%** vs reduced and **76.6%** vs full in submitted color triangles.

**1 shared vertex-color material, 0 model textures.** Model-only **1 draw / 2 including one directional shadow pass** for either a single object or all four instanced. Four loose objects: **4 / 8**. Standalone terrain and sky costs are not model-pass costs. See `DRAW-VERIFICATION.json` (render/shadow callbacks, not estimates).

## Attack-distance visibility and swap

At 390 × 844 the four projected FAR heights were **19.12–20.60 CSS px**. The quartet, gold/charcoal stripes, bright shoulders, toe accents and deep teal/slate base hold at actual size. Fine wear is sacrificed; the split among the three raised tips and the shorter front ring still reads. The original full-to-FAR changes are larger than reduced-to-FAR; no broad palette inversion or position jump was visible under the matched test camera. Treat the 2× change as measurable, not zero.

| Original vs FAR | Per-copy alpha outline XOR, 390 at 1× | 390 at 2× device pixels |
|---|---|---|
| Full | 2, 4, 5, 7 | 15, 22, 17, 18 |
| Reduced | 2, 2, 1, 1 | 5, 6, 3, 3 |

Masks use an alpha cutoff of 128 and the same transforms, camera and rasterization. Shadowed board renders are separate. Eight synthetic perspective follow poses, three target heights, and added 2× pairs at the top target: mean outline IoU **97.40%** vs full and **99.35%** vs reduced; max height changes **0.205 / 0.029 CSS px**, respectively. This is a local proxy, not an integrated gameplay camera. 32 swap reversals restored the original rendered PNG exactly; max orthographic height drift **0.174 CSS px**. Across every measured 1×/2×/75% comparison frame, each mask difference was within **1.34 CSS px** of the opposing outline; no difference farther than 2 CSS px was observed. The color evidence records thresholded zones across the same pixels, not a claim of exact catalog pigment measurement.

| Local four-up SwiftShader / one directional shadow | Median / p95 at native raster | Median / p95 at 75% raster |
|---|---:|---:|
| 390 × 844 FAR | 10.10 / 30.10 ms | 8.85 / 27.30 ms |
| 1280 × 720 FAR | 10.40 / 14.10 ms | 8.60 / 14.50 ms |
| 390 × 844 original reduced | 13.50 / 24.30 ms | 8.90 / 14.00 ms |
| 1280 × 720 original reduced | 14.10 / 25.00 ms | 10.30 / 22.70 ms |

Timing includes the diagnostic board and synchronized raster/readback overhead. It does **not** certify a physical phone, Safari, Duet's scene, a 30 fps floor or an allocation of milliseconds on a particular device. These costs can be smaller than timing noise. Use integrated evidence, not these numbers, for promotion.

## Verification and preservation

- All shipped JS/MJS and the standalone inline bundle pass `node --check`. Geometry replay checks exact ground Y, footprint/radial bounds, nondegenerate faces, unit-length normals, index bounds, shared material and buffer identity, orientation, matrix parity and disposal; `detail` changes no geometry.
- Actual standalone `file://`, desktop 1280 × 720 and 390 × 844, 1× and 2×, four cardinal rotations in attack and enlarged diagnostic. **32 rotation frames** plus shadow toggle: no outside requests, no console or WebGL errors. **64 matched canvases** checked exact bundle-vs-module parity with keyboard controls. 96 mount/remove cycles held the same warmed GPU geometry count and replayed matching pixels.
- No visible floating parts, gaps or z-fighting in the inspected angles. **60** reversed-order depth pairs across four headings, five camera positions and three clip ranges. Max **4** individual pixels over two channel values, largest connected component **1** px. This is a local screen-space diagnosis, not a claim of a watertight mechanical mesh.
- Both original local and previously delivered archives, the original near model module and the original White Classic PNG were checked before/after by SHA-256. Archive digest `b96596336e790514bf4b95e8f0680162bd9b4925af594efe110361cf23af4489`; original unchanged. The Classic control beside the new render is the exact original PNG bytes, not a re-render. No catalog, repo, loader or earlier delivery files modified.
- ZIP checksum manifest and unpack/readback checks are independent of the renders. The final in-thread ZIP was prepared as a single-folder archive. Scripts and JSON record exactly what was checked versus inferred.

- Threshold check: 76 diagnostic routes, 12 FAR selections only when explicitly enabled in Attack and at or below the same 21 CSS px v1-derived cutoff; the full PNG restored byte-for-byte after every test. This is not production wiring.

## Remaining differences to catalog and close v1

- **Gold:** the near decorative border is a simpler stepped return, and the center gold shape reads rounder/brighter from front and coarser on the shoulders. Several outer band widths are more uniform and the upper charcoal roll-off is flatter. Thin scuffs and tiny metal nicks do not survive the swap and are omitted.
- **Cold and teal areas:** fewer irregular ice planes; the near shoulder still presents a broad pale face instead of the catalog's broken frost. The far shoulder tint/crease is shallower and somewhat easier to lose at rotation. Pod plates, collar tonal variation and metal scratches are reduced. The deep teal mass and small oxidized accents remain; side recess depth and a secondary clasp are simplified, not claimed identical.
- **Plinth:** slate toe break lines and mint inserts are cleaner, side foot lips wider locally, purple front/back bridging flatter and more even. No catalog grass fringe or baked contact ink. Small heel chips and edge nicks folded into vertex color, not geometry.
- **Inferred:** away-side bridge ends, rear fasteners, heel color and attachment, underside rail joins/sole cuts, concealed interfaces between the bowl and plinth, and rear-facing decor returns follow v1 inference. The still does not verify those surfaces. Physical height is not observed; the software model height is exact to v1.

Logs: **153** authored configurations, **131** distinct triangle-position streams, **18** additional finish-only meshes, **4** repeats caught by hashing; **3,060** candidate WebGL captures, not that many edits. Review the grouped decision log and raw JSON for what was tested and why.
