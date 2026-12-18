# Laboratory · Level 11

**Review grade: close, not identical.** The building is original procedural three.js geometry and materials. Public art is used for observation and as the left side of the comparison, not as an extracted model, mesh, game texture, or texture projection.

## Exact level and what was built

- [Supercell’s June 2023 patch notes](https://supercell.com/en/games/clashofclans/blog/release-notes/patch-notes-june-2023-2/) list Laboratory 11 at Town Hall 13; the [TH14 release](https://supercell.com/en/games/clashofclans/blog/release-notes/full-patch-notes-th14-update/) introduces Laboratory 12. The [current level table](https://houseofclashers.com/home-village/army-buildings/laboratory) confirms the same break. This is level 11, not the gold central vessel at level 10 or the gold-rimmed green assembly at level 12.
- **Central case:** closed octagonal stone base and dark-turquoise wall; the stepped seamed purplish roof deck, recessed bolt bosses, dark fascia, purple gasket and gray front chevron; pale blue splayed braces and copper-colored flooring behind their front edges. The front reference shows a banded chevron, not a door with a sign or handle.
- **Upper chamber:** upright faceted, frozen-blue elixir vessel with a tilted cap, two crease lines, modeled bands and conformal frost glints. The small luminous cyan front sight is framed by the dark open retaining collar and four solid load-bearing jaws on an ice-blue foot. Apparent translucency is modeled with colored facets, a recessed interior look and highlights; there is no expensive screen-space transmission effect.
- **Left assembly:** tall dark teal auxiliary tank, cyan slit and dark window frame, rounded stone foot, rolled brass lid and dark polygonal plug. The black curled hose leaves a brass ferrule and enters the central roof.
- **Right assembly:** shorter dark pressure housing, steel shoulder band and purple cap, upright brass tube and black curled hose, wide-rimmed pale dial with a black axle and red pointer, and a dull gold strap below. The source doesn’t show legible graduations, so none were invented.

## Reference and color checks

- [Primary exact level 11, 210 × 210](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/army-buildings/laboratory/normal/level-11.png) and [House of Clashers level 11, 107 × 87](https://img.houseofclashers.com/images/laboratory/laboratory-level-11.3b9cea57d4c1.webp). Both are essentially the same front pose; neither verifies reverse-side details.
- **17 distinct matched comparison passes**. Count excludes identical model panels and test-only render frames. Aligned the primary pose via visible landmark centers on the cap, side tank, dial and brace feet, then checked the two references, cropped details and smaller silhouettes. The roof lighting is inferred from one front-facing illustration rather than independently known.
- Representative **source image** samples (sRGB, not material albedos): ice lid roughly `(158, 221, 253)`; shaded blue wall roughly `(110, 165, 233)`; bright cyan near the neck roughly `(105, 253, 255)`; slate crossing about `(110, 108, 137)`; lit brass about `(255, 245, 130)`; the dark side of the tall tank about `(5, 46, 59)`. Read shaded and lit areas separately from the localized glare. The approximation retains roughness, diffuse shading, bright upper glints and deeper side tones.

## Integration and measured performance

**3 × 3 nominal tiles**; one unit per tile; +Y up; +Z through the front chevron; origin at ground center. Model height about **2.11 tiles**. Measured outer geometry stays within the nominal footprint. For placement and collisions use the nominal tile occupancy, not the smaller physical envelope.

`createLaboratory11(THREE, { detail: true })` creates the grouped model. Set `detail: false` for base-view detail, or pass `batch: false` for named construction parts. `instanceLaboratory11(THREE, placements, { detail: false })` takes an array of `THREE.Matrix4` placements and shares geometry/material batches. Geometry is static; no game runtime or live simulator dependency.

| Detail | Triangles per model | Shared materials | One copy, no/with shade pass | Four instanced, no/with shade pass |
| --- | ---: | ---: | ---: | ---: |
| Full | 9,198 | 8 | 8 / 15 | 8 / 15 |
| Reduced | 7,128 | 8 | 8 / 15 | 8 / 15 |

One directional shadow pass adds seven caster batches. Counts are for the model only, checked with copies in frame; scenery and preview helpers are excluded.

## Remaining differences

1. **Vessel and cradle:** the reconstructed frozen lid and fracture lines are cleaner, the shoulder feels more regular, and the pale glints and cyan fade don't exactly follow the original painted translucency. My blue housing and charcoal clamp edges are more even.
2. **Tanks and fittings:** the brass lid is less luminous and more geometrically regular. The tank's cyan window and pressure gauge read a bit crisper; the hoses have smoother sweeps, and the violet pressure cap, silver band and dial housing differ slightly in thickness and reflected color.
3. **Case and ground:** my roof-ring seams and bolt shapes are more regular, the front dark chevron and ice straps have fresher bevels, and copper floor chips and mottling are simplified. The reference sprite's soft ground fringe is not reproduced on the white context.
4. **Inferred, not reference-verified:** reverse lower wall coursing, rear brace mounts, underside joins, internal tank and gauge supports and concealed hose socket depth. These are fully modeled where they affect orbit, using the visible construction language; the archive includes a labeled rear view and orbit strip.

## Testing and handoff

- **Standalone:** `preview.html` contains the bundled three.js viewer, works locally offline, and gives access to the included comparison when the source images are offline. No game code is run. White Classic shows a white plot, trees and background with the original model colors.
- **Editable:** `preview-module.html` and local JS source, after `npm ci`; `?lod=reduced` changes detail. `verify-render.html` measures one/four copies with and without a directional shadow.
- Extracted desktop, mobile viewport and true offline checks passed, including both detail modes, rear rotation, alternate-reference fallback and the static comparison fallback without WebGL. `npm test` checks closed topology, main geometry contacts, footprint and instancing. Precise results are in `RENDER-VERIFICATION.json`.
