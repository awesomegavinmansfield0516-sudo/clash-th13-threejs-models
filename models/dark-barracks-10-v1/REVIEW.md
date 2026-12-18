# Dark Barracks · Level 10

War Base Lab, Town Hall 13 tier. **Review candidate; not an exact match.** The module is an original three.js reconstruction. No game mesh, texture, sprite, or other game data is embedded. The public illustration appears only in the comparison evidence or as an external reference in the reviewer.

## Exact tier and level markers

- [Supercell’s June 2023 notes](https://supercell.com/en/games/clashofclans/blog/release-notes/patch-notes-june-2023-2/) place the Apprentice Warden unlock at TH13 / Dark Barracks 10. Occupancy is **3 × 3 tiles** ([building catalog](https://goblinsfarm.com/wiki/buildings/dark-barracks.html)).
- The Level 10 model has a **closed, slanted brown tome with a hot-magenta hexagonal crystal**, gold corner bindings, and a real layer of exposed page edges. Level 9 shows an open upright book and a cauldron; Level 11 instead shows a large sculpted gold crest and a lantern vessel. Neither substitute is in this model.
- The tome sits in an open red-and-slate canopy with four charcoal piers, studded angular gold capitals and foot collars, and two gold threshold blocks. The front silhouette has a solid slanted slate fitting, dark wedge and raised rail, branched wooden staff with crimson wraps, two chipped wooden treads, and a low pale-yellow flame at ground level.

## Reference method

- [Primary exact Level 10 art, 248 × 232](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/army-buildings/dark-barracks/normal/level-10.png), and [independently hosted Level 10 art, 131 × 148](https://coc.guide/static/imgs/army/dark-elixir-barrack-10.png). The second rendering is lower-resolution art at essentially the same angle, not a verified reverse view.
- Compared at an empirically aligned orthographic front three-quarter pose (46° azimuth, 38° elevation). Fit the silhouette first, then compared gross widths, top and bottom anchors, studs, staff and lower props, crossbeam, book and material transitions, at normal and smaller view sizes. Made 32 matched comparisons, not counting repeated identical render captures or isolated performance frames.
- The look was assessed from compressed and shaded public art, not original colors or assets. Nominal diffuse ranges: charcoal iron `#29262C–#4D4751`; purple-slate foundation `#2C2839–#6C6581`; canopy red `#68242E–#DF5E56`; brass edge highlights `#88521D–#F4B74F`; darker foot gold `#67431D–#D49B43`; wood `#493022–#8A643F`; silver slate `#3A3643–#A19EAC`; pink crystal `#A73591–#FA8DF1`; flame core near `#FFFFF1`. These are palette inputs, not claimed neutral albedo readings from the reference.
- The white Classic evidence has a white backdrop, white terrain and white foliage, with grayscale shading only on the scenery. It is a small Classic inland context per the preview convention, not a green scenery render.

## Integration and performance

- Scale: **1 unit per tile**, +Y up, +Z front, origin at ground center. Height about **2.97 tiles**. The masonry stays inside the 3 × 3 logical placement. The decorative front stairs extend about **0.15 tile** beyond the nominal +Z tile edge; use the declared tile footprint for layout, not the visual bounding box.
- `createDarkBarracks10(THREE, { detail: true })` returns the full grouped tile model. Set `detail: false` at base view scale. Pass `batch: false` only to inspect named components. For model-bank repeats use `instanceDarkBarracks10(THREE, placements, { detail: false })`, where each placement is a `THREE.Matrix4`.

| Detail | Triangles per copy | Shared materials | One copy, no/with shadow | Four instanced copies, no/with shadow |
| --- | ---: | ---: | ---: | ---: |
| Full | 13,742 | 8 | 8 / 15 | 8 / 15 |
| Reduced | 9,874 | 8 | 8 / 15 | 8 / 15 |

The one-directional-light shadow count is 8 camera batches plus 7 caster batches, with all copies in view. It excludes scenery and helpers. One immutable geometry/material template per material per LOD is shared across instances; the instance bounds are recomputed from the placement matrices. The flame, jewel and sparks are static, with faint baked amber bounce rather than a per-instance light. Dispose shared geometry and materials only when all users of that LOD are done.

## Remaining differences

1. **Tome:** the reference’s spine rolls into the edge more softly. My gold corner wraps have cleaner outlines, the fore-edge page line is straighter, and the crystal/bezel has more regular facets and a crisper highlight.
2. **Canopy and piers:** my cast gold shoulders, black rivets, red corner sleeve and gold retainer are more uniform. The reference’s far cap flares more to the right, and its charcoal piers and brass collars have more irregular, warmer wear and softer patterned shading.
3. **Foundation and entry:** the basalt seams and corners are cleaner than the reference’s, and the two gold threshold blocks are more evenly cut. The slate fitting is more rectangular at the lip, the wooden treads are slightly shallower and sit higher in projection, and the staff’s upper fork and binding do not trace the small turns in the source.
4. **Flame:** my warm reflection and distinct flame facets are less diffuse than the reference’s nearly white glow and scattered orange/white spill around the bottom stairs. The neutral white review does not reproduce the source’s faint ground fringe.
5. **Inferred rather than verified:** rear panel courses and hardware, underside of the plinth and steps, inner bracing, concealed book corners and dark interior junctions. These are modeled as closed volumes using material and structural continuation, not credited as exact reference matches.

## Verification

- `preview.html`: standalone, offline-build HTML with bundled three.js. The model, orbit controls, and white Classic view run without internet. The external comparison illustration falls back to the included PNG when offline.
- `preview-module.html`: editable review page, after `npm ci`; serve directory over local HTTP. `?lod=reduced` selects reduced detail. `verify-render.html` isolates one/four instancing with optional directional shadows.
- `npm test` checks tile scale, bounds, batch sharing, instance bounds, finite vertex/normal data, outward-wound closed topology for each named part, and volume contacts at the principal structural joins. `RENDER-VERIFICATION.json` contains measured geometry and render-draw counts, responsive cases, and neutral white plot samples.
- Browser proof: tested desktop, mobile, and extracted standalone offline, including the comparison image fallback, both LODs, five draw-count azimuths and eight inspection angles. No application console errors. With WebGL disabled, the mobile preview still opens the included white Classic image.
