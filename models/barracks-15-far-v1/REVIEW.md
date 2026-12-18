# Barracks 15 · Far view v1

**Self-grade: close, not identical to the shipped v1 reduced model.** At 21 and 29 px the red roof pitch, horned steel crest, striped windsock, dark recessed door and ladder-side offset are still readable. The matched 390 px four-up views show no obvious whole-building palette jump. Not pixel-identical: the expanded pairs show the cleaner roof, more regular stone and different training detail. This is the distant LOD, not a new close-detail model.

- Start: **2026-12-17 23:21:08 CST**. Hard cap: **2026-12-17 23:51:08 CST** (30 minutes after acknowledgment).
- Spend: **$0**, no extra-usage credits, no runtime subscriptions or accounts.
- Scale: 1 unit per tile, 3 × 3 footprint, origin (0, 0, 0) at ground center, Y up and +Z facing, idle. Nominal display height **3.13 units**, mesh maximum Y **3.13186** (original reduced: **3.13328**). Validated at all four cardinal rotations. Nothing baked into the ground plane; footprint occupancy remains with the planner.

## References and precedence

1. [Exact Level 15 catalog still (CoC Data)](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/army-buildings/barracks/normal/level-15.png). Used for building identity, face direction and which shapes need to read. The still is an inset only, not a model input, projection, map or texture. Its viewing angle is approximated for the top row.
2. **Immutable original `barracks-15-v1.zip`**, `barracks-15.js`, `createBarracks15(T,{detail:false})`, plus the original v1 comparison and Classic reference renders. Rendered the exact archived JS anew for matching A/B frames. The v1 model takes precedence for palette, profile, footprint and loader behavior so the replacement does not inherit a different catalog-to-3D interpretation. The v1 rear was already inferred.
3. [CoC Data Barracks entry](https://github.com/chiefpansancolt/clash-of-clans-data/blob/main/data/home/army-buildings/barracks.json) and [Supercell release notes](https://supercell.com/en/games/clashofclans/blog/release-notes/summer-update-21-full-notes/) for level identification. Four copies here are Duet’s stress fixture, not a claim about game placement limits.

Original ZIP SHA-256: `773c0ba71570e48a07164507acbfed836f6f6c6e13a7800b0c61a5d873957fbc`. Original JS SHA-256: `72ddd13f4c5e3913fae9eb7f1f4a242fb58e6d1f3e8587addbb3eac63f1621aa`. Original ZIP and loose module still match those values; the loose module also matches the extracted archived copy. Neither file is included or changed here.

## Loader handoff

Copy **only** `barracks-15-far.js` beside the existing Barracks module. Reuse the Three.js namespace and existing tile placement matrices.

```js
import {
  createBarracks15Far,
  instanceBarracks15Far,
  barracks15FarSpec,
} from "./barracks-15-far.js";

const one = createBarracks15Far(T, { detail: false });
const four = instanceBarracks15Far(T, placementMatrices, { detail: false });
```

`placementMatrices` is the same array of Three.js `Matrix4` values as v1. Prefer one batch for the four copies, not four single calls. Both functions return a Group. No adapter, rescale, remapping or offsets, no separate material library, and no game files. The module always returns the far LOD; existing `detail` and `batch` options can be passed unchanged and do not switch it back to the larger mesh. Optional `castShadow` and `receiveShadow` default to true. `barracks15FarSpec.id` stays `barracks-15` so the planner’s building ID need not change. The geometry and material are cached per Three.js namespace; remove the returned Group, rather than disposing shared geometry/material per placement. Keep original v1 for close zoom. Tested with v1's Three.js r180 WebGL setup.

## Measured model cost

Counts exclude the mock scenery. Draw calls use WebGLRenderer counters with resets disabled until **after** the shadow and color passes; enabling a single directional shadow pass adds the second model draw. Counts are submissions, not elapsed GPU time.

| Measure | Original reduced, 1 | Original reduced, 4 | Far, 1 | Far, 4 |
|---|---:|---:|---:|---:|
| Color-pass triangles | 9,480 | 37,920 | **2,402** | **9,608** |
| Total with one shadow pass | 18,950 | 75,800 | **4,804** | **19,216** |
| Stored vertices per shared geometry set | 28,440 | 28,440 | **5,465** | **5,465** |
| Vertex positions across logical copies | 28,440 | 113,760 | **5,465** | **21,860** |
| Color-pass submitted indices (far, indexed) | n/a | n/a | 7,206 | 28,824 |
| Draws, instanced, no shadow / one shadow | 8 / 15 | 8 / 15 | **1 / 2** | **1 / 2** |
| Draws, separate objects, no shadow / one shadow | 8 / 15 | 32 / 60 | **1 / 2** | **4 / 8** |
| Shared material objects | 8 | 8 | **1** | **1** |
| Model textures | 0 | 0 | **0** | **0** |

**74.7% fewer triangles** per model. The four-copy batch stores the same one set of 5,465 vertices; 21,860 is the logical per-copy total, not measured vertex shader invocations. The packed geometry attributes and 16-bit indices total **161,967 B** versus **1,365,120 B** for original reduced (before instance transforms, driver buffers and scene data). Authored flat face normals, few broad bevels, vertex-color bands and per-zone roughness/metalness in a single lit material retain the v1 material roles. Its small unlit eye accents are packed into that same draw. No procedural grain noise or baked image maps. 190 faces strictly enclosed by a cast volume or a valid closed-loft interior were dropped instead of simplifying any exposed silhouette to achieve those savings.

## Differences and inferences

| Part | Remaining difference |
|---|---|
| Red roof and eave | Same pitched plates and outline. The roof has painted value bands where v1 had serrated separate board edges. Fewer shadow seams, less broken grain. Lavender shingles are more even; square socket lip depth is simpler, and the pink wraps are less irregular. |
| Crest and windsock | Both horn outlines, bright eyes and jaw mass remain. Cheek bevel, brow highlights, crest seat and cream fabric fold read more uniformly. The wind sleeve is lower-sided and its silver finial is simpler. |
| Timber deck, ladder and threshold | Same side and spacing, with four broad treads. Deck board lines are color, not separate planks. Rails and treads have less rough grain and fewer faceted corners. The dark doorway stays recessed, but the jamb and threshold are merged and noticeably simpler up close. |
| Plinth and training props | Broad stone run, porch and pink feet stay. Fewer chipped pavers; the aiming circle is baked into the disc’s colors, pegs omitted, and the dark weight has smoother end bands. Expect a small value difference at the door/ground edge and in the practice target at 29 px enlarged. |
| Rear and underside | Closed and orbitable; simplified more than the front. The back casing, brace terminations, roof underside, interior supports and hidden joins continue the v1 inference, not catalog observations. Rear casing has fewer grooves, slate has broader facets, and the underside carries no decorative detail. |

## Verification and files

- `preview.html` opens directly from disk, even moved on its own. No local server, no external requests. Desktop **1440 px**; **390 px** at 1× and 2× DPR: five views each, rotation, keyboard and shadow toggles. All passed with **zero failed requests and zero console errors**.
- `node --check` on the far module, preview source, scene source, test program and bundled JS. `node verify.js` checks scale, bounds, positions, normalized normals, exact duplicate/degenerate triangles, material count, shared buffers, valid placements, cardinal transforms and instance spacing.
- The final rendered suite has **113 matched pairs**, including **72** small-size orbit pairs across 12 azimuths and three pitches. Front, three-quarter, both sides and rear inspected at **21 and 29 measured raster pixels** using the same camera for both. Far versus v1 silhouette intersection-over-union is about **98%** at the catalog-facing pose. The metric measures binary mask overlap, not perceptual equivalence.
- Four-up renders are native **390 px** in both a resting and follow camera. The follow proof places the models about **21–29 px** high. Instanced and separate draws produced pixel-identical plots with and without a directional shadow in the measured cases. Depth replays at multiple near/far planes did not reveal visible z-fighting; closed surfaces checked from six main azimuths.
- `MOTION-VERIFICATION.json` and `renders/follow-motion.png` supplement this with **36** matched follow positions. Their frame count is evidence of camera coverage, not fps.
- `barracks-15-far-v1-comparison.png`: catalog/v1/far, matched large and exactly measured 21/29 px at 1× plus a 4× nearest enlargement. `barracks-15-far-classic.png`: matched v1/far four-up phone views. `renders/` contains both raw 390 px views for both models, small-size samples, an orbit contact sheet and follow positions.
- Direct loader test from the extracted package: the v1 matrix array did not change. In 24 angle, lighting-output and shadow combinations, `v1 → far → v1 → far` reproduced both endpoints byte-for-byte, with the measured per-model draw counts and no residual draw from the other variant. See `SWAP-VERIFICATION.json`.
- `COMPARISON-LOG.md` separates model changes from lighting, camera and verification passes. Raw measurement JSONs, hashes and the ZIP round trip back this report.

**Limit:** These are Chromium SwiftShader WebGL render and submission measurements, not a physical-phone or Duet-scene fps certification. No change to scene resolution or the production front end was made.
