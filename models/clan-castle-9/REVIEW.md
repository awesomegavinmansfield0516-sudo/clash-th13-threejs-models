# Clan Castle 9 — full-source comparison checkpoint
**Review status: not approved.** Do not treat this as a reference-identical model or start the next building before the acceptance check. No uploaded game asset is used in the model.

## Public references
- [House of Clashers, Look 9](https://houseofclashers.com/home-village/army-buildings/clan-castle?th=13#look-9), [largest gallery version, 252 × 264](https://img.houseofclashers.com/images/clan-castle/clan-castle-level-9@2x.e3911730d9c2.webp): visible decorative Treasury coins, three-quarter view.
- [Fandom Clan Castle level gallery](https://clashofclans.fandom.com/wiki/Clan_Castle), [native Level 9 image, 239 × 260](https://static.wikia.nocookie.net/clashofclans/images/5/5d/Clan_Castle9.png/revision/latest?cb=20200906004338): unoccupied blue roof and bare feet, same three-quarter view. No source verifies the rear/interior.
- [TH13 Level 9 and 3 × 3 footprint](https://clashmasters.app/items/buildings/clan-castle/?level=9&th=13).

## What changed after opening both full gallery images
1. Rebuilt each visible wall as two framed inset blue-gray slate plates with a stepped mullion, sharpened the three-piece brass latches, and moved them upward to the reference height.
2. Three large scored teal roof panels, raised aqua seam highlights, narrow black seam beneath gold coping. Added directional procedural surface grain.
3. Thicker angular blue ice bevels and a lower dark violet V frame, fine teal wear on the dark canopy, higher plum collar, more angular soles and inset teal details.
4. Added separate physical coin geometry for the House of Clashers state. Coin disks use an original beveled profile with painted rims; two roof rows and separate asymmetric corner piles. Front-view comparison was repeated with both states and without substituting one reference for the other.

## Matched-view refinement, 17 Dec UTC
- Recut the ice to a corner-aligned kite with a thicker blue facet and a lower near-corner top. Tightened the purple cap rails and moved the camera to a shallower orthographic comparison angle.
- Inset the slate plates behind raised jambs and reshaped the dark stone claws into sloped, inset forms. Rebuilt the gold coping as individually chamfered seams and tightened the brass latches and the inset roof well.
- Thickened the Treasury coin profile, tilted the rear overlaps, and rearranged the outer spill. Reduced roof seam aliasing and anchored the procedural grain in castle-local coordinates.
- Fixed grass surfaces hidden by the dirt top in the Classic context crop, and tested with WebGL shadows.

## Follow-on geometry and color pass
- Rebuilt all slate frames as actual hollow trim with recessed facing slabs; added harsher contact shadows at individual feet and shortened the overly tall front pillar face. Sculpted the side ice with a varying-height bevel.
- Dropped the deck into the coping, darkened the inner well, and added short tapered seams. Realigned 21 Treasury roof coins using matched-view geometry landmarks, not an image or projection in the exported model. Rechecked the original two published states.
- Matched colors using local visual swatches rather than adjusting overall exposure; the front foot and slate were too light, the roof a little too saturated, and the front coping already close. Reran WebGL checks after the revisions.

## Ice and stone silhouette refinement
- Replaced overlapping ice caps with a single raised faceted surface spanning a three-stage bevel. Made the outline slightly asymmetric, varied the ridge, added narrow cyan edge glints, and tuned the clear coat from the matched-view highlights.
- Broke the feet into smaller carved heel facets, added shading under the cantilevered stone shields and near the ground, and aligned the two review panes horizontally by three pixels without altering the world-space asset.
- Reran the geometry checks and rendered both reference states and the Classic crop. The rear and overhead controls were also exercised; they do not verify source details from those angles.

## Remaining visible differences
- The references show finer deep bevels and more broken cyan glints around the ice than the generated surfaces.
- Door frame depth, foot profile and baked contact shadows still read differently in the reference.
- The procedural roof grain and coin stack silhouettes remain visibly more regular. The last comparison uses both reference states at matching display scale; no hairline source texturing is embedded or copied.

## Module and tests
`createClanCastle9(THREE, {detail:true, treasury:false})` returns a footprint-centered Group (one world unit per tile, Y up, +Z front). Use `group.setTreasuryVisible(true)` to choose the second static display state. Neither state represents code for a physical mechanism.
- Body bounding size: 2.976 × 2.976 tiles, height 2.571; unoccupied floor origin at zero. Treasury spill is decorative and can overhang the occupied grid slightly.
- Empty comparison: 9,261 triangles in detail, 8,321 in reduced detail; visible coins add 9,216 triangles. For village production, convert repeated coins to an InstancedMesh and batch compatible static meshes by material, then swap to lower-poly coin profiles at village zoom.
- Colors: charcoal #26383F, canopy slate #615C76, periwinkle #7683AD, plum toe collar #815075, gold coping #D79D35/#E5AD38, roof blue #3C8FAA/#277E9C, cyan ice #74BFEA.
- Browser WebGL preview tested against both reference states, including context, roof and rear controls. A rear view of the reconstruction is not a claim to reproduce the unseen source.

Preview: `npm ci`, run `python3 -m http.server 8000` and open `http://localhost:8000/preview.html`. The native module and scenery are original JavaScript. The HTML references public art only in the separate comparison pane. `node verify.js` validates ground origin, occupied footprint, numeric geometry and treasury toggle. No GitHub changes.
