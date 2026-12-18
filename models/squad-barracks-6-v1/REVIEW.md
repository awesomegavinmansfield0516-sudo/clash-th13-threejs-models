# Squad Barracks · Level 6

**Ready for review; not an exact match.** Original procedural three.js geometry and materials, with no packaged game mesh, texture, sprite, or animation.

## Build and exact tier

- **Training yard:** closed chamfered stone foundation, compacted tan sand, worn scarlet perimeter timbers, four ochre corner caps, pale two-step entry and off-center squared stone stop.
- **Straw effigy:** heavy cut-stone mount, layered ochre straw, irregular tufts, tied waist, two straw hands and blunt gray practice prop, voluminous purple hood with a dark crown seam and hanging cheek guards, and a chipped concentric red and cream target.
- **Practice obstacle:** two tapered stone piers, each with a warm-gold socket and a low pink luminous cap; three wood rungs physically joined into both piers. All features are static.
- **Exact TH13 verification:** [Supercell’s Clash of Titans release notes](https://supercell.com/en/games/clashofclans/blog/release-notes/the-clash-of-titans-update-is-rolling-out/) document one max-level increment per Town Hall from TH8 onward. At TH13 that gives level 6. [House of Clashers' table](https://houseofclashers.com/home-village/army-buildings/squad-barracks?th=13) independently places level 6 at TH13. The purple-hooded dummy and pink-capped obstacle distinguish this view from level 5’s balloon and level 7’s metal helmet and yellow caps.
- Visual sources: [ClashMasters illustration, 132 × 151](https://clashmasters.app/wp-content/plugins/clashmasters-bases/assets/item-level-icons/squad-barracks-6.webp) and [House of Clashers illustration, 98 × 113](https://img.houseofclashers.com/images/squad-barracks/squad-barracks-level-6.45fb1e651bd0.webp). The second shows taller pink glints above essentially the same pose rather than a different, verified angle. The model follows the low pink caps in the primary view.

## Comparison and palette

**19 matched comparison passes**, counting different rendered model panels rather than duplicates, same-pose copies, draw-call frames, or the white-context changes. Calibrated an orthographic look from the primary illustration using visible landmark centers, then checked both source publications, close views and normal phone framing. The primary source’s small size preserves silhouette better than tiny surface detail. The material values below are art inputs, not claims about game textures or exact neutral albedo.

- Violet hood, matte-to-satin: approximately `#3A2C59–#795AA7`. Tan straw and dark twine: approximately `#6D562F–#D9C18D`. Target: faded old brick red with cream concentric rings and warmer chips.
- Warm charcoal stone and scuffed pale gray entry: approximately `#43443D–#A39887`. Tan sand: approximately `#815F39–#BF9E72`, with mottled grain and restrained amber contact shade.
- Red perimeter paint: approximately `#65362F–#CA6658`. Ochre/gold sockets: approximately `#775F35–#DABA78`. Independent pale pink range, roughly `#B43D8C–#FCCBF4`, for visible top highlights.

## Integration and measured performance

**3 × 3 nominal tiles.** One unit per tile; +Y up; +Z points through the step; origin at the ground center. Modeled height about 2.93 tiles. Foundation stays in the placement footprint; the decorative front stair/stop extends about 0.02 tiles beyond it. Use the nominal footprint for adjacent tiles.

Use `createSquadBarracks6(THREE, { detail: true })` for the full model, `detail: false` for the smaller LOD, or `instanceSquadBarracks6(THREE, placements, { detail: false })` with an array of `THREE.Matrix4` placements. `batch: false` exposes the named construction parts for inspection. The normal model and the four-copy instanced version share eight material batches. The low pink highlights do not cast a separate shadow.

| Detail | Triangles per model | Shared materials | One model, no/with shadow | Four instanced, no/with shadow |
|---|---:|---:|---:|---:|
| Full | 14,890 | 8 | 8 / 15 | 8 / 15 |
| Reduced | 10,038 | 8 | 8 / 15 | 8 / 15 |

One directional shadow pass adds seven caster draws. Counts exclude scenery and reviewer helpers. Materials and model geometries are shared with live instances; dispose them only once those users are gone.

## Remaining differences

- **Purple hood and straw:** the reference has a flatter, blockier brow, softer folds and more uneven wraps. My fold edges and crown seam are cleaner, and the straw body still looks like more distinct bundled tufts where the source has softer, broader patches.
- **Dummy props:** the blade-shaped prop and hand do not have every original notch or wear patch. The shoulder straw, target rings, lashings and layered chest texture are more clearly outlined and more regular than the reference.
- **Piers and rungs:** the source stone courses have stronger uneven edge wear, more variable shapes, and a less tidy pinkish scuff. My rungs are cleaner and straighter in color, and both luminous caps are regular modeled volumes rather than the source’s painterly glints.
- **Yard and entry:** my stone base seams and corner fittings are cleaner, the sand grain and contact shadows are reconstructed rather than identical, and the steps and stop differ slightly in their bevel, width and outer position. The reference has more irregular wear and softer color shifts around the threshold.
- **Inferred, not reference-verified:** reverse hood, concealed straw crown packing and dummy joins, the far side of the straw rig and target, unseen pier faces and rung socket depths, obscured threshold corners and the underside. The preview includes a labeled rear inspection and an eight-angle orbit.

## Verification and review files

- `preview.html` is standalone with bundled three.js. It opens from the extracted ZIP, including offline. The live public image requires a connection; without it the included matched PNG is available. A static comparison/white Classic fallback is also available where WebGL 2 is unavailable.
- `preview-module.html` is the editable reviewer; run `npm ci` then serve the extracted folder locally. `?lod=reduced` changes the preview LOD. `verify-render.html` isolates single/four-copy drawing. `npm test` checks axis and scale, valid vertex data, instancing, watertight part topology and physical contacts at the slab, plinth and both ends of each rung.
- Desktop and mobile browser checks, extracted-file offline checks, source fallback, and both LODs were run. `RENDER-VERIFICATION.json` gives measured draw calls, dimensions, matched passes and checks. The white Classic PNG has a white plot, white trees and white backdrop; the model’s own original tan yard remains tan.
