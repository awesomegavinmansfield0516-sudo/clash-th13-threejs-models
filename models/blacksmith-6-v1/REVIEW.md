# Blacksmith 6 · War Base Lab visual review

**Grade: close, not identical.** 19 distinct matched comparison passes. One building only; zero paid assets, services or extra usage. Level 6 is the verified Town Hall 13 cap, and the game footprint is **3 × 3 tiles**. [TH13 calculator](https://houseofclashers.com/your-village/buildings-calculator/town-hall-13) · [Level and footprint table](https://goblinsfarm.com/wiki/buildings/blacksmith.html).

## What the exact-level references show

| Reference observation | Procedural reconstruction |
|---|---|
| Asymmetric blue-green canopy, two raised battens, pale riveted caps and a small nailed patch on the lower left roof | Sealed bent planks, separately shaped batten caps, an irregular hammered apron repair, darker low eave |
| Pale square open chimney on a lighter mottled masonry stack | Continuous beveled chimney rings around a real recess, dark inner throat and floor, staggered scraped blocks |
| Dark near oak, warmer right oak; small pale feet; red banded form around the right post | Tapered posts, darker left color, individually grounded feet and a red collar with pale straps and folded rim |
| Yellow-orange opening under gray stone housing and a dull-black fitting beside it | Recessed hearth with volumetric static flames, charred silhouettes, warm bounce, curved stone cheek and a faceted dark tool fixture |
| Short dark anvil with a broad blue-gray top and low horn, inset in a green-gray stone apron | Separate solid striking head, blunt lower horn and waist, dark inset mount and uneven closed flagstones |

Both public illustrations show essentially the same static three-quarter view. The references were used for observation, color sampling and comparison only. [GiBiArena level-6 illustration, 115 × 134](https://gibiarena.com/clash-of-clans/entities/blacksmith/6.webp) · [Goblins Farm level-6 illustration, 111 × 129](https://goblinsfarm.com/assets/art/buildings/levels/blacksmith-6.webp). Original art appears in the review images only; none is a geometry source, a texture, or a rendering dependency for the model. Reference pixels are sRGB display colors, not ground-truth material values. Median swatches taken before lighting adjustment: upper teal about `#44B0AD`; center teal `#39A7A0`; far timber `#78330F`; anvil plane `#78848B`; muted red `#A9493A`; green-gray apron `#A3AFA6`.

## What is inferred

The rear masonry courses and braces, underside, joints concealed by the canopy, unseen segment of the banded post housing, exact geometry of the dark side fixture, and interior depth beyond the visible chimney and forge mouths. The rear render proves the model has those surfaces, not that they were verified against unseen reference views. Count and placement of very small fasteners outside the clearly legible reference area are approximations, not a game-data read.

## What still differs

- The teal eaves are straighter and the batten caps more regular; the reference has a more notched edge and softer shading on the upper roof.
- The chimney rim, gray forge cheek and oak joints have cleaner edges; the reference is more scuffed, with softer transitions around the soot and worn stone.
- The flame has sharper yellow tongues and a harder amber spill; the reference blends into the hearth sill more softly.
- The dark fixture silhouette is squarer, the anvil face is less mottled, and the stones around the anvil are more evenly spaced than in the reference.
- The rear, underside, hidden joints, and precise opening in the red post housing are inferred, not reference-verified.

## Performance and verification

| Measured, scenery excluded | Full | Reduced |
|---|---:|---:|
| Triangles per building, no shadow pass | 15,018 | 11,686 |
| Shared materials / geometry batches | 8 / 8 | 8 / 8 |
| Closed part meshes before material batching | 252 | 226 |
| Visible draw calls, one or four instanced buildings | 8 | 8 |
| Draw calls including one directional shadow pass, one or four instanced buildings | 15 | 15 |

1 unit per tile. Ground-level footprint center (0,0,0), +Y up, +Z front. Measured geometry bounds: `(-0.888, 0.001, -1.390) to (1.485, 2.399, 1.486) tiles`. The hearth glow uses vertex color and a procedural shader rather than a separate light; its batch does not cast shadows. The reduced mesh keeps the same envelope, the same structure and materials, and simplifies bevels, board divisions and small pins. Neither model or its material paths load a texture or use proprietary model data.

`node verify.js` runs directly in the extracted directory (no npm install) with vendored Three.js r180. It checks bounds, assembly contacts, required parts, finite attributes, closed and consistently wound pre-batch topology, shared resources and placement matrices. Browser proof in `RENDER-VERIFICATION.json`: 32 WebGL draw frames across detail levels, instance counts, shadow states and orbit angles; 8 extracted-file runs across desktop and mobile viewport sizes (full and reduced) with no network requests or console errors, including inspection controls. The no-WebGL fallback exposed both image links. Tests ran in Chromium 131 using WebGL2; mobile checks were viewport tests, not a physical phone.

The front comparison was matched by eye to the painted reference projection, at about −43° yaw and 42.5° elevation, with matched framing and apparent scale. The archive includes a primary matched image, an alternate source cross-check, a white Classic render, a mobile-viewport capture, two detail comparisons and a modeled rear inspection. The white trees and ground belong to the preview context, not to any model batch. The Classic render is not a green-in-game reference.

## Integration

Open `preview.html` from the extracted directory. Use **Next angle**, **Roof close-up**, **Forge close-up**, **Rear view** and **Switch to reduced detail**. WebGL 2 is required for the interactive model; the PNG links are available without WebGL. **Load the public reference** is optional and requires internet. The default preview, three.js runtime and saved pictures are usable offline. The editable entry is `preview-source.html`; serve this directory locally if editing the ES modules.

```js
import { createBlacksmith6, instanceBlacksmith6, blacksmith6Spec } from './blacksmith-6.js';

const blacksmith = createBlacksmith6(THREE, { detail: true });
scene.add(blacksmith);
const four = instanceBlacksmith6(THREE, placementMatrices, { detail: false });
```

Factory resources are shared per Three.js namespace and detail level. Use placement matrices for repeated instances and do not dispose shared materials or geometries when removing one placement. The diagnostic `batch:false` option returns the individually named parts. Do not instantiate that option for the planner. Vendored Three.js licence: `THREE-LICENSE.txt`.
