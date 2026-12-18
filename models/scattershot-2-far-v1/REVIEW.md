# Scattershot 2 FAR v1 / Review

**Build window: 07:25:20–07:55:20 CST, December 18, 2026.** Close, not identical. Keeps the two solid-ended silver caps, graphite cheeks, broad teal display housing, pale rope-bound stone, slate plinth, and four icy shoes. Suitable for attack-distance integration review only. Original Full and Reduced are not changed and remain the production defaults outside the FAR gate.

## What was matched

- [Exact Level 2 catalog still](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/scattershot/normal/level-2.png) controls the front; [Level 2 information card](https://static.wikia.nocookie.net/clashofclans/images/0/0f/Scattershot_level2_info.png/revision/latest?cb=20250316151923) supplies a distinct opposite quarter. The art appears only in diagnostic insets, never mapped to the geometry. Cameras and light directions are visual fits, not game settings.
- [Supercell’s TH13 update](https://supercell.com/en/games/clashofclans/blog/news/december-update-patch-notes/) and the [Scattershot catalog entry](https://coc.guide/defense/scattershot) support the building family and 3×3, Level 2, two-placement TH13 entry. The pinned, read-only v1 module and its Full/Reduced renders govern the swap and authored display height.
- Single static loaded-idle pose. No moving mechanics, combat or game interaction. The stills show a stone resting in a bowl and two solid-ended silver forms, not independent round open barrels. Nothing invented to imply that.

## Fit and cost

- Visible cardinal extent **2.943038×2.974950** units at 0°/180°, X/Z exchanged at 90°/270°. Height **2.315000** in both Original Full and FAR. Ground exactly Y=0, origin at tile center, maximum cardinal endpoint delta **0.000000000 units**. Original reduced has slightly different trim bounds; the FAR is fit to Full.
- **2,486 triangles, 6,876 stored vertices** per copy. Two copies submit **4,972 / 9,944 triangles** (color only / color plus one directional shadow). One material, zero textures. Solo and batched **1/2 draws**, two separate **2/4**, three separate **3/6**. Triangle savings: **72.3%** from original Full 8,978; **44.5%** from original Reduced 4,478.
- The other per-part costs below are raw submitted index ranges from the geometry, not a memory budget estimate. The model is one merged indexed geometry, not one draw per part.

| Part | Triangles |
|---|---:|
|Dark beveled base below the teal turntable|68|
|Teal circular platform inside the four stone plates|92|
|Chipped stone turntable quarter plate|240|
|Graded frost foot with ragged ice toes|224|
|Uneven gray armor belt on each ice pillar|176|
|Translucent-looking faceted ice crown|304|
|Unequal seated dark cap key on top of the crystal|80|
|Small warm metal pin on ice armor|78|
|Combined gold catch and dark deck seat|72|
|Closed slate display post|44|
|Graphite rim with a pale key-lit edge|72|
|Continuous broad graphite seating under the raised body|44|
|Carved teal fluted upper body|56|
|Teal carved relief and colored wear streak|24|
|Thick teal basket and closed recessed inner surface|116|
|Single gold boss at the basket side|52|
|Broad graphite cheek with integral brushed silver end|124|
|Gold side boss seated in graphite|104|
|Curved closed silver-gray cover below center bridge|60|
|Small raised gray center bridge and top gold head|60|
|Center bridge gold square head|28|
|Angular pale loaded stone|86|
|Continuous ochre strap over the loaded stone|222|
|Raised curled rope crossing on the inventory|60|
|**Total**|2,486|

## Matched 390 px switch

- Fixed front camera: Original Full **21.000 CSS px**, FAR **20.994 CSS px**. This is a diagnostic set to Full’s exact 21.000 CSS px, not necessarily an eligible FAR frame. Foreground alpha ≥128 XOR: **3 / 21 device pixels at 1× / 2×**. FAR-only: 0 / 4; Full-only: 3 / 17.
- Board model heights **19.691–20.825 CSS px**. XOR by placement (against Full): **5 / 6** at 1×, **19 / 12** at 2×. The reduced control is also in the threshold/comparison evidence.
- Measured 144 Full/FAR perspective pairs in 16 sequences, four azimuth bands each direction and both DPRs. When Full alone was projected at 21.000, FAR ranged **20.931 to 20.994 CSS px**. At that threshold there are FAR-only pixels in sampled perspectives; maximum outward edge displacement 1.000 CSS px. The FAR gate checks both projections to avoid using it above the allowed size. This does not change the world-space size or justify an adapter transform.

| Perspective transition direction | Routed edge XOR range at 1× | Routed edge XOR range at 2× |
|---|---:|---:|
|Zoom out / Full → FAR|3–6|12–23|
|Zoom in / FAR → Full|4–7|16–24|

No broad outline or hue jump in the sampled native views. It is not pixel-identical: base corners, highlights on the gray tips and rock wraps change locally. The 2× count uses device pixels and cannot be read as a CSS displacement. See [fixed figures](evidence/ATTACK-SWAP-VERIFICATION.json), [bidirectional figures](evidence/PERSPECTIVE-CROSSOVER-VERIFICATION.json), [palette samples](evidence/PALETTE-VERIFICATION.json), and the 21 px sheet.

## Named remaining differences

- Teal wood/bowl: broader flatter color planes, fewer fine channels and no near-model scuffs. Shade breaks between the blue collar and graphite shoulder are cleaner, and the upper lip has fewer little bevel facets.
- Two silver tips: less irregular paint and simpler edges; polished gray bridge has fewer shoulder cuts. Brass studs and catches stay at their original roles, but aren’t identical in profile or uneven value to the still.
- Loaded stone and ochre wraps: stone edges are simpler and the three main loops are less braided. Top knots and intersections are reduced; tiny visible braid ridges are not modeled. It is still one loaded bundle in one closed bowl.
- Lower plates and ice: more regular slate edges, larger and flatter frost facets, fewer narrow gold rim flecks, and stepped frost/steel bands read more uniformly than the source. More obvious above target attack distance.
- Inferred individually, following original v1: aft lower shell below the bowl, hidden graphite cradle attachment and seam, underface of the turntable, rear interior join surfaces, icy shoe sole seams/contact plating, and rope continuation under the stone. This is an exterior display model only. No production behavior or effect was added.

## Verification and limits

- Local Chromium 145.0.7632.6 WebGL2, software SwiftShader. Offline file playback at 1280×720 and 390×844, DPR 1 and 2; 32 cardinal renders across attack and inspect views. Zero outside requests and zero console errors. No visible z-fighting in the sampled views.
- 60 depth reverse-order pairs; largest contiguous changed island 1 pixels above two channel levels. This is inspection and raster evidence, not a proof over arbitrary camera positions. Instance/batch/separate matched with maximum channel delta 0 in the recorded parity frames.
- Module, all shipped scripts, and actual inline bundle syntax checked. Replayed geometry/API, cost instrumented at the asset, and ZIP extracted with byte-by-byte SHA-256 and CRC verification. Original archive, module, Classic/comparison, and all prior ZIP entries compared byte-for-byte. No working original files were modified.
- The timings and raster evidence, if present, do not certify physical-phone or Duet-scene FPS. No integration, online game, additional purchases, credits, paid tools, nor services were used. $0.

## Optional local software timing

|CSS viewport / render scale|Orig. Full med/p95 ms|Orig. Reduced med/p95 ms|FAR med/p95 ms|
|---|---:|---:|---:|
|390×844 / 100%|16.60 / 27.00|10.10 / 19.00|7.20 / 11.30|
|1280×720 / 100%|16.50 / 39.10|11.15 / 21.30|9.30 / 19.40|
|390×844 / 75%|13.95 / 31.70|7.90 / 17.10|5.50 / 9.60|
|1280×720 / 75%|13.20 / 25.90|9.20 / 17.90|7.00 / 18.90|

Two warmed runs per variant; the timer includes synchronous GPU finish, 1-pixel readback, diagnostic board, and shadow driver overhead. This is not a measurement of physical-phone fps or a guarantee on Duet’s scene.
