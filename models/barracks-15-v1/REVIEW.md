# Barracks 15 · TH13

A game-inspired, original procedural model for the War Base Lab planner. It has no game models, source textures, extracted geometry, or scripts that operate the game. Public art is shown separately in the comparison. **Idle appearance only.** The alternate troop-training pose is not claimed or included.

## How to see level 15

- Flattened steel Dragon Rider helm. Two upswept flattened horns, a gold slit eye in the shadowed cheek, a stepped steel muzzle and a distinct low mounting seat.
- Red plank roof and slate eaves with black square socket recesses and narrow hot-pink bands.
- Tall teal pole with a silver finial and hanging red–cream–red windsock; three-plank timber observation deck and four broad ladder steps on the asymmetrical slate rubble tower.
- Recessed framed doorway, red-ringed training target, grey paving and the inert dark ground prop.
- Level 14 uses an icier side structure and a purple roof fixture instead. Level 16 replaces the helm and windsock with a tall sculpted plate. [Supercell’s TH13 unlock notes identify the Barracks 15 tier.](https://supercell.com/en/games/clashofclans/blog/release-notes/summer-update-21-full-notes/)

## Model bank

```js
import * as THREE from 'three';
import { createBarracks15, instanceBarracks15 } from './barracks-15.js';
const readyForPlanner = createBarracks15(THREE, { detail: false });
// Add either the reusable single asset or the instanced group, not both at the same tile.
scene.add(readyForPlanner);
const positions = [new THREE.Matrix4(), new THREE.Matrix4().makeTranslation(3, 0, 0)];
// For repeats instead: scene.add(instanceBarracks15(THREE, positions, { detail: false }));
```

- **3 × 3 tiles**, 1 unit per tile, +Y up, +Z toward entrance, ground-center origin at (0, 0, 0). Overall height approximately 3.13 tiles including the pole. The footprint does not need any integration rescaling. `detail:false` is recommended for whole-base view; `batch:false` is a parts inspection mode, not a planner mode.
- Geometry is batched by eight cached material families, shared across placements. True `InstancedMesh` batches, with instance bounding boxes and spheres, carry shared materials and optional shadow flags. Three.js culls an instanced batch as a whole; for a large village pass clustered placements. Counts below refer to the model, not the ground, reference photo, scenery, or the renderer’s shadow-map texture.
- With one direction light, the asset submitted **8 visible calls without shadows** and **15 total with shadows** (8 visible plus 7 depth draws). Those counts held both for one model and for four simultaneously visible copies passed to `instanceBarracks15`. Measured on both detail modes and multiple azimuths. The eyes do not cast shadows. A second shadow-casting light or additional shadow maps are not included.
- **12,990 triangles full-detail; 9,480 reduced.** Geometry, bounds, material sharing, the recessed entrance, closed rear, and continuous inner windsock lining are tested with `npm test`. Optional **verify-render.html** displays actual visible and shadow calls when served alongside the editable preview.
- Open **preview.html** directly for the self-contained preview. For the editable version run `npm ci`, serve the folder, and open **preview-module.html**. The separate public image panel may be offline; it offers the bundled comparison PNG if the image cannot load. The model and Classic scene still render. The extracted ZIP is tested on desktop, phone-size viewport, and without reference network access.

## Reference and material decisions

- [Primary exact-level public crop](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/army-buildings/barracks/normal/level-15.png), native 215 × 256. [Alternate public crop](https://goblinsfarm.com/assets/art/buildings/levels/barracks-15.webp), 113 × 132. Adjacent [14](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/army-buildings/barracks/normal/level-14.png) and [16](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/army-buildings/barracks/normal/level-16.png) views are identity checks, not construction inputs.
- Chosen base colors are visual estimates from compressed, lit colors, not unlit texture samples. Roof reds span roughly `#96382C`–`#D65643`. The ranging teal edge `#243C45`–`#496465`, gray-blue steel `#5E687C`–`#9199AB`, gray-violet eave caps `#514C65`–`#837E9E`, magenta `#9F4C73`–`#CF7B9F`, and timber `#6F4127`–`#A67143` separate the surfaces. The small eye is warm yellow `#F9DB4B` in the higher-resolution primary image; the compressed alternate has a purplish fringe at the eye. Purple-gray eave faces and roof shadow reds are the least reliable samples, so the palette follows neighboring lit faces rather than fitting shadow pixels. Cloth is red and shaded oatmeal. Stone and wood use directional procedural variation and independent physical wear or chipped edges to avoid a uniformly smooth finish.
- The primary and alternate images mostly establish the same front quarter. They do not establish the full rear, underside, pole and visor reverse mounts, interiors of the timber joints or target, the far gable fastening pattern, or hidden plate joints. Those are complete original 3D interpretations, not observations. The windsock is genuine hollow tube geometry with an inner wall; the entrance is recessed with a dark closed rear rather than a façade opening into an empty world.

The model was compared in **31 matched WebGL checks** across the 30-minute review, with separate phone-scale, close-up and orbit inspection. Each look used the same white presentation protocol; camera and lighting were tuned against the primary reference. No source camera parameters are available, so the match is visual rather than pixel-identical.

## Remaining differences for polish

- The reference helm’s upper brow is broader and flatter. My nearer eye is more level, the chin seam is heavier, and the horn tips turn at different angles.
- The red roof seams are cleaner and more evenly spaced. The reference’s purple-gray eave covers are chunkier, with softer wear around the black sockets and pink wraps.
- The reference timber grain is more irregular and its end faces have deeper wear. My tower stones have wider seams and more evenly spaced pale chips.
- The porch pavers sit closer together in the model, and the target and dark ground prop have cleaner edges. My windsock has a smoother fold and a more tapered open tip.
- Rear faces, underside, the interior and occluded hardware are inferred, not reference-verified. No claim of an identical side-by-side match.
