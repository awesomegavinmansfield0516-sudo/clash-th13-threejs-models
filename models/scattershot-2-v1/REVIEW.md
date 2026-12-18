# Scattershot · Level 2 · v1

**Self-grade: close, not identical.** An original, fixed-pose procedural sculpture for the War Base Lab planner. Both LODs keep the two silver-ended graphite cheeks, raised seat/outer collar, carved teal upper body, single rope-bound stone in its recessed bowl, dark plinth plates and four icy feet. This is the loaded idle display; no physical mechanism, action state, firing or behavior is implemented.

**Work window:** Friday, Dec 18, 2026, **00:38:23–01:08:23 CST**. **$0 spent; no extra-usage credits.**

## Reference and inferences

- [Exact Level 2 CoC Data catalog still](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/scattershot/normal/level-2.png), 200 × 200. [ClashMasters' Level 2 image](https://clashmasters.app/game-icons/scattershot/level-2.png) is byte-identical to that still. [ClashMasters Level 2 / TH13 entry](https://clashmasters.app/items/buildings/scattershot/?level=2&th=13) and the [CoC Data placement record](https://github.com/chiefpansancolt/clash-of-clans-data/blob/main/data/home/defenses/scattershot.json) support level and footprint: 3 × 3, two placements at TH13.
- [Level 2 information-card art](https://static.wikia.nocookie.net/clashofclans/images/0/0f/Scattershot_level2_info.png/revision/latest?cb=20250316151923), 1124 × 1056, gives a distinct opposite quarter. This helped read the dark mounting cheek, the seat under the raised housing, the bowl recess and the horizontal gold breaks in the base. The mug shots are only comparison insets, not model textures or traced geometry.
- Observed: the two solid-ended silver caps, the gray bridge/front cover, two brass bosses on each exposed cheek, single bowl with one loaded stone, outer collar, upper gold seats and ice/armor courses. The stills do not show an independent open round barrel, so none was invented.
- Inferred, individually: the aft skin below the bowl, the concealed lower cradle and join line, the underface of the turntable and ground contacts, the far-side underside seams of the feet, and the continuation of the rope where it disappears under the stone. Rear is closed and orbitable; hidden geometry is decorative only.
- The catalog and information-card poses were matched by estimated azimuth, elevation, apparent size and key-light direction, not known game camera/light values.

## Loader

```js
import {
 createScattershot2, instanceScattershot2, batchScattershot2,
 removeScattershot2, scattershot2Spec
} from "./scattershot-2.js";

const one = createScattershot2(THREE, { detail: true });
const far = batchScattershot2(THREE, matrix4Placements, { detail: false });
```

Footprint **3 × 3**, center the returned Group on the tile at ground **(0, 0, 0)**, Y up and **+Z front** (silver-ended side). One world unit equals one tile. Measured authored height: **2.31500 units full and 2.31500 units reduced**; display scale is estimated from the art. Same footprint and height in both LODs. The existing THREE namespace and `Matrix4` transforms work unchanged. `detail:false` removes surface subdivisions, small chips and some individual rope and relief segments. Optional `castShadow` and `receiveShadow` default to true. `removeScattershot2(group)` detaches the group; shared resources remain cached. Preview uses Three.js r180.

## Measured rendering budget

| Model-only count | Full | Reduced |
|---|---:|---:|
| Triangles, one model color pass | 8,978 | 4,478 |
| Stored vertices in one shared mesh | 24,671 | 12,464 |
| Triangles, one model plus one directional shadow pass | 17,956 | 8,956 |
| Triangles, two placed, color pass | 17,956 | 8,956 |
| Triangles, two placed, including one shadow pass | 35,912 | 17,912 |
| Triangles, four placed stress fixture, color pass | 35,912 | 17,912 |
| Triangles, four placed stress fixture, including one shadow pass | 71,824 | 35,824 |
| Draws, solo or one batch of two/four, no shadow / one shadow | 1 / 2 | 1 / 2 |
| Draws, two unbatched, no shadow / one shadow | 2 / 4 | 2 / 4 |
| Draws, four unbatched, no shadow / one shadow | 4 / 8 | 4 / 8 |
| Shared material objects / model textures | 1 / 0 | 1 / 0 |

**50.1% fewer triangles** with `detail:false`. Position, face normal, vertex pigments, surface roughness and metallic values are authored and packed into one shared buffer per LOD. An inexpensive distance-faded procedural finish augments the vertex colors on the close mesh; no image textures, image tracing or texture projections. Renderer counters include the enabled shadow submission; scenery is excluded.

## Named remaining differences

- The silver ends are a little broader and the side planes more angular. The central silver cover is simpler than the reference and the graphite collar's highlight is more even.
- The teal bowl and spine are smoother and somewhat more rounded at the rear. Their broad carved ridges track the catalog colors, but the high-resolution streaks and wear on the art are more irregular and layered.
- The rope crossings and knots are thicker and more regular. The rock has fewer intersecting stone faces and less warm/cool patina than the information-card boulder.
- The cool ice feet read correctly but their blue streaks and torn-looking toes are simplified. The smaller side cap clips, gray plinth breaks, and gold edge straps are cleaner than the reference. The large gray slabs have fewer small embedded chips; the reduced mesh also omits their smallest cuts.
- The hidden pieces listed under inferences are not verified from a rear raster.

## Verification and files

- **118** final WebGL captures, including both LODs at 12 azimuths and three pitches. The two model LODs have at least **97.7%** binary silhouette overlap in those paired orbit checks; this is not a catalog similarity score. Four cardinal orientations checked. No visible z-fighting in the depth checks (largest near/far replay difference: 3 individual pixels).
- Module, scene, preview source, test logic and embedded bundle pass `node --check`. ZIP extracted byte-for-byte. The geometry verifier checks both heights, tile extents, vertex/triangle buffers, no exact duplicate or degenerate faces, and matrix instancing.
- Standalone `preview.html` opened from disk without vendor files alongside it; desktop and **390 px at 1× and 2×**, both LODs, orbit, shader/LOD switches, and one directional shadow pass. Zero external requests and zero console errors. No external fonts, maps or runtime dependencies.
- `scattershot-2-v1-comparison.png`: enlarged catalog/mesh pair plus full/reduced 390 px phone evidence. `scattershot-2-classic.png`: clearly framed White Classic crop. `renders/` also has the high-resolution second-reference panel, rear/orbit, detail and raw phone pictures.

**Limit:** Chromium SwiftShader verifies offline rendering and draw submission counts at these settings. It is not a measurement of physical-phone FPS or Duet's integrated scene performance.
