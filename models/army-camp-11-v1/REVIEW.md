# Army Camp 11 · TH13

An original, empty, lit camp for War Base Lab. No troop models, game assets, or gameplay automation. The model is a reusable square-footprint placement module, independent of the comparison and scenery.

**Level-11 markers:** Four low, broad charcoal corner guards with raised gold points and open gold seats; four dark crossframe beams around a shallow square fire bowl; warm split logs with low orange flames and gray ash stones; irregular pale flagstones surrounding the structure. The level-10 reference has much slimmer corner posts. The level-12 reference has round orange fire-lit tops on darker reddish bases instead of level 11’s metal-and-gold crests.

## Integration

```js
import * as THREE from 'three';
import { createArmyCamp11, instanceArmyCamp11 } from './army-camp-11.js';

// One camp with the standard planner footprint:
scene.add(createArmyCamp11(THREE, { detail: false }));

// Many camps: one actual InstancedMesh per shared material group.
// Pass the planner’s grid transforms; factory coordinates are tile units.
const placements = [new THREE.Matrix4(), new THREE.Matrix4().makeTranslation(4, 0, 0)];
scene.add(instanceArmyCamp11(THREE, placements, { detail: false }));
```

- Nominal footprint: **4 × 4**, 1 unit per tile. Ground-center origin `(0,0,0)`, +Y up, +Z front. All pavers fit within the placement square. Flame tip is approximately one tile high.
- The factory shares a named material library and cached batched geometries per Three.js instance and detail mode. Use `batch:false` only for editing specific named meshes. The planner instancing export accepts existing `THREE.Matrix4` tile transforms and does not resize the models.
- **7 material objects, 7 draw submissions** for one batched camp in the visible pass (shadow pass separate). Four cloned camps measured 28 calls; four camps through the instancing export measured **7 total**, with the same visible triangle count and geometry. Orange flame surfaces use one transparent, single-pass batch. No matching image is loaded by the module.
- The full model has **13,092 triangles**; reduced detail has **9,429**. Both use seven merged geometries and seven shared materials, verified by `npm test`.
- Open **army-camp-11-preview-standalone.html** directly in a WebGL browser, no build step. For the editable version run `npm ci` and serve the ZIP’s folder, then open **army-camp-11-preview.html**. Only the separate reference panel needs internet. The standalone model and packaged matched PNG work offline.

## Reference and construction checks

- [Public CoC Data level-11 full view](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/army-buildings/army-camp/normal/level-11.png), 282 × 227, is the matched source. [House of Clashers level 11](https://img.houseofclashers.com/images/army-camp/army-camp-level-11@2x.d4c34c8f71bd.webp) shows a highlighted placement mode. [Goblins Farm level-11 art](https://goblinsfarm.com/assets/art/buildings/levels/army-camp-11.webp) shows the central fixture without the pale outer stone field. The secondary public crops corroborate the guards and hearth, not paving, color, or a rear elevation.
- [Supercell’s TH13 release notes table](https://supercell.com/en/games/clashofclans/blog/release-notes/patch-notes-june-2023-2/) identifies Army Camp 11 at TH13. [Level 10](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/army-buildings/army-camp/normal/level-10.png) and [level 12](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/army-buildings/army-camp/normal/level-12.png) public looks were used only to check level identity.
- The exterior flags are separately shaped original profiles. The bronze-black support frame contains a genuinely open inset around the ash floor. Steel rails, gray chips, angular gold points, split wood grain, dark ember fragments and orange flame tongues are all independent native geometric pieces; the tonal breaks use vertex color and original procedural material variation, not source artwork.
- Pose sweeps, 24 matched WebGL render comparisons, thumbnail checks, close-ups and orthographic orbit inspection were used to dial in the loose paving, low hearth, chiseled posts, and fire. Rear geometry is viewable but not presented as a verified reverse angle. Geometry tests check the open inset, counts, bounds and instanced neighbor placements. Classic white scenery uses the same shared landscape treatment as the previous releases.

## Remaining differences

- The foremost flagstone in the reference is wider and flatter. Several reference side stones have softer corners and fill more of the gaps around the guards.
- The source’s cast rails and guard shoulders have softer, patchier highlights and more variation between sides. The reconstructed bevels and gold seats are more regular.
- The source fire has finer orange streaks and denser charred wood grain. The model’s flame tips are more distinct and its gray ash rim is cleaner.
- The public views use essentially the same top three-quarter angle. Reverse faces, undersides, and obscured joints are inferred rather than reference-verified.
