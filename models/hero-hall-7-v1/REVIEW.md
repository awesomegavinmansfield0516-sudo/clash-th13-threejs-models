# Hero Hall 7 · War Base Lab visual review

**Grade: close, not identical.** 19 distinct matched comparison passes. One building only, no spend. The [Hero Hall upgrade table](https://coc.guide/army/hero-hall) places level 7 at Town Hall 13 and level 8 at TH14, and lists a **4 × 4 tile** footprint. The [TH13 cap listing](https://coc.tools/th13) independently gives Hero Hall 7 as the maximum.

## Observed in the exact level-7 references

| Reference observation | Original procedural reconstruction |
|---|---|
| Burgundy roof so steep that it dominates the near side; long plank grain, dark divided ridge, and an off-axis lighter repair board | Closed asymmetrical gable slopes, staggered beveled plank sections, independently cut ridge caps and a raised worn patch |
| Three-tooth raised gold crown and broken gold underline, pale square open chimney at the high rear corner | Thick beveled crown, separately cast underline strokes, genuinely open square shaft with a recessed floor and asymmetrical stone courses |
| Crimson target with ivory ring at the front roof, dark double door, gold outlines and two ornate pulls | Layered disk, decorative finned shaft, separately modeled pointed door leaves and brass fittings, warm stone cheeks and a three-tread folded rose runner |
| Dark blue angular ore, recessed banded barrel, blue display props and yellow-bound purple-medallion book | Independently closed ore bodies, timbers and blue iron on the barrel, stationary fantasy display ornaments and a raised book medallion |
| Freestanding warm wooden post; blue-gray joinery and chain links hold a wood sign with a purple droplet | Sealed wood pieces, two modeled chains with interleaved links, inset blue cap, and a dimensional violet badge |

References: [CoC Data level-7 illustration, 360 × 371](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/army-buildings/hero-hall/normal/level-7.png) and [GiBiArena level-7 illustration, 201 × 177](https://gibiarena.com/clash-of-clans/entities/hero-hall/7.webp). Both show essentially one three-quarter pose. The original reference illustration appears only in the review comparison images. No game image, model, texture, or extracted asset is a dependency of the module. Sampled display colors informed the palette, not the geometry or textures. Selected observed sRGB swatches (not raw material albedos): roof roughly `#743C43`, dark ridge `#5B3E49`, gold face `#E1B659`, rose tread `#A15063`, burgundy riser `#4F1620`, blue band `#5B6A94`, pale warm cheek `#C5A08D`, violet badge `#3E1D91`. Highlights and shadows are not uniform in the image.

## Inferred, not reference-verified

The reverse gable boards and masonry, unseen roof face and ridge joints, underside of the base, interior depth beyond the chimney aperture, hidden door and stair connections, back of the sign/ornamental props, and exact barrel content below its visible recessed end. The rear inspection shows these modeled surfaces, not a match to an unavailable rear image. The display props and target are static visual details with no mechanics.

## Remaining differences

- The roof seams and ridge joints are more even. The reference has deeper notches, finer longitudinal grain, and a more tapered repair board.
- The crown’s bevels are rounder and its gold face is more evenly lit; the reference has sharper edge chips and brighter highlights along the individual teeth.
- The chimney courses and stair cheeks have cleaner edges. The door pulls, runner folds, and tread wear are more regular than in the reference.
- The barrel rim and blue band are less mottled; the blue display props and the purple book and sign badges have broader, cleaner facets.
- The reverse gable, underside, concealed fittings, and chimney depth beyond the visible throat are inferred, not reference-verified.

## Comparison, performance, and verification

The main comparison uses an orthographic three-quarter view tuned to the apparent source angle (about **−46.3° yaw / 43° elevation**), with matched apparent scale and separate lighting for comparison and scene context. The close-up images are crops from the same observed side, not a claim of additional reference angles. The rear and the green/white Classic captures are inspection/context views. See `COMPARISON-LOG.md` for the changes by pass, including silhouette, color, roof, entrance, props, and rear work.

| Measured, excluding scenery | Full | Reduced |
|---|---:|---:|
| Triangles per building | 22,432 | 15,334 |
| Indexed vertices | 53,322 | 35,770 |
| Shared materials / geometry batches | 8 / 8 | 8 / 8 |
| Closed part meshes before material batching | 372 | 282 |
| Draw calls, one model or four instanced copies, no shadow pass | 8 | 8 |
| Draw calls, one model or four instanced copies, one directional shadow pass included | 16 | 16 |

Nominal occupancy **4 × 4**, one unit per tile; origin at the ground-level footprint center, +Y up, +Z forward. Measured bounds: `(-1.882, 0.004, -1.759) to (1.728, 3.660, 1.549) tiles`. The reduced mesh simplifies joins, bevels, fasteners and round ornaments; it keeps the identity silhouette, placement axes and same shared materials. Batches are indexed without welding different shading attributes. No normal/color seam is deliberately averaged away.

`node verify.js` runs locally in the extracted ZIP without npm install (Three.js r180 with MIT notice included). It checks geometry bounds, closed and consistently wound unbatched parts, the recessed open chimney with a real raycast, assembly contacts, shared geometry/material resources and instance transforms. Browser proof in `RENDER-VERIFICATION.json`: 32 WebGL draw frames across detail levels, instance counts, shadow states and orbit angles; 8 extracted-file runs across desktop and mobile viewport sizes (full and reduced) with no network requests or console errors, including inspection controls. The no-WebGL fallback exposed both image links. Tests ran in Chromium 131 using WebGL2; mobile checks were viewport tests, not a physical phone.

The green Classic render is identified separately in the ZIP; the white Classic delivery uses white terrain, white trees and a white backdrop. Roof and trim stay legible in both contexts. Green terrain changes perceived contrast around the blue ore and slate apron; it does not switch materials or recolor the hall.

## Offline use and integration

Extract first, then open `preview.html` directly. WebGL 2 enables the live inspector; comparison PNG and white Classic PNG links work even without WebGL. Open the matched comparison or use **Next angle**, **Roof close-up**, **Entrance close-up**, **Rear view**, and the reduced-detail link. The public reference toggle is optional and needs internet; the model and packaged review are offline. To edit the sources, use `preview-source.html` and serve the directory locally.

```js
import { createHeroHall7, instanceHeroHall7, heroHall7Spec } from './hero-hall-7.js';
const hall = createHeroHall7(THREE, { detail: true });
scene.add(hall);
const four = instanceHeroHall7(THREE, placementMatrices, { detail: false });
```

Materials are cached per Three.js namespace, and geometries are shared per detail level. Do not dispose shared resources when removing one placement. `batch:false` is only for inspecting named construction parts. For planner instances use the default material batches or the explicit matrix factory.
