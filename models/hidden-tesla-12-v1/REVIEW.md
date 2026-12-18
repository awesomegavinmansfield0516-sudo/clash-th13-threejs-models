# Hidden Tesla 12 v1 · raised-state review

**Grade: close, not identical.** This is the standard Level 12 **raised, idle** state. It has an original cut-face finial and gold electrodes, icy outer shoulder with mint rails, segmented collar and slate risers, inset violet sockets, dark curved cables, four recessed gold foot sockets, and two offset opened hatch plates. No alternate or retracted asset is supplied: the exact-level references verify raised front views, not a reliable retracted geometry. No arcs or attack animation. The rear, inner hinges and braces not directly visible from the front are reconstructed rather than verified.

## Reference and TH13 scope

- [Fandom native Level 12 raised catalog image](https://static.wikia.nocookie.net/clashofclans/images/0/05/Hidden_Tesla12.png/revision/latest), 140 × 205. The [Clash of Clans data catalog mirror](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/hidden-tesla/normal/level-12.png) was byte-identical. Used for the raised front comparison, not as a texture, stencil, game mesh or preview input.
- [House of Clashers exact Level 12 gallery image](https://img.houseofclashers.com/images/hidden-tesla/hidden-tesla-level-12.e7cebceea063.webp), 82 × 110. Cross-check of visible silhouette and colors. This is essentially the same raised angle, not independent rear evidence.
- [ClashMasters, TH13 Hidden Tesla](https://clashmasters.app/items/buildings/hidden-tesla/?th=13) lists **level 12 max** and **2 × 2**. [THCheck, town-hall table](https://clashthcheck.com/en/defense/hidden-tesla/) corroborates level 12 and **five placements** at TH13.
- Visible height **3.595 units** from the ground plane. The footprint remains 2 × 2, one tile per unit, Y up, group origin centered at ground. Approximate tight visible span is 1.92 × 1.82 units. A comparison image inset and iteration atlas are for review only and are not loaded by the model.

## Remaining differences

- The catalog's finial has less regular bevel wear, brighter clustered glints, and slightly less even electrode size and angle. The silver facets and prong tips are deliberately modeled, but their individual cuts and surface colors are approximations.
- The gold shoulder point is still too clean; the segmented blue collar and mint strip are a little broad compared with the catalog, and the violet cable collars are more even. The smallest surface wear marks are simplified in the reduced build.
- The raised right hatch rim is straighter and a bit thick, the left hatch angle is an approximation, and the lower rails and green socket interiors are neater than the reference. The rear connections and portions of the underside are inferred. Neither source has a sufficiently clear native-resolution rear or retracted view.

## Geometry and draw counts

| One shared batch at the same LOD | Full triangles | Reduced triangles | Draws without / with one directional shadow pass |
| --- | ---: | ---: | ---: |
| One Tesla | 7,998 | 4,572 | 6 / 12 |
| Five instanced Teslas | 39,990 | 22,860 | 6 / 12 |

Six shared materials, zero model textures. The reduced geometry uses about 43% fewer triangles, retaining the finial, prongs, base silhouette, opened flaps and strong accent colors. Draw numbers were measured in an isolated actual WebGL render, excluding White Classic scenery and the 44-tile layout preview. These are not projected frame times for a user's phone.

## Evidence and verification

`hidden-tesla-12-comparison.png`, `iteration-atlas.jpg`, full White Classic, contained green Classic, 390px full and reduced mobile, detail, finial, housing, inferred rear and the full-scale far layout are included. The layout contains generic neutral scale blocks and only five of this same Tesla, not another modeled defense. See `GEOMETRY-VERIFICATION.json`, `WEBGL-VERIFICATION.json`, `CAPTURE-VERIFICATION.json` and `SHA256SUMS` for checks and counts. Standard browser offline preview tested on desktop, 390px, and 390px HiDPI with no console errors or external requests. Modular source uses only the supplied local files.

The local integration harness additionally compared five separate placement groups against the instanced result. They produced identical pixels at both LODs with shadows on and off in the test host, while dropping 30 to 6 visible draws (60 to 12 with one shadow pass). After both LODs warmed up, 48 placement/LOD swaps held at twelve shared geometry buffers and one renderer shadow texture, with no model textures. See `INTEGRATION-VERIFICATION.json`.
