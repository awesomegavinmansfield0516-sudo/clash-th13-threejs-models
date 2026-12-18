# Elixir Collector · Level 15 · TH13

An original, static Three.js model of the **Home Village level 15** collector. The default has a filled purple receiver; the second display state reconstructs the clear-front specimen in the other exact-level reference. It does not imply a particular in-game fill percentage or pump animation.

## Integration

```js
import * as THREE from 'three';
import { createElixirCollector15 } from './elixir-collector-15.js';

const collector = createElixirCollector15(THREE, {
  state: 'full',       // or 'inspection'
  detail: true,       // false for a smaller geometry budget
  batch: true,        // false to edit individually named parts
});
scene.add(collector);
```

- One unit = one tile. Placement is **3 × 3**, Y up, +Z front, ground-center origin `(0, 0, 0)`. Actual render bounds are about **2.56 wide × 2.53 deep × 2.68 high**; the authored resting surfaces are at Y ≈ 0.005.
- No textures, downloads, browser globals, animation clock, scene, or preview dependencies in the exported factory. It accepts the application's existing Three.js instance. The bundled preview uses Three.js r180.
- Full receiver is ~32.7k triangles at close detail, ~15.5k in reduced detail. The alternate receiver is ~31.5k / ~14.9k. Static batching reduces geometry to 40 renderable meshes per collector while retaining topology and the same footprint. Build one template per state/detail and clone it for repeated placements so geometry and materials can be shared.
- Open **elixir-collector-15-preview-standalone.html** directly in a WebGL browser. To use editable modules, run `npm ci`, then `python3 -m http.server 8000` and open **http://localhost:8000/elixir-collector-15-preview.html**. The live reference panes fetch public images; if a source is blocked or you're offline, open the included comparisons. The model still works offline.

## Construction and review

| Part | Construction and level-15 checks |
|---|---|
| Dark slate base | Irregular lofted slate hem, lower shoulder and a lighter beveled rim. Eight brass supports and six separate crown stones are modeled; the references do not show all rear supports. The thin oxblood liner appears only in the left-side slit. |
| Central tank | A rounded optical shell around a separate three-dimensional plum fill and modeled meniscus. The house-style alternate reveals a bronze tray, a lavender ring and a bronze center behind clear front glass. Physical gray mullions join the upper and lower rings. |
| Tank shoulder and lid | Thick gold shoulders, distinct dark iron gasket, secondary gold trim, and separate annular components with through-bores. Eight structural bolt positions are modeled around the throat; the rear fasteners are inferred. |
| Pipework | Three large sweeps form the silver upper return, tee and front bend, plus two smaller side returns. The five pipe meshes have an inside wall, end lips and separate joint bands. No flat silhouette, cylindrical decal or image map is used. The top cap is seated into the bend; the bronze standpipe on the right has a genuinely open lip and recessed bore. |
| Lower hardware | Two dark forged wheels with spokes and bronze hubs, one high on the left and one lower and farther forward on the right. Both have modeled axles and bearings. Eleven teeth per wheel are a reconstruction; the exact tooth count isn't clear from the references. |
| Materials | Cool silver-gray on the pipes, more matte gray-blue on the rim, satin bronze/gold on the fenders, rough charcoal valves, and a glossy purple liquid behind its own clear wall. Subtle variation comes from procedural color and material shading, never a source image. |

### Proportion check

At the desktop comparison scale, the exact source measures roughly **226 × 285 px** (width × height), excluding the translucent sprite fringe. The tuned geometry measures about **223 × 287 px** at that same scale. The width is the visible profile, not the 3-tile placement width. A diagnostic alpha-mask overlay gave about **94% overlap** at the selected angle; that measures only outlines, not color, material, interior details, or the unseen rear.

Approximate height bands in tile units, checked on the unbatched sculpture:

| Feature | Ground-relative Y band |
|---|---:|
| Slate sides and raised rim | 0.01–0.38 |
| Brass supports | 0.01–0.46, depending on the toe |
| Lower bronze frame / thin tank ledge | 0.31–0.48 / 0.44–0.48 |
| Optical tank wall / full fluid surface | 0.46–1.22 / about 1.17 |
| Dark upper gasket / main gold shoulder | 1.13–1.38 / 1.32–1.72 |
| Recessed graphite ring / narrow inner gold ring | 1.70–1.73 / 1.72–1.77 |
| Raised bolted flange / separate bolt heads | 1.74–1.87 / 1.89–1.91 |
| Main rounded pipe branch / rear crest | 1.89–2.57 / up to 2.68 |
| Recessed top service cap / small open standpipe | 2.45–2.63 / 1.11–1.64 |

The front pipe's base diameter is about **0.43 tile** relative to the receiver's **0.83-tile** outside width near mid-height. Mounted highlights, pipe seams and bolts were checked separately in the enlarged comparison rather than measured from the 3 × 3 tile footprint.

## References and checks

- [CoC Data level 15](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/resource-buildings/elixir-collector/normal/level-15.png), exact 167 × 219 public image of the filled form. [House of Clashers level 15](https://img.houseofclashers.com/images/elixir-collector/elixir-collector-level-15@2x.089745ed247e.webp), 202 × 228, shows the clear-front variant. Both show essentially the same quarter-angle. [Supercell's release notes](https://supercell.com/en/games/clashofclans/blog/release-notes/clashofclans-december-2021/) confirm the level was added. The original art appears only as separately labeled comparison material.
- The comparison loop checked the projected outline first, then the lid/tank/pipe dimensions and joins, then palette and finish, then the cap, seams, fasteners, graded valves and feet. Front, side, rear and intermediate 45° views were inspected separately from the reference match, with another five low-angle volume checks. The ZIP also includes a matched reference/model comparison at two village-view sizes. Classic context uses the shared procedural grassy terrain and white background.
- `node verify.js` checks both states and both mesh budgets, bore depth, pipe wall thickness, axle mounts, support contacts, topology parity with batching, placement bounds, and adjacent 3 × 3 placement. The native preview and standalone were checked in Chromium with actual WebGL, including keyboard controls, phone-width layout, both exact-level reference panes and the offline fallback. Mixed placement was checked beside the existing Clan Castle, Builder's Hut, Gold Mine and Bomb assets without rescaling.

## Remaining differences

- The reference’s front bend is a little rounder and less elongated, and its right return has a broader silver highlight.
- The purple chamber is more evenly lit in the model. The reference has a stronger light streak and darker edges.
- The model has cleaner slate edges and more regular valve teeth and fasteners; the exact tooth count and small scuffs aren’t legible in the public images.
- Both references show essentially the same angle. The rear pipe mounts and concealed details are inferred, not verified.
