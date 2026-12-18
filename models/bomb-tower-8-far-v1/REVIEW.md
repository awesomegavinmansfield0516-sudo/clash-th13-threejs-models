# Bomb Tower 8 FAR v1 / review

**Close, not identical; attack use only.** The defining read is the single recessed chestnut shell under the teal deck, across from blue supports and a low amber stripe, with a pale wick accent. The shell remains a shallow faceted 3D volume so the low opening and occlusion survive an orbit. The amber uses baked vertex color for a readable flash, not a light, effect, or gameplay state.

## Sources and integrity

- [Fandom exact Level 8 catalog image](https://static.wikia.nocookie.net/clashofclans/images/b/bc/Bomb_Tower8.png/revision/latest), 150×200. The catalog still is used only as an inset in the comparison sheet.
- [House of Clashers Level 8 visual cross-check](https://houseofclashers.com/home-village/defenses/bomb-tower). [TH13 count and 3×3 footprint corroboration](https://clashprogress.com/database/defenses/bomb-tower).
- The originally delivered bomb-tower-8-v1.zip is the swap target. Its Full and Reduced variants were controls, under the same camera, placement, color space and lights. The FAR is new authored profiles and plates. Fit corrections use measured original support limits, not original topology or textures. Original ZIP, module, both LODs and White Classic are unchanged; see ORIGINAL-INTEGRITY.json.

## Measured swap and fit

Binary alpha ≥128, model-only transparent raster. XOR is in device pixels with FAR-only and the original coverage denominator shown separately. Projected CSS size comes independently from vertex extrema. The 390 fixed proof fits only the Full original to 21.000 CSS px under the fixed camera.

| Sample | DPR | Copy | Full CSS width × height | FAR CSS width × height | XOR px | Full coverage | FAR-only | Overlap RGB MAE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| edge-mask-0-1 | 1 | 1 | 16.665 × 21.000 | 16.404 × 20.848 | 5 | 228 | 2 | 17.47 |
| edge-mask-0-2 | 2 | 1 | 16.665 × 21.000 | 16.404 × 20.848 | 34 | 903 | 11 | 18.26 |
| edge-mask-1-1 | 1 | 1 | 19.730 × 21.000 | 19.636 × 20.831 | 9 | 264 | 3 | 15.98 |
| edge-mask-1-2 | 2 | 1 | 19.730 × 21.000 | 19.636 × 20.831 | 37 | 1039 | 11 | 17.43 |
| edge-mask-2-1 | 1 | 1 | 18.093 × 21.000 | 17.810 × 20.677 | 6 | 248 | 2 | 18.28 |
| edge-mask-2-2 | 2 | 1 | 18.093 × 21.000 | 17.810 × 20.677 | 26 | 988 | 4 | 18.63 |
| edge-mask-3-1 | 1 | 1 | 19.610 × 21.000 | 19.517 × 20.695 | 12 | 274 | 5 | 16.36 |
| edge-mask-3-2 | 2 | 1 | 19.610 × 21.000 | 19.517 × 20.695 | 44 | 1071 | 15 | 17.75 |
| mask-390-1 | 1 | 1 | 16.549 × 20.750 | 16.289 × 20.626 | 5 | 221 | 2 | 17.43 |
| mask-390-1 | 1 | 2 | 18.041 × 19.147 | 17.956 × 18.884 | 7 | 224 | 4 | 16.95 |
| mask-390-75 | 1 | 1 | 9.132 × 11.450 | 8.989 × 11.382 | 0 | 39 | 0 | 17.76 |
| mask-390-75 | 1 | 2 | 9.955 × 10.565 | 9.908 × 10.420 | 2 | 38 | 2 | 18.61 |
| mask-390-2 | 2 | 1 | 16.549 × 20.750 | 16.289 × 20.626 | 31 | 884 | 8 | 18.32 |
| mask-390-2 | 2 | 2 | 18.041 × 19.147 | 17.956 × 18.884 | 41 | 888 | 15 | 18.78 |

| Direction | DPR | XOR span | FAR height CSS px | Max FAR-only pixels |
| --- | --- | --- | --- | --- |
| out | 1 | 7–15 | 20.535–20.883 | 5 |
| out | 2 | 39–65 | 20.535–20.883 | 25 |
| in | 1 | 12–12 | 20.556–20.893 | 6 |
| in | 2 | 41–56 | 20.556–20.893 | 21 |

| Camera | Samples | Peak FAR−Full width CSS px | Peak FAR−Full height CSS px |
| --- | --- | --- | --- |
| orthographic | 432 | 0.000000 | -0.003216 |
| perspective | 1296 | 0.000000 | -0.003792 |

These are matched-frame differences, not a claim of a perfectly identical swap. No translation or rotor jump is visible in the native proof. At 2× there are visible small contour and brown/amber value changes around the heel edges, ice and low opening. The ground-only shadow comparison shows four XOR pixels at 1× and 47 at 2×; centroids moved under half a CSS pixel in this fixture.

## Remaining differences

- The slate heels use broader, tidier facets and omit the finer toe notches. Small rear heel chips and armor nicks are omitted.
- The icy corner faces are more upright and smoother, with fewer tiny facets. Blue apron and shoulders are flatter and the corner clasps and violet bedding are simpler.
- Four broad teal planks replace most thin deck breaks and timber grain. Gold rails and clamps have simpler returns and no fine rivets.
- The single front shell is faceted with simpler brown bands; the collar and wick have fewer facets and the amber stripe is flatter. No animated or emissive effect.

**Inferred, not reference-verified:** rear braces and their returns, lower heel catches, underside courses, the rear ice-rim continuation, interior cradle surfaces, and concealed frame joints/fastening. No verified Level 8 rear catalog photograph; the rear sheet compares to v1 and labels the inference.

## Verification and limits

- 2,478 triangles and 6,450 stored vertices per copy. Two placement total 4,956 color triangles or 9,912 with one directional shadow pass. One material, no textures. One draw batched, two with shadows.
- Cardinal world bounds and ground anchor use the original planner contract. Near-ground bands, shadow footprint and camera sizing are sampled separately, not inferred from tile width.
- Offline at 1280×720 and 390×844, 1× and 2×, attack and diagnostic views, four rotations each: 32 rotation checks, 0 outside requests and 0 console errors.
- Reverse face submission at 60 sampled angle/rotation/depth combinations: up to 4 changed raster pixels per pair, peak 41/255 channel difference. Not a universal depth proof.
- Syntax, archive CRC and SHA-256 verification; all entry bytes compared to extracted copies. Chromium 145.0.7632.6 with SwiftShader does not certify a physical phone or integrated Duet FPS. Palette data are measured within matched projections, not exact catalog swatches.
- $0 spent. No extra-usage credits, paid tiers or unrelated building work.
