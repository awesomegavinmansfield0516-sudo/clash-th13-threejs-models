# Mortar 13 v1 | Review

**Grade: close, not identical.** 34 distinct registered WebGL comparison rounds in the resumed assignment. **COMPARISON-LOG.md** records the changes. The public source views are 180 × 180; enlargement is evidence, not extra source detail. The module contains no source pixels, downloaded models, firing, or gameplay code.

## Verification and sources

- **TH13 level cap: 13.** [Supercell's release notes confirm level 13 at TH13](https://supercell.com/en/games/clashofclans/blog/news/the-spring-update-is-here-2/). The [ClashMasters TH13 table](https://clashmasters.app/items/buildings/mortar/?th=13) marks 13 as the maximum. [House of Clashers' upgrade table](https://houseofclashers.com/home-village/defenses/mortar) puts level 14 at TH14.
- **Four placed; 3 × 3 tiles.** Cross-checked the size and availability in [Clash of Clans Guide](https://coc.guide/defense/mortar) and [pinned CoC Data](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/data/home/defenses/mortar.json). These are corroborated public data, not footprint/count claims found in Supercell's patch notes.
- **One eligible Mortar can be geared up.** [Supercell's gear-up announcement](https://supercell.com/en/games/clashofclans/blog/news/march-update-home-village-balancing/) describes a single Mortar at TH10. The independent upgrade record lists a level-8 Home Village Mortar and level-8 Builder Base Multi Mortar as prerequisites. The planner may store upgrade separately from appearance; this prefab does not implement gameplay.
- **Visual states checked.** The [standard gallery image](https://img.houseofclashers.com/images/mortar/mortar-level-13.985a8dd52082.webp) shows a tall teal-rimmed cup and raised blue grip. The [alternate gallery image](https://img.houseofclashers.com/images/mortar/mortar-level-13-alternate.6b95b771fda0.webp) shows three smaller cups and the lowered grip. The [CoC Data visual catalog](https://coc-data.chiefpansancolt.dev/docs/images) supplies the third, geared-up-normal, with one cup and no exposed selector assembly in that icon. This third distinction is a gallery observation, not evidence of every camera angle or in-game context. No additional static level-13 appearance was verified.
- Exact comparison views: [standard](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/mortar/normal/level-13.png), [geared standard](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/mortar/geared-up-normal/level-13.png), [geared burst](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/mortar/geared-up-burst/level-13.png). Reconstruction camera is an estimated orthographic yaw 41°, pitch 53°, not a recovered game camera.

## Observed and reproduced

| Feature | What the model carries |
|---|---|
| Level identity | A deep teal double-step lip, amber cavity, divided icy blue band, and an icy diamond distinguish 13 from the gold/silver casing at 12 and the gold-rimmed purple casing at 14. |
| Housing | Two sculpted dark cheeks, plum seams, squared gold boots and clasp tabs, slate braces with pale blue cheeks and mint reliefs. |
| Standard vs. geared | Observed one/one/three cup count and raised / absent / lowered selector silhouettes. The triplet uses separate geometry with clearance checked from above and the inferred rear. |
| Materials | Stained teal steel, rough slate, wood end grain, pale gold, faceted frost-blue panels and an amber bowl. All painted vertex pigment and procedural material variation, no photo textures. |

A simple thresholded shape check at matched framing improved from 0.699 / 0.761 / 0.705 in the resumed baseline to 0.829 / 0.834 / 0.826 in release, in standard / geared-standard / burst order. This is a rough foreground intersection-over-union measure, not a visual identity or color score. The known layout quantities and state counts match the public references. No modeled surface is claimed identical. Color values are guided by already-lit reference pixels; the original source materials and light rig are unknown.

## Remaining visible differences

- The dark gimbal faces are straighter and more regular, with cleaner plum channels and a less jagged shoe-to-ground contact than the source. The lighter outer blue wedges have sharper bevels and more orderly facets than the painted sprite.
- The gold clips and feet still look squarer, and their highlights are broader and less chipped. The lower center blocks are more angular and the negative space reads differently from the painted ground shadow.
- The green lip glints are softer and occupy a broader arc. The amber gradient and streaks remain more uniform than the reference's sharp vertical streaks; the three cups have slightly more regular spacing and a different lower lip overlap.
- The forward icy diamond and its border are cleaner, with fewer small hard breaks; the blue steel band has less varied shade at the seams. The lateral brown fitting is an approximation at the image's resolution.
- The raised grip is slightly straighter, the lowered grip reveals more of its lighter end, and the timber and lavender selector foot have cleaner joints and fewer edge chips.

**Inferred, not verified:** rear stone and metal continuations, underside and bedding, backs of the icy inserts, hidden joint faces behind the straps, and obscured surfaces where the three cups meet their footing. The rear, overhead, and side evidence are genuine model renders, **not** matches against a rear source. The public images found show essentially the same front three-quarter view.

## Footprint and measured cost

Ground-center origin (0, 0, 0), Y up; +Z is the selector side. Neutral yaw 0. Reserve 3 × 3 tiles in all modes. Heights are from full-detail geometry. Triangle totals and draws exclude scenery; shadows mean one directional pass.

| Configuration | Height, tiles | Full triangles | Reduced triangles | Meshes / shared materials | Draws off / on |
|---|---:|---:|---:|---:|---:|
| Standard | 2.064 | 8,032 | 4,682 | 7 / 7 | 7 / 13 |
| Geared standard | 2.064 | 7,396 | 4,418 | 6 / 6 | 6 / 11 |
| Geared burst | 1.609 | 14,848 | 8,358 | 7 / 7 | 7 / 13 |
| Four standard (instanced) | — | 32,128 | 18,728 | 7 / 7 | 7 / 13 |
| Three standard + one burst (grouped) | — | 38,944 | 22,404 | 14 / 7 | 14 / 26 |
| Three standard + one burst (compact) | — | 38,944 | 22,404 | 7 / 7 | 7 / 13 |

The four-standard path hardware-instances shared buffers. Mixed compact trades higher vertex storage for fewer draws. Reduced preserves defining color blocks and silhouettes and cuts hidden bevels, ring and inset subdivisions, tertiary amber samples, and some small wear cuts. There is no per-frame JavaScript, animation, runtime light, or asset texture attached to the model. These are renderer counts, not a physical phone FPS claim.

## Verification and files

- Standalone and modular previews; geometry/batching contract; both LODs and all three modes. Desktop and 390 × 844 mobile viewports checked from the extracted ZIP with Chromium offline. **WEBGL-VERIFICATION.json** contains results.
- Matched front composite, white Classic and separate green Classic views, two rear views, normal and burst detail, overhead and side inspection, two true 390px captures and one four-placement reduced compact proof.
- **README.md** has the adapter contract, mode keys and disposal. **GEOMETRY-VERIFICATION.json** has exact mesh counts and bounds. Three.js and its MIT notice are bundled locally.
