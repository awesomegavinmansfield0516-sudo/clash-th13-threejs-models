# Inferno Tower 7 · review

**Close, not identical.** The upper shapes read differently in the right way: the single form is one recessed red-brown cup, and the multi is a dark red prism with three visible focal openings. The tall lilac/charcoal shaft, the inset magma rows, square icy front, teal corner marks, two molten side curtains and broad four-heel base are shared.

## References and what they establish

1. [CoC Data Home Village Level 7 Single](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/inferno-tower/normal/level-7.png) and [Level 7 Multi](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/inferno-tower/multi-target/level-7.png), each **155 × 215**. They are the priority for shape, color and facing. No extraction, mesh tracing or texture projection was used. Art is only in the separate review images.
2. [Supercell's Town Hall 13 release notes](https://supercell.com/en/games/clashofclans/blog/news/december-update-patch-notes/) establish Level 7 at TH13. [Clash of Clans Guide](https://coc.guide/defense/dark-tower) shows the **2 × 2** footprint and **three** TH13 placements.
3. [Clash Ninja's depleted examples](https://www.clash.ninja/guides/the-inferno-tower) show that the active-looking lava and lenses go dark when depleted. These pictures show a different tier. The exact Level 7 depleted front was not available, so the dark lens wells and cold lower cavity are a labeled **inferred Level 7 translation**. There are no orange curtains in depleted. The two charged idle poses follow the exact-level art. Smoke wisps are omitted; no firing beam, animation, logic or game login.

## Named differences for polish

- **Single cup:** the lip is a little more round when foreshortened and the recessed amber facets more regular. The hottest area has less of the reference's uneven red feathering, and no transient ash/smoke.
- **Multi head:** the apertures are cleaner pentagons with more definite edges and a slightly heavier lip; the reference has more eroded red transitions and irregular hot spots within each opening.
- **Crown and shaft:** the blue ice steps are chiseled but cleaner and more uniformly light; the graphite tooth faces fewer fractures, and the teal sockets' exact shapes and wear still differ. The stepped copper neck and the gold stops at the lower plum bars are more regular. The central orange panels have fewer tiny hue breaks and nicks.
- **Lava and foot:** the two static curtains hold steadier widths and curvature than the still, especially the brighter near/right one. The molten basin has a cleaner edge and less orange falloff into the charcoal cavity; the brown saddle and slate toes remain smoother and more even, with fewer small slate splinters and a simpler ash perimeter.
- **Inferred:** rear bronze saddle and ash-ledges, rear optic face count and fasteners beyond the three visible, rear path of the collar seam, underside joinery and extent of the lower hearth, unconfirmed rear and side depths, inferred absolute height, and exact Level 7 dark/depleted surface treatments. Only the two visible side flows are modeled; no additional backside streams are asserted.

## Measured model costs

## Model counts, no shadow → one shadow pass

| Head, charge | LOD | Triangles, one | Triangles, three | Estimated height (units) |
|:--|:--|--:|--:|--:|
| Single, ready | Full | 9,935 → 19,870 | 29,805 → 59,610 | 2.754 |
| Single, ready | Reduced | 4,032 → 8,064 | 12,096 → 24,192 | 2.741 |
| Single, depleted | Full | 9,557 → 19,114 | 28,671 → 57,342 | 2.754 |
| Single, depleted | Reduced | 3,876 → 7,752 | 11,628 → 23,256 | 2.741 |
| Multi, ready | Full | 9,907 → 19,814 | 29,721 → 59,442 | 2.834 |
| Multi, ready | Reduced | 4,119 → 8,238 | 12,357 → 24,714 | 2.834 |
| Multi, depleted | Full | 9,535 → 19,070 | 28,605 → 57,210 | 2.834 |
| Multi, depleted | Reduced | 3,963 → 7,926 | 11,889 → 23,778 | 2.834 |

One material, zero model textures. Per-vertex emissive color is carried in the same draw as the geometry; no point lights, transparencies, beam geometry or textures are attached. All three homogeneous placements use **1 draw / 2 with one shadow**; three loose placements use **3 / 6**. These are measured renderer submissions. Height values are model measurements, inferred as game dimensions.

**Evidence:** 221 actual logged captures, including 18 geometry revisions rendered in both heads, 120 camera frames and 40 lighting frames. Final camera and color verification are separate from geometry edits. The model was inspected on white, on the contained Classic plot, at 390 CSS px, and reduced in a 44-tile test board. Eight state/head/LOD combinations were checked. The minimum tested full/reduced silhouette overlap was 95.4%; this is LOD-to-LOD, not a similarity score against the catalog.

**Offline evidence:** 24 desktop/mobile checks, 16 standalone/modular image parity cases, 48 isolated draw/shadow counts, and 128 orbit silhouette comparisons. The emission isolation revealed bright pixels in ready and zero in depleted under black background with zero scene illumination. Geometry and browser counts are in the verification JSONs. Checks were executed in software Chromium; they do **not** claim native phone or integrated Duet fps.

**$0. No extra-usage credits.**
