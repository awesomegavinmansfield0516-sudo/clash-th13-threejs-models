# X-Bow 8 · v1 review

**Self-grade: close, not identical.** Against the exact-level Ground still, the raised gold magazine, split graphite track, taupe/slate arms and gold wraps, inset aqua nose, lilac pivot, teal timber deck, ice shoes and gold radial braces read together at a glance. The piece is visibly a Level 8 X-Bow in full and reduced detail at 390 px. It should not be passed off as the catalog art.

## Reference and state

1. **Priority:** [CoC Data exact-level Home Village X-Bow 8 catalog still](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/x-bow/normal/level-8.png), 205 × 200 pixels, on white in the review. Its top profile, open purple-filled magazine, static Ground orientation and palette control this release.
2. **Visual cross-checks:** [Clash of Clans Wiki Level 8 Ground still](https://static.wikia.nocookie.net/clashofclans/images/e/e9/X-Bow8_Ground.png/revision/latest), [Clash of Clans Guide Level 8 icon](https://coc.guide/static/imgs/defense/bow-8.png), and [Level 8 Air & Ground still](https://static.wikia.nocookie.net/clashofclans/images/f/f7/X-Bow8_Air.png/revision/latest). The Ground thumbnails corroborate the presentation and are not substitute angles; the Air & Ground still has a different upper incline. The two poses were not averaged. Only the Ground pose above is included. No unloaded or separate projectile model. The catalog shows violet inside the magazine and no clearly staged bolt in the visible channel, so the channel is shown without one.
3. **Grid:** [Clash of Clans Guide Home Village entry](https://coc.guide/defense/bow) gives **3 × 3** and **four placements at TH13**. [Supercell's Level 8 introduction](https://supercell.com/en/games/clashofclans/blog/game-updates/coming-soon/) pairs Level 8 with TH13. [ClashMasters' TH13 level table](https://clashmasters.app/items/buildings/x-bow/?th=13) corroborates the level cap but displays a conflicting **4 × 4** size; the guide and existing Home Village placement convention govern this package. No login or game automation.
4. Reference art is displayed on white as comparison material only. The model is freshly scripted geometry plus vertex color, without game files, extracted assets, texture projection or model textures.

## Remaining differences to polish

- The far arm reads as a broader, simpler sweep through its return; the catalog has tighter reverse curvature and a more irregular gray flank. The thin tied cord and the wraps keep their silhouette, but their fine braid, gold grooves and anchor wear are less distinct than the reference.
- The gold magazine is more even in its long walls and rim; the dark hinges and the purple insert are cleaner and have fewer of the catalog's small value breaks. The split channel and side rails are straighter; the catalog has more local gouges and edge wear.
- Chipped gold shoulders are in the geometry, but turnover and fastener faces stay thicker and simpler. The turquoise nose insert has a flatter illumination gradient. The foreground trim tabs, especially the base steps, retain more regular bevels and less patchy patina than the still.
- The ice panels are shallower and lighter at the facet transitions; the original has more mottled blue-white frost and irregular broken highlights. The teal plank color is close but the streaks are broader and more parallel. The plum cuff and slate toe silhouettes are smoother, with fewer deep chipped recesses and no baked grass fringe.
- Back of the magazine and housing, away-facing arm details, corner-fastener backs, dark support seams and underside joinery are plausible continuations, not observed views. The absolute height, some depth proportions and the slant of unseen faces are inferred. The review angle is matched by eye and bounded by image comparisons; it is not recovered game-camera calibration.

## Integration and performance

Centered ground origin `(0,0,0)`; Y up, +Z forward, one unit per tile. Visual height 2.241 units in both LODs; roughly 2.70 × 2.70 visible at cardinal orientations within 3 × 3 planner occupancy. Geometry attached to the exported prefab only; no terrain, grass, collateral building or local scene decoration.

| LOD | One placement | Four placements | With one shadow: one / four |
|:---|---:|---:|---:|
| Full | 10,273 | 41,092 | 20,546 / 82,184 |
| Reduced | 3,892 | 15,568 | 7,784 / 31,136 |

One shared vertex-color material; zero model textures. The subject is one merged mesh per LOD; a homogeneous set of four is one InstancedMesh. Measured model-only calls: **1/2** single or batch, **4/8** four unbatched, without/with one directional shadow pass. A mixed full/reduced board requires two homogeneous batches, **2/4** calls. For full-base use, select reduced (62.1% fewer triangles). Scene decorations and shadow maps do not count as model textures or per-building geometry.
Normalized 16-bit normals and colors keep raw geometry buffers at 649,182 bytes full and 228,936 reduced (about 31% below the same indexed geometry with float normals and colors). In the 615 × 600 studio A/B, the normalized build differed by no more than one 8-bit channel step per pixel.

The release exports `createXBow8`, `instanceXBow8`, `batchXBow8`, `removeXBow8` and `xBow8Spec`. The reduced detail drops hidden bevels, wire-finish and microscopic surface changes while retaining the loaded magazine, colored shoe plates, gold trim, side-on profile and dominant arch.

## What was verified

Archive SHA-256 manifest, byte-for-byte extraction, JavaScript syntax, indexed nondegenerate geometry, normal winding, ground contact, cardinal footprint parity, batched transforms, two LODs, shadow pass and actual browser redraws. The standalone HTML was tested under `file://`, offline, at desktop and 390 CSS pixels, both LODs, mobile device scale 1× and 2×. No outside requests or console/page errors. Its local modular equivalent was cross-checked with the standalone. See test evidence JSONs. The measured software rendering counters do not prove native phone speed or the integrated Duet scene’s frame rate.

The draw counts also held through 64 backing-scale checks (0.75×, 1×, 1.5×, 2×), and 98 responsive/orbit checks kept the model or contained base plot in view. Full and reduced live masks agreed at least 98.3% across the tested viewpoints. These are layout, geometry and rendering checks, not a rating against the game still.

The comparison and White Classic prints are checked at full size. [COMPARISON-LOG.md](COMPARISON-LOG.md) separates geometry changes from lighting, camera and presentation checks. Remaining differences above are visible limitations, not an argument that the render matches pixel for pixel.

**$0 spent; no extra-usage credits.**
