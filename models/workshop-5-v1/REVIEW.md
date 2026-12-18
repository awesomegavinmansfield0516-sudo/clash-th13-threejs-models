# Workshop · Level 5

**Grade: close, not identical.** This is original procedural three.js scenery. Public source images were used for visual review, never as model textures, extracted meshes or geometry inputs.

## Identity, source and match

- The [Workshop upgrade table](https://houseofclashers.com/home-village/army-buildings/workshop) lists level 5 at Town Hall 13 and level 6 at TH14. The Home Village Workshop [occupies 4 × 4 tiles](https://goblinsfarm.com/wiki/buildings/workshop.html); this is not the similarly named Clan Capital structure.
- Exact public artwork: [CoC Data, 330 × 330](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/army-buildings/workshop/normal/level-5.png) and [House of Clashers independent crop, 120 × 161](https://img.houseofclashers.com/images/workshop/workshop-level-5.4aa4b413ec00.webp). The references show essentially the same near angle. The primary is used in the main comparison because it includes the empty ground area.
- Level markers carried by the model: three individually shaped red-orange balloons with separately routed tethers, the weathered gold-banded oak crane with a mint top inset, the pale counterweight, slate turntable, two suspended bands and decorative hanging hook, low coral-red timber shed, lavender plan and rolled scrolls on the foreground crate, the rear tan trestle and cut dark fittings, and the vacant gray pad with broken pale edging. The crane and paper drawing are nonfunctional scenery props.
- **20 distinct matched front comparisons.** Camera and placement were checked with the pad corners, red canopy, counterweight, pulley, balloon centers, and the plan crate, then checked at phone scale and on white Classic terrain. The count omits repeated exports and orbit-only views. The broad silhouette, main masses and material families were locked before detailing.

## Measured model cost

| LOD | Triangles per Workshop | Shared materials | One copy, no / one directional shadow pass | Four instanced, no / one directional shadow pass |
| --- | ---: | ---: | ---: | ---: |
| Full | 15,132 | 9 | 9 / 18 | 9 / 18 |
| Reduced | 11,238 | 9 | 9 / 18 | 9 / 18 |

Nominal **4 × 4 tile footprint**, ground-center pivot, one unit per tile, +Y up and +Z front. The physical bounds at both detail levels fit inside the occupancy rectangle; height is about **2.41 tiles** to the highest balloon. Counts exclude scenery, overlay and ground. The standalone viewer uses the same mesh source, not a model export or screenshot fallback masquerading as WebGL.

Import **createWorkshop5(THREE, { detail: true })** from workshop-5.js; set detail:false for reduced geometry. Named individual construction parts are available with batch:false for inspection, not for phone rendering. For automatic sharing of meshes and draw calls, use **instanceWorkshop5(THREE, placements, { detail: false })** with THREE.Matrix4 placements. The default is static idle. No runtime image/textures or game assets are required to render the model.

## Remaining differences and reasons

- **Canopy and cabin:** the reconstruction’s red plane is flatter and the board cuts, studs and window recess more regular. The reference has darker notches, stronger plank-end variation, and a less even transition from warm timber to cool gray wall. This is remaining finish work within the cap.
- **Boom and hanging hardware:** the source counterweight, dark swivel and hanging hook have more irregular contours, and the sharply cut pulley edge and ochre wrap read heavier in the source. The reconstruction’s boom grain and gold lifting-rope loops are cleaner and its hanging assembly is slightly slimmer. These differences remain after the matched passes, not from missing pieces.
- **Balloons, rack and desk:** the source balloons have softer uneven lower lobes, deeper oranges and a denser overlapping set of knots. The model trestle supports and ash-gray footings are more orderly. The plan uses original decorative marks, not the source’s exact graphic; paper folds and roll curvature are approximate.
- **Pad and contact:** the reconstruction has a more regular perimeter, softer diffuse dust patches and a tidier edge around the cabin and crate. The source ground fringe and stray chalk look finer. Matching the irregular wear and anti-aliased sprite fringe still needs material work, not more duplicate trim.
- **Inferred, not time omissions:** rear wall board joints and rail, underside of the canopy and counterweight casing, back of the raised bench, rear rope joins, and the occluded footing planes. These are modeled as closed continuations of visible elements. The rear render is a geometry check, not an independent rear reference.

## Render verification

Open **preview.html** from the extracted ZIP. Its WebGL 2 renderer and three.js are bundled; the Workshop model renders without network access. If the public reference image cannot load offline, the left pane links to the included static matched comparison. If WebGL is unavailable, links to both static previews replace the canvas. **Next angle**, **Rear view**, **Crane close-up**, **Blueprint close-up**, **Reset view** and **Try reduced detail** are interactive. **preview-module.html** is the unbundled entry for a static local server.

**verify.js** checks both LODs’ welded topology, bounds, structural contacts and shared render batches; run npm ci then npm test for the editable source. **verify-render.html** measures Workshop-only draw behavior with and without shadows. **RENDER-VERIFICATION.json** records real WebGL checks, desktop/mobile viewports, true offline extraction checks, and no-WebGL fallback. Mobile checks are emulated viewports, not physical-phone hardware. Included inline images: the same-scale front comparison and white plot with white Classic trees.
