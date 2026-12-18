# Cannon 19 Far v1 · Review

**Close, not identical. Attack distance only.** The blue inset, gold collar, dark faceted casing, purple bands, teal footing and icy corner shoes read as the same building in the side-by-side switchover. Standard is the default and the seven-copy benchmark. This is one additive module, not a catalog integration or an update of the original v1. The original saved module and ZIP hashes match their starting values.

## References and scope

- Exact [Cannon Level 19 standard catalog still](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/cannon/normal/level-19.png), **238 × 195**, standard appearance. The board also preserves the already shipped [geared standard](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/cannon/geared-up-normal/level-19.png) and [geared paired](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/cannon/geared-up-burst/level-19.png) looks as optional appearances of the same static prop. The comparison panels use the same camera and world scale for v1 reduced and Far; the archived catalog view and light are approximate matches, not known equivalent camera parameters.
- [ClashMasters TH13 catalog](https://clashmasters.app/items/buildings/cannon/?th=13) confirms the 3×3 reservation and cap of Level 19. The seven-copy layout is the benchmark specified for this job. Source hashes identify the exact picture pixels used only inside comparison artwork.
- No asset extraction, traced geometry, game file dependencies, gameplay, or animation. Color and geometry are authored procedurally. The decorative faces remain closed icy surfaces. The only catalog pictures in the ZIP are inside visual comparison sheets.
- The same **3×3** planner footprint, centered ground origin **[0,0,0]**, **Y up**, **+Z** forward and one tile per unit. The visible extent and height match the shipped reduced geometry across modes. Standard and geared standard measure **1.976143** units tall; the paired look measures **1.895292** units. Keep the planner reservation and use the unchanged placement matrices; some visual parts slightly overhang the nominal tile box.

## Measured submission, with one optional directional shadow pass

| Path | Color-pass triangles | Color + shadow triangles | Logical vertices | Model draws, no shadow / with shadow |
|---|---:|---:|---:|---:|
| One standard | 2,498 | 4,996 | 6,014 | 1 / 2 |
| Seven batched standard | 17,486 | 34,972 | 42,098 | 1 / 2 |
| One geared standard | 2,702 | 5,404 | 6,350 | 1 / 2 |
| One geared burst | 4,100 | 8,200 | 9,666 | 1 / 2 |
| Six standard + one geared standard | 17,690 | 35,380 | 42,434 | 2 / 4 |
| Six standard + one geared burst | 19,088 | 38,176 | 45,750 | 2 / 4 |

Seven separate standard copies are **7 / 14** draws. All paths share **one material** and have **zero model textures**. The seven-copy vertex figure represents logical placements: instancing stores the **6,014** vertices once, plus the instance matrices, rather than storing seven repeated meshes. The material keeps distinct roughness/metalness values in the vertex stream. Low-frequency pigment is baked from the procedural color field; the far shader does not evaluate the original multi-sample wear noise per fragment.

Standard fits the **2,500** target with **2,498** triangles, **12.2%** fewer than v1 reduced, and cuts its uniform batch draws from **5 / 10** to **1 / 2**. Existing geared looks fit the **4,400** ceiling but are above the standard stretch target. The raised-grip surround and two distinct exterior silhouettes in the paired look had visibly worse color or shape continuity when simplified further. Only one geared placement is assumed in any measured mixed layout; there is no claim for seven geared Cannons.

## Native 390px swap

Same 390 × 360 CSS px canvas, frame, tile center, cardinal yaw, light and single directional shadow pass. The mask numbers compare model-only alpha at >127, not a padded portrait box. The per-copy color numbers use the exact same padded crops in both frames so antialiasing, pigment and applicable shadows can change RGB without changing the outline. The raw RGBA mask inputs are included.

| Copy | Projected height (CSS px) | Outline-mask pixels changed | RGB crop pixels changed | RGB crop pixels changing ≥8/255 |
|---|---:|---:|---:|---:|
| 01 | 20.00 | 0 | 234 | 18 |
| 02 | 19.94 | 0 | 236 | 23 |
| 03 | 18.60 | 0 | 228 | 20 |
| 04 | 18.60 | 0 | 211 | 20 |
| 05 | 19.94 | 0 | 236 | 22 |
| 06 | 18.60 | 0 | 218 | 23 |
| 07 | 18.60 | 0 | 208 | 21 |

The complete 1× frame changed **1,571** RGB pixels, **147** by ≥8/255; the native 2× frame changed **6,046**, **570** by ≥8. No broad outline or hue jump in the reviewed fixtures. Across 210 additional model-only samples the standard silhouette average overlap was **99.92%**, worst **99.21%**. The primary 1× exact mask match does not imply pixel identity or universal exactness.

Additional laboratory checks: 18 perspective frame pairs (including two fields of view and different light azimuths) averaged **99.93%** silhouette overlap. The 48-frame moving-camera check at **75% internal resolution** averaged **99.93%** overlap after the same bilinear upscale for both models. These are camera fixture comparisons, not Duet's actual attack rendering or a timing benchmark.

## Visible differences and inferred surfaces

- **Blue insets:** the front blue center is smoother and slightly rounder, with a broader, softer transition in the bright icy area than the catalog. The rear and flank ice wedges lose some fine crystalline irregularity.
- **Gold and purple:** the warm front collar has simpler facet breaks and more regular bevel width; the rear gold shields and plum seats have cleaner edges. The flange accents read but lose the catalog's small uneven highlights.
- **Footing and body:** slate-plum toe noses and ice pads are tidier; the teal floor has less mottling. The dark casing has simpler patchy shading and cleaner band breaks. The geared surround is flatter where the two decorative pieces meet, and the wood mounting drops the small raised grain strips.
- **Inferred:** rear/underside panel shapes, hidden seat backing, internal joinery between the stone shoes and gold cladding, and concealed surfaces behind the geared grip. No independent exact-Level-19 rear image was found. The rear and orbit plates explicitly label these views. The attack fixtures include inferred backs when rotated.

## Verification and limitations

- **GEOMETRY.json:** Node module execution, indexed geometry, unit normals, duplicate/degenerate-face checks, exact old reduced bounds, origin and several placement transformations, shared material, and no model maps. Original source and ZIP hashes are checked separately in **SYNTAX.json**.
- **WEBGL.json:** 44 actual model-only WebGL draw cases and 880 paired harness captures. Standard solo, direct instance, batch wrapper and loose draws, with and without one directional shadow pass; both six-plus-one geared mixes are separately measured.
- **OFFLINE.json:** Desktop and 390 CSS px at 1×/2×, all three appearances, both inspect/attack entry points, four cardinal headings, and keyboard/visual controls; 144 rotation frames with **zero external requests and zero console errors** in the file-based preview.
- **DEPTH.json:** 96 clipping-range comparisons across three appearances, four cardinal rotations and four view angles. **No visible z-fighting**. The largest replays changed at most 3 isolated pixels by ≥8 (largest single-channel change 33/255); no connected broad plane flicker was found. **INTEGRATION.json:** 72 paired loose/instanced proofs and 96 appearance/original swaps. One shared far material and three cached appearance geometries. The only renderer texture in that test is the optional light's shadow map.
- Every JS/MJS file passes syntax check, including the vendor files. The ZIP was extracted byte-for-byte and **SHA256SUMS** was replayed. **FILE-LIST.txt** is the full archive manifest.
- **Chromium / SwiftShader does not certify actual phone FPS** or performance in Duet's integrated scene. Duet owns the real frame-cost measurement. No catalog integration was attempted. **$0 spent, no paid tools, and no extra-usage credits.**
