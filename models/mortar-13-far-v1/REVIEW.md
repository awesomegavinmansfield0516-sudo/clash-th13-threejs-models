# Mortar 13 FAR v1 | Review

**Grade: close, not identical; far-use only (at or below 21 CSS px).** This is a drop-in sibling, not a polish of Mortar 13 v1. It retains the teal lip, amber opening, icy pale lid/cheeks, gold heel pads and plum/dark base at attack distance. The amber, dark gimbal and gold remain visibly separate on green and white. Do not put FAR in hero, verdict, Why, Lab, or any other close view. No game code, exact model assets, extracted files, model textures, firing or animation.

**Assignment window:** December 18, 2026, 03:11:26 to 03:41:26 CST. Timely receipt is measured by the native delivery message, not a filesystem timestamp. $0 spent; no extra-usage credits, subscriptions, or paid tiers enabled.

## Source and pose

- Exact catalog: [standard](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/mortar/normal/level-13.png), [geared standard](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/mortar/geared-up-normal/level-13.png), and [geared burst](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/mortar/geared-up-burst/level-13.png). Still display appearances, not recovered gameplay behavior. [House of Clashers](https://houseofclashers.com/home-village/defenses/mortar) corroborates the level and alternate artwork. The front three-quarter gallery was the level-identity authority.
- The exact previously delivered `mortar-13-v1.zip` was extracted privately for read-only comparisons. **Its reduced variant** was the attack-swap authority for palette, bounds, mode names, model position and silhouette. The source ZIP, delivered copy and original model bytes all match their pre-work hashes. No repo files or other models were changed.
- The [official Supercell release notes](https://supercell.com/en/games/clashofclans/blog/news/the-spring-update-is-here-2/) identify level 13 as the TH13 Mortar upgrade. The [TH13 catalog](https://clashmasters.app/items/buildings/mortar/?th=13) and [pinned defense data](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/data/home/defenses/mortar.json) corroborate 3 × 3 tiles and up to four placements. The [official gear-up announcement](https://supercell.com/en/games/clashofclans/blog/news/march-update-home-village-balancing/) describes one eligible geared Mortar, so mixed performance below uses three standard plus one geared, not four geared in a legal layout.
- Camera is the original gallery-facing estimate (yaw 41°, elevation 53°), not a recovered game camera. For comparisons, the original and FAR have identical cameras, exposure, white background and lighting. The catalog still contains a painted ground shadow, so photographic light/size registration is approximate. No sprite or catalog pixels are used by the model or preview.

## Footprint, origin and modes

Centered ground `(0,0,0)`, +Y up, +Z front, yaw zero, one tile/unit, 3 × 3 reservation in all modes. No model-specific transform or scale compensation. Six-axis bounds match the original reduced variant to six decimals in all three appearances. Equal world AABBs do not imply an identical rotated silhouette; the 390 px masks quantify that separately.

| Appearance | Height (tile units) | Min XYZ | Max XYZ |
|---|---:|---|---|
| Standard | 2.064147 | [-1.300527,0,-1.068299] | [1.493564,2.064147,1.011199] |
| Geared standard | 2.064147 | [-1.300527,0,-1.068299] | [1.493564,2.064147,0.999672] |
| Geared burst | 1.608643 | [-1.300527,0,-1.229346] | [1.493564,1.608643,1.011199] |

Standard shows the raised blue selector; geared standard has no exposed selector; burst shows the lowered selector and all three teal mouths. The selector is sculpture only, not an interactive mechanism. `README.md` defines `createMortar13Far`, `instanceMortar13Far`, `batchMortar13Far`, `removeMortar13Far`, `mortar13FarSpec` and `MORTAR13_FAR_MODES`.

## Measured cost

One shared vertex-colored material across all modes. **Zero model textures**. Shading response and painted amber are encoded in vertex data; no repeated fragment pigment noise, geometry morphing, or runtime light. The shadows below are one directional caster pass in addition to the color pass, with no scenery in the measured draw costs. “Vertices” means stored position records (hard edges or material boundaries can duplicate positions), not unique XYZs or vertex-shader invocations.

| Mode | v1 reduced tris / vertices | FAR tris / vertices | Fewer tris | FAR solo + shadow tris | Four color tris / color + shadow | Four logical vertices |
|---|---:|---:|---:|---:|---:|---:|
| Standard | 4,682 / 8,813 | **2,488 / 4,927** | 46.9% | 4,976 | 9,952 / 19,904 | 19,708 |
| Geared standard | 4,418 / 8,327 | **2,380 / 4,727** | 46.1% | 4,760 | 9,520 / 19,040 | 18,908 |
| Geared burst | 8,358 / 12,571 | **2,490 / 4,579** | 70.2% | 4,980 | 9,960 / 19,920 | 18,316 |

Solo and four same-mode instanced: **1 color draw / 2 incl. shadow**. Four separate models: **4 / 8**. Uniform instancing stores one shared geometry (the solo vertex count), not four duplicates. The four-of-a-kind geared entries are performance stress checks, not legal layouts. The original reduced standard / geared standard / burst draw costs were 7/13, 6/11, and 7/13 solo or four uniform instanced.

| Legal mixed layout | Color / + shadow triangles | Logical vertices | Stored vertices, grouped | Grouped draws off / on | Static compact off / on |
|---|---:|---:|---:|---:|---:|
| Three standard + one geared standard | 9,844 / 19,688 | 19,508 | 9,654 | 2 / 4 | 1 / 2 |
| Three standard + one geared burst | 9,954 / 19,908 | 19,360 | 9,506 | 2 / 4 | 1 / 2 |

The optional compact mode stores the logical vertex count in one static buffer. Prefer uniform instancing or two grouped instanced batches if placements move independently. In the model cost scene `verify/WEBGL.json` separates caster and color draws with renderer callbacks. `verify/BATCH-PARITY.json` compares 48 board setups; maximum ≥8/255 pixel differences versus four loose meshes were 0 grouped / 0 compact.

## 390 px swap evidence

Native 390 × 500 renders are stacked unscaled in the attack and mixed sheets. Slot order is the same in all verification records and placements. Mask change is the count of device pixels where the alpha≥128 silhouette differs; RGB count is pixels in each slot crop where a channel changed by at least 8/255, and includes any changed shadow in that crop.

| Board | DPR | FAR heights, CSS px, slots 1–4 | Outline mask XOR, device px | Visible RGB differences ≥8, device px |
|---|---|---|---|---|
| Four standard | 1× | 20.90 / 20.08 / 19.61 / 19.27 | 6 / 0 / 3 / 1 | 108 / 101 / 94 / 80 |
| Four standard | 2× | 20.90 / 20.08 / 19.61 / 19.27 | 11 / 9 / 9 / 4 | 376 / 334 / 325 / 318 |
| Three standard + burst | 1× | 20.90 / 20.08 / 19.61 / 18.91 | 6 / 0 / 3 / 2 | 108 / 101 / 94 / 120 |
| Three standard + burst | 2× | 20.90 / 20.08 / 19.61 / 18.91 | 11 / 9 / 9 / 14 | 376 / 334 / 325 / 471 |

Largest projected-height delta in these four boards: 0.003 CSS px, without repositioning either asset. The standard board shows no broad outline or overall hue jump; changes collect near the rim, inner glow, wood and foot shadows. Burst has a larger internal color difference, but its three bright mouths remain distinct at crossover. Across 120 tiny render pairs, mean silhouette overlap (intersection/union) was 98.91%; worst outline difference was 15 pixels, not the same as the main board. The wider perspective sweep and synthetic three-quarter-resolution feed preserve placement matrices throughout. Its highest selected FAR projection was 20.851 CSS px. This is an evidence set for the proposed gate, not a feature integrated into Duet.

## What is different, and where it is inferred

- **Teal lip and amber:** the two-stage teal ridge is smoother and the edge glints are wider and softer than the catalog. The burst rims have broader polygon flats. The bottom orange mass is retained but the catalog's sharp vertical streaks and gradient breakup are reduced.
- **Dark gimbal and plum stripe:** the connected cheeks read a little more planar. Their purple seam is more regular, and the dark recess separating the support and main cup is less pronounced in some views. Thin seam scratches and scattered dings are missing.
- **Gold shoes and clasps:** key heel corners and highlight blocks remain in the right places. The far cuts are cleaner and more squared-off; top highlight bands are simpler. Small rear claw/cap breaks and uncluttered side fittings are simplified.
- **Ice and fascia:** the large pale cheeks and icy forward badge are present, but the frost is smoother and less mottled, the gem has fewer internal facet breaks, and several tiny steel divider edges are now pigment. The three-cup side band uses flatter color sections.
- **Wood and selector:** same visible silhouette and placement, but the amber-brown cover is one curved colored shell rather than fine plank relief. The blue grip and its seams are simpler. The catalog's little ground fringe is omitted, as in the original integration convention.
- **Inferred:** rear faces of both gimbal rails, rear seat and plinth continuation, cup backs and fastener ends, inner band faces under the caps, most of the underside and footing joins, selector underside, and occluded interfaces between the three cups. These follow the original v1 inference, not a verified rear catalog view. The rear and orbit renders are labeled accordingly. Physical height cannot be recovered from the catalog; parity is to v1 in fictional tile units.

## Verification and limits

- All shipped JS/MJS and inline preview JavaScript parse with `node --check`. `FILE-LIST.txt` and `SHA256SUMS` cover the shipped archive. ZIP CRC and byte-for-byte extraction/geometry replay were checked before delivery.
- Standalone from file:// in offline Chromium 145.0.7632.6, 1440 × 900, and 390 × 844 at DPR 1 and 2. All three appearances, Attack and Inspect, the shadow toggle, and four rotations: 144 verified rotation/control frames. Zero external requests, failed requests or console errors.
- 96 same-pose clip-range depth replays (four rotations, all three appearances, rear and underside angles): no visible z-fighting; maximum connected ≥8/255 difference was 1 pixel, with no coherent patches. An additional 120 order-reversal pairs also had no connected patch (peak 4 separated strong pixels, largest cluster 1 pixel). This checks the tested views, not arbitrary GPU depth settings.
- 80 checks in a private copy of the original modular preview with only its import aliased; no changes to the original or to Duet. Native preview, comparison loads, perspective checks and renderer instrumentation were offline.
- 70 authored candidate comparisons, 1530 logged grid frames; 684 final evidence harness frames. Counts distinguish comparisons, separate frames and geometry decisions. See `COMPARISON-LOG.md`.
- Chromium/SwiftShader verifies pixels, bounds, API behavior and draw/triangle submissions. It **does not certify FPS on a physical phone or in Duet’s integrated scene**, which is a separate measured gate.

Render files: `mortar-13-far-attack-390.png`, `mortar-13-far-attack-pixel-detail.png`, `mortar-13-far-classic.png`, `mortar-13-far-detail.png`, `mortar-13-far-mixed-390.png`, `mortar-13-far-orbit-inferred.png`, `mortar-13-far-v1-comparison.png`. Native raw stills and masks are under `renders/evidence/`.
