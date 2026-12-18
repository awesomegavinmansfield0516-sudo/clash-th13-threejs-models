# X-Bow 8 FAR v1 · Review

**Close, not identical. Attack use only, explicitly enabled at or below 21 CSS px.** Window: **05:40:22–06:10:22 CST**, Dec 18, 2026. See the in-thread delivery for the exact visible receipt. No extra-usage credits and $0 spent.

## Reference, pose and exact placement

- The [exact Level 8 Ground catalog still](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/x-bow/normal/level-8.png) governs appearance, same as v1. The [Wiki Ground still](https://static.wikia.nocookie.net/clashofclans/images/e/e9/X-Bow8_Ground.png/revision/latest) and [Clash of Clans Guide page](https://coc.guide/defense/bow) corroborate the geometry/palette and 3 × 3 planner footprint with four TH13 placements. [Supercell's Level 8 introduction](https://supercell.com/en/games/clashofclans/blog/game-updates/coming-soon/) verifies the TH13 tier. As in v1, the Clash Masters listing's 4 × 4 display is not used in this planner contract.
- **Loaded Ground only**: gold raised magazine with an exposed violet insert. The separate bolt is not discernible in the reference and is not modeled; the dark central channel is empty of a separate bolt. No other pose, mechanics or effects. Palette colors are my original estimates, **close but not identical** under the matched studio lighting. No game file, extracted geometry or texture. Catalog art is a visual target in a review inset only.
- Centered (0,0,0), Y up, +Z forward, one unit per tile. Four copies use the original placement matrices, with no translation, rescale or yaw compensation. Original's exact displayed height **2.240679979**, FAR same. Cardinal tests reported **0** world-unit error compared to both original meshes. X × Z visible extents **2.690992475 × 2.690510035** at 0°/180°, reversed at 90°/270°; 3 × 3 occupancy. As with the original, the planner uses cardinal orientations for that footprint.
- All ground planes meet at Y=0. The FAR sole matches the **full** v1 contact polygon vertices and triangle splits exactly, including edge chips. The previous reduced sole occupied 0.007402 square world units less; FAR retains the full sole. Production Hero, Verdict, Why, Lab, Classic and other near views retain original. This package does not modify the loader or any earlier building.

## Geometry, rendering and crossover

README lists the loader entry points and the old LODs. FAR measures **2,372 triangles / 5,222 shared stored vertices** per placement, **9,488** submitted triangles for four, **18,976** including exactly one directional shadow pass, and **20,888** logical vertices across four, not four physical buffers or exact hardware shader invocations. **39.1%** fewer triangles than original reduced, **76.9%** fewer than full. Model-only draws: 1 without shadows, 2 including that pass, solo or four instanced. Four separate copies: 4 / 8. One vertex-color material, zero model textures. Data in `DRAW-VERIFICATION.json`.

Native 390 × 844 test, matched model frames and lighting using original transforms: **19.00–20.71 CSS px** tall.

| Reference vs FAR | 1× outline XOR per copy | 2× outline XOR per copy, device pixels |
|---|---|---|
| v1 full | 2, 6, 2, 4 | 13, 15, 16, 16 |
| v1 reduced | 3, 3, 1, 2 | 8, 6, 10, 11 |

XOR uses an alpha cutoff of 128, excluding board/shadow pixels. This is not a subjective score. No broad silhouette jump at 1×. At 2× the near cord tips, magazine rim and fine arm edges have small changes visible in an enlarged crop, not a scale or position jump. Shape details and hue are not pixel-identical. Reduced-to-FAR is closer than full-to-FAR. Angle and height perspective sweep: mean outline IoU **98.30%** vs full and **99.01%** vs reduced. Largest displacement of a changed outline sample from the opposing mask: **2.00 CSS px** across the small test series, including subraster sampling. Exact original PNG restored in all 32 standalone swaps; orthographic projection heights drifted at most **0.131 CSS px**. The 76-route threshold harness selected FAR in 12 attack-only cases and restored exact original pixels. This does not wire Duet’s loader.

The raised accent stays violet, not blue/gray. At 390 / 2×, the purple-threshold sample counts inside the projected magazine region were **5, 4, 3, 2** in placement order vs **4, 4, 2, 1** full and **3, 4, 3, 1** reduced. At native 1× the four-up views produced zero samples above the strict purple threshold in all three meshes. The separate exact-21 CSS px view still caught violet from the forward angles; at this scale it is a blended fleck rather than a clean stripe. More rearward poses can occlude it on the original and FAR. Region limits and median sRGB values are in `VIOLET-MAGAZINE-VERIFICATION.json`, and the native close crops include both 1× and 2×.

## Verification and limits

- All JS and the inline standalone bundle passed `node --check`. Replay measured indexed nondegenerate faces, finite normals, ground contact, cardinal bounds, instance parity, material/geometry sharing, and clean disposal.
- Actual `file://` playback in Chromium SwiftShader at 390 × 844 and 1280 × 720, 1×/2×, four cardinal rotations, shadow toggle: zero outside requests, zero console/page or WebGL errors. 60 reversed-order depth checks, maximum 16 pixels over 2 levels, largest connected change 2 px. No visible gaps/floating parts or z-fighting in the inspected views. Not a watertight or functional model.
- Original release ZIP, original JS and original Classic PNG unchanged by independent before/after SHA-256 checks. Exact original Classic PNG is also supplied as an unchanged review control. Final release entry manifests and archive verifier independently support byte-for-byte extraction. 
- Warm local four-instance software timings at native widths (median/p95): 390 **9.95 / 16.10 ms**, 1280 **10.25 / 12.80 ms**; at 75% **7.50 / 11.80 ms** and **8.70 / 13.60 ms**. Includes a diagnostic board, a directional shadow and synchronous readback. This does **not** certify physical-phone fps, Safari, Duet's integrated frame cost or a 30 fps gate.

## Remaining differences

- **Arms and cord:** fewer facets on the broad taupe arms, slightly tidier reverse curvature and thinner-looking highlight on the far wrap, simpler short gold bands. The braiding, knots, gold grooves and small gouges are omitted. The dark channel is a clean recessed contrast strip with simpler corner bevels. The model is static throughout.
- **Magazine and fittings:** squarer shared upper shoulders, cleaner gold rim and shallower recessed walls; violet band is a simpler pigment mass and samples a little differently under shadow. The two visible badge edges are plainer than the catalog, and the tiny corner fasteners are simplified or omitted.
- **Ring, plinth and ice:** broad gold ring shadows are more even; fewer radial brass steps and flatter edge color on the mint inserts. Broader pale frost faces, straighter teal planks, lower plum cuff simpler and no catalog grass fringe. The actual sole contact remains matched as stated above.
- **Inferred:** away-facing magazine and housing walls, outer arm backs, corner-fastener backs, hidden support seams, heel/sole joinery and rear-facing finish follow v1 inference. Both available public views are front/side in presentation, not a full rear validation.

The 2,278-triangle alternatives stayed within bounds but gave a clearly less faithful gold transition in the enlarged 2× comparison. Selected **C195** retained the best measured compromise among footprint, loaded-magazine contrast, bow-arm split and cost. The log separates 201 configured candidates from 192 distinct ordered triangle-position streams and 8 additional finish variants. 4,020 candidate WebGL captures are not a count of edits.
