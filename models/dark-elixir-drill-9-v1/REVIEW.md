# Dark Elixir Drill 9 · TH13

Original, static Home Village geometry for War Base Lab. The model recreates the small, raised violet sampling vessel shown at this level, not an added large storage tank. The rear is fully modeled so the object can be viewed from any side, but its concealed details are not established by the two public images.

## War Base Lab integration

```js
import * as THREE from 'three';
import { createDarkElixirDrill9, darkElixirDrill9Spec } from './dark-elixir-drill-9.js';

const template = createDarkElixirDrill9(THREE, { detail: false, batch: true });
scene.add(template.clone());
```

- Placement is **3 × 3 tiles**, 1 unit per tile, Y up, front +Z, ground-center origin at `(0, 0, 0)`. The actual visible envelope is approximately **2.44 × 2.20 × 2.85 units** (width × depth × height). Leave it unscaled on the placement grid.
- `detail: true` is the default and is suitable for close inspections. `detail: false` preserves the outline with fewer triangles for repeated village placements. `batch: false` retains named solids for editing; batch mode preserves topology and bounds while combining compatible materials. Cache a single template per detail mode and clone it.
- Open **dark-elixir-drill-9-preview-standalone.html** in a WebGL browser; it does not require an install or build. For the editable version use `npm ci`, then serve the folder with `python3 -m http.server 8000` and open **dark-elixir-drill-9-preview.html**. The model has no network dependency. The live side pane loads public reference images; if both are blocked, use the included PNG.
- Batches use roughly **7.48k triangles / 38 renderable meshes** at full detail, and **5.74k triangles / 38 renderable meshes** at reduced detail, instead of about 112 separate unbatched meshes. These are per model, before additional shadow passes. No raw game sprites, meshes or game textures are included in the exported module.

## Level 9 construction review

| Reference cue | What is Three.js geometry |
|---|---|
| Tiny violet vessel above the warm casting | Clear squared vessel with independent metal corner frames, dark liquid and shallow colored meniscus. Raised and seated trim rings have true apertures. |
| Sloped orange drive bridge | Bronze casting with distinct panels, chimney support, cast fasteners, extended through-axle, and three pewter hinge segments seated on a graphite collar. |
| Two gray bearing hoops and slate supports | Octagonal bands, gold protruding lugs, pewter axle ends, attached upright and far support. The large near heel has brass armor, its dark inset, and three raised pointed lugs. |
| Brown head and gold side strip | Faceted bronze housing, separate center boss and four round-edged dark arms, tapered studded outer guard with its own mounting spindle. |
| Dark olive spiral | Tapered stepped body and one real continuous thick spiral with edge creases and closed ends, under a brass race. Static display pose. |
| Square pit below the drill | Twelve individually beveled paving stones around an open ring, sloping faceted walls, and a recessed dark floor. The idle point hangs over the opening. |

Approximate ground-relative heights in tile units: well floor ≈ **0.018**; top of the pavers ≈ **0.20**; largest near heel ≈ **0.60**; near/far bearing axes ≈ **1.70 / 1.86**; auger tip/race ≈ **0.26 / 1.64**; front head including lid ≈ **1.59–2.21**; highest rim of the clear cell ≈ **2.85**. The small vessel is about **0.43 tile wide** at its lid and the bronze drill casing about **0.85 tile wide**, in contrast to the 3-tile occupancy. Camera framing was checked separately from authored world scale. At the desktop comparison scale the opaque source silhouette measured approximately 242 × 295 px and the model 238 × 290 px, with about 88% overlap on the foreground outline audit. That measures outlines only, not color, surface detail, or the unverified side of the object.

## References and verification

- [CoC Data exact level-9 reference](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/resource-buildings/dark-elixir-drill/normal/level-9.png) (224 × 268 source), and [House of Clashers level-9 gallery art](https://img.houseofclashers.com/images/dark-elixir-drill/dark-elixir-drill-level-9@2x.01d742ba42f8.webp) (172 × 206). The images were used for visual comparison only and show essentially the same angle. [TH13 level listing](https://clashmasters.app/items/buildings/dark-elixir-drill/?th=13).
- Matched-angle WebGL comparisons informed the silhouette, individual mounts and joins, bronze and slate tones, and the close-up details. A foreground outline audit isolated width and height separately from the screenshot's shadow and color. Reflected highlights and surfaces were judged again at two smaller village-view sizes.
- `node verify.js` or `npm test` checks metadata, triangle/index integrity, upper aperture and lower well bores, axle, guard and physically seated lug contact, drill clearance, and nonintersecting adjacent footprints. The final native page and standalone were tested in Chromium with keyboard controls, mobile-sized viewport, all eight orbit positions, both close-ups, normal and fallback reference loading, and offline local PNG fallback. The rear capture is an internal construction proof, not alternate public reference art.
- The adjacent placement check included the same unscaled 3 × 3 grid beside the delivered Elixir Collector, Gold Mine, Clan Castle, Builder's Hut and Bomb.

## Remaining differences

- The reference has a softer, wider pink-gray highlight on the bearing hoops and warmer orange at the bend of the drive bridge. The modeled hinge plates stand out a bit more.
- The bronze nose is slightly more angular in the model. The reference softens the rim around its dark cross and blends the nearby gold guard more into the casting.
- The tiny glass cell has more sharply defined framing and liquid edges than the reference.
- The model has a more regular olive taper, clean spiral edges and straighter paver seams. The reference's pit looks deeper and its inner stone highlights and brass wear are less uniform.
- The near mounts and visible chamber are based on the reference. The far upright's foot, hidden joins under the drive bridge, and details behind the vessel are inferred because both source images show the same side.
