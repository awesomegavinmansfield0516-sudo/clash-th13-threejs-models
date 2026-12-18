# Hidden Tesla 12 Far v1 — review

**Grade: close, not identical; for attack-scale use only.** The silver orb profile and position, pale ice collar, dark slate taper, gold shoulder and toe accents, and two outward hatch shapes survive the far cut. The switch stays in the same place and has no broad outline or hue jump in the 390px fixture. The pixels are not identical: there are localized differences on the base, cable, collar, and bright points. Inspect mode is for review, not a justification for using it up close.

## Reference and geometry

- Exact Level 12 raised [catalog still](https://static.wikia.nocookie.net/clashofclans/images/0/05/Hidden_Tesla12.png/revision/latest), 140 × 205, also byte-matched to the [data catalog mirror](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/hidden-tesla/normal/level-12.png). [House of Clashers Level 12 image](https://img.houseofclashers.com/images/hidden-tesla/hidden-tesla-level-12.e7cebceea063.webp) independently corroborates the raised pose and palette, but shows essentially the same angle. The catalog still governs identity; the read-only v1 reduced mesh governs switchover.
- [ClashMasters TH13 catalog](https://clashmasters.app/items/buildings/hidden-tesla/?th=13) lists the **2 × 2** footprint and level **12** cap. [THCheck’s town-hall table](https://clashthcheck.com/en/defense/hidden-tesla/) lists **five** at TH13.
- World origin at ground center **(0, 0, 0)**, Y up, +Z forward, one tile per unit. Nominal display height **3.595**; both v1 and Far measure **3.594910** from ground. The extrema match the shipped v1 in all three axes within measured precision: X **−0.938073 to +0.984740**, Z **−0.863000 to +0.953367**. The rear and exact unit height are not independently verifiable against a single catalog angle.
- Raised / revealed, idle state only. No retracted asset, no effects, no animation. The comparison inset is the only catalog imagery in the package; no game files, meshes, textures, or projection are used by either the module or the preview.
- This is an additive module. The original archive and module are byte-identical to the read-only starting copy; the starting archive hash matches the previously delivered Library file. The original module and archive are not included or re-exported in this package.

## Measured rendering costs

| Placement path | Triangles: color | Triangles: color + one shadow | Logical vertices | Model draws: color only / with one shadow |
|---|---:|---:|---:|---:|
| One far Tesla | 2,192 | 4,384 | 4,401 | 1 / 2 |
| Five far Teslas, instanced | 10,960 | 21,920 | 22,005 | 1 / 2 |
| Five far Teslas, separate | 10,960 | 21,920 | 22,005 | 5 / 10 |
| Previously shipped v1 reduced, solo | 4,572 | 9,144 | 8,552 | 6 / 12 |
| Previously shipped v1 reduced, five instanced | 22,860 | 45,720 | 42,760 | 6 / 12 |

**52.1% fewer triangles than v1 reduced.** One shared indexed geometry stores only 4,401 vertices; the five-copy figure counts logical placements, not five vertex buffers or GPU vertex shader invocations. One shared material and zero model textures, no geometry groups. The standard light/shadow response uses a packed vertex surface attribute alongside vertex colors; this keeps the original steel, ice, gold, lacquer, slate and cable roughness/metalness in one draw without painting a single uniform sheen across the model. Each directional shadow adds one model draw in this test. Preview scenery and its shadows are separate. The exports, placement options and cleanup instructions are in `README.md`.

## Switchover at native 390px width

Same camera, matrices, light and plot before and after; the only swap is the model. Each full illustration panel is **390 CSS px** wide, frame heights in device pixels are listed at 1× for the matched projection. The crop checks use identical rectangles around both copies, without registration or rescaling. A changed pixel means at least one RGB channel differs; ≥8 and ≥16 use the maximum absolute 8-bit sRGB channel difference. The outline test is separate, using the model-only alpha mask at >127 coverage.

| Copy | CSS px projected height | Outline-mask different pixels | Any changed RGB crop pixels | ≥8 / 255 | ≥16 / 255 |
|---|---:|---:|---:|---:|---:|
| 01 | 20.00 | 1 | 118 | 71 | 44 |
| 02 | 19.06 | 1 | 124 | 64 | 34 |
| 03 | 18.81 | 2 | 112 | 51 | 28 |
| 04 | 19.06 | 0 | 127 | 66 | 34 |
| 05 | 20.13 | 0 | 118 | 62 | 34 |

Across the complete primary frame, including the contact and cast-shadow edges, **607** pixels changed at all, **316** by ≥8 and **174** by ≥16. Across 210 model-only samples including subpixel offsets, 19–21px views and four cardinal orientations, the 50%-coverage outline overlap averaged **99.58%** and was never below **97.21%**. Overall world-space bounds do not move, but there are still a few contour-sample differences on individual tiny views. The primary native frames and the labeled crops are included. The supplemental JSON has six camera poses (including independent near/subpixel framing), shadow-on/off captures, and the 2× primary check. Native numbers are not the same as counting pixels in the enlarged crop artwork.

A supplemental perspective check paired **18** 390px frames (90 tower pairs). It covered both 29° and 36° fields of view, an opposite light direction, and both shadow settings. Far copies measured **17.3–20.8 CSS px** tall, and their silhouette overlap averaged **99.52%** against v1 reduced (worst **98.16%**). This is a lab camera, not an integrated Duet test. See the perspective JSON and native example pair.

## Remaining differences

- **Orb and gold pins:** the orb is the same faceted silhouette as v1 but the source glints are more irregular, the lower prong shanks now have one taper rather than the original stepped shape, and the dark neck bands and small gold seating points still read flatter. The top electrodes retain the extra gold bevel where it affects the read.
- **Ice and mint collar:** blue masses still read broader and cleaner than the catalog, and the far chamfers and mint tubes are simpler. The faint frost/rib transitions are folded into color instead of modeling each buried strip.
- **Slate and cables:** fewer side facets, gentler grain changes and simpler dark cable curves; the vertical secondary runs have fewer segments and the small violet sleeve/mouth facets are gone. The reduced shading breaks make parts of the base slightly lighter at 390px.
- **Feet and hatches:** the gold toe lip is flatter, the cyan sockets are simplified inset faces rather than the deeper v1 cuts, and the hatch rails have cleaner edges and fewer hinge pins. The outline of the angled plates survives. Local color and shadows can still shift a few pixels.
- **Inferred surfaces:** the back of the head/neck seat, rear slate plates and braces, rear cable return and seat, inward hatch hinges, and plinth underside follow v1’s inferred structural language. Neither catalog angle verifies those surfaces. The rear is fully three-dimensional and not a billboard.

## Verification

`node --check` passes. The verified archive extracts byte-for-byte and its internal SHA-256 manifest passes. All four cardinal rotations, matching 2×2 placement boundaries, shared resources, five-instance offsets, and instance/batch wrapper parity passed. The fully bundled offline `preview.html` was exercised at desktop and at 390 px with 1× and 2× device pixel ratios: 48 view/rotation frames, shadow toggles and controls, **zero outside requests and zero console errors**. Render evidence includes 664 final matched harness captures, including 40 actual model draw cases. The 24 parity comparisons confirmed the batch wrapper is pixel-identical to the direct instance path; separate transforms had up to 4 pixels ≥8 in any comparable case (largest cluster 1). Across 72 original/far swaps, geometry allocations stabilized at six original buffers and one far buffer; the only renderer texture was the single light's shadow map. Depth rerenders found no visible z-fighting at inspection size. At worst, 1 isolated device pixel changed by ≥8 channel values in one replay (maximum channel change 14/255); no contiguous surface flicker.

These are **Chromium WebGL2 / SwiftShader** draws, geometry, pixels, and offline checks. They do not establish physical-phone frame rate, Duet’s integrated scene FPS, or the 30 fps gate. No front-end code was changed. **$0 spent; no paid tools or extra-usage credits.**
