# Eagle Artillery 4 FAR v1 / Review

**Work window: Dec 18, 2026, 08:03:10–08:33:10 CST. Close, not identical.** Attack distance only. The hooked gold beak, pale crest, swept silver-and-gold wings, slate plinth, icy hubs and elbows, and lavender/gold shoulder contrast still identify Level 4. Original Full and Reduced stay untouched.

## References and inference

- [Exact Level 4 catalog still](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/eagle-artillery/normal/level-4.png) governs front color and form; art is inset for review only. [Supercell’s Town Hall 13 update](https://supercell.com/en/games/clashofclans/blog/news/december-update-patch-notes/) confirms Level 4, and the [TH13 catalog](https://clashmasters.app/items/buildings/eagle-artillery/?th=13) supports 4×4. The untouched original module confirms one placement and the exact world-space fit.
- No verified Level 4 rear photograph or still in the source set. The matched rear quarter therefore compares the inferred existing Full v1 and the FAR continuation. Rear crown backs, shoulder and collar joins/returns, concealed housing seat and rear buttresses, reverse wing faces, and sole courses are inferred. The catalog doesn’t resolve a stand-alone glowing eye or separate open barrel in the idle pose, so neither is added.
- Original authored static idle sculpture only; no behavior, live game data, trajectory, effects, game interaction, or alternate states.

## Dimensions and costs

- 4×4 planner tiles, ground center (0,0,0), 1 unit per tile, Y up and +Z forward. Visible footprint 3.408414×3.075709 units (X/Z at 0° and 180°; axes swap at 90° and 270°), display height 3.331900 units. All four cardinal bounds match the untouched original, maximum delta 0.000000000 world units.
- 2,490 triangles, 6,321 stored vertices, one material and zero model textures. TH13’s one placement submits 2,490 triangles in 1 draw; 4,980 in 2 with one directional shadow. Four instanced stress copies submit 9,960 in 1; 19,920 in 2. Four loose are 4/8 draws. 76.0% fewer tris than Full (10,386), and 50.4% fewer than Reduced (5,022).

| Geometry part | Triangles |
|---|---:|
|Recessed irregular obsidian footing|44|
|Upper slate fascia|44|
|Obsidian feet and split corner uprights|332|
|Beveled silver-gray terrace collar|44|
|Ice-blue terrace sealed in its slot|28|
|Layered gray foreground plinth plate|60|
|Tall fractured guard flanking the foreground plinth|120|
|Segmented gold clasp folded around the ice rim|96|
|Angular gold relief in the shoulder saddle|76|
|Long pale-lilac head support|56|
|Inclined gold-backed shoulder brace|48|
|Raised pale inside of the shoulder brace|48|
|Central charcoal body|44|
|Dark sculpted fan feather|256|
|Silvery bevel line on each feather|80|
|Faceted gold feather tip|220|
|Raised gold bracket along wing rim|48|
|Violet inset surrounding wing hub|48|
|Ice-blue faceted axle cap|76|
|Inset graphite hub center|16|
|Ice conduit seated in both collars|102|
|Visible far graphite cap face|24|
|Closed tapered steel cheeks and head|76|
|Distinct violet brow armor around face|56|
|Champagne inset face facet|56|
|Tapered gold beak with dark lower facet|44|
|Split rear champagne crown plate|176|
|Angled broad steel cheek plate|64|
|Pale sloping outer shoulder edge|20|
|Plausible closed rear cover|44|
|Closed inferred rear seat buttress|44|
|**Total**|2,490|

## 390 px swap and projection

- Fixed catalog-facing threshold: Full **16.361×21.000 CSS px**; FAR **16.252×20.933**. Mask XOR **2 / 17** device pixels at 1× / 2×, of which FAR-only **0 / 0**. Pair uses the same camera, placement, and pixel phase.
- Native board FAR height **20.681 CSS px**, XOR **3 / 11** at 1× / 2×. One actual TH13 placement. Four-copy render is stress only.
- 157 matched projected-bound checks: FAR never wider or taller in the tested camera poses. Largest FAR−Full width delta -0.012499 CSS px; height 0.000000. Maximum positive signed convex-envelope distance 0.000000048 world units (float-storage resolution). This is a constraint and check on the separately authored mesh, not an import or export of Full.
- 144 perspective pairs / 16 sequences. When Full was fitted to 21.000 CSS px, FAR measured **20.913–21.000 CSS px**. At those poses FAR-only alpha pixels did occur; outward edge distance at most **0.500 CSS px**. Nonconvex alpha differences do not imply projected bounding size growth. Both model heights are checked by the routing fixture before turning FAR on.

| Direction | 1× XOR at eligible crossover | 2× XOR at eligible crossover |
|---|---:|---:|
|Full → FAR (zoom out)|4–6|12–23|
|FAR → Full (zoom in)|3–8|10–30|

Outline XOR is symmetric difference of coverage alpha ≥128 in native device pixels. Main color masses stay distinct in the sampled swaps; the subtle edge and hue changes are not hidden. The bounds and crossover JSONs retain every sampled view and the guard decision.

## Remaining differences

- Cleaner cream crown plates and charcoal facets, fewer nicks on the gold beak and fewer plate seams at the lilac cheeks. The raked head and gold hook still retain the exact footprint-relative height and direction.
- The steel-and-gold fan keeps eight stylized feather masses, but inner bevel bands, outer gold corners and some icy elbow ribs are simplified. Hub circles become more faceted; the near graphite center remains recognizable.
- The slate plinth steps and green-mineral feet have fewer chipped edges and less asymmetry. Mid-level cast gold catches and blue terrace are retained as broader planes. Flatter value changes are visible in enlarged views.
- Inferred individually: rear crown returns, back collar seat and covered shoulder joins, reverse wing finish and far fastener faces, rear closure/buttress, and underside plinth seam courses. Full and FAR reverse are both inferred as labelled.

## Checks and limits

- Chromium 145.0.7632.6, software WebGL2 SwiftShader, offline file playback at 1280×720 and 390×844, DPR 1 and 2. 32 cardinal checks across attack and inspection. Zero outside requests and zero console errors. Draw calls measured from actual model render and shadow callbacks.
- No visible z-fighting in sampled views. Reverse face order over 60 pairs produced a largest contiguous above-two-channel change of 1 pixels. Individual instancing and batch parity checked.
- All shipped JS and the preview’s executable inline script passed Node syntax checks. Geometry/API replay, CRC and byte-for-byte ZIP extraction passed. Every original archive entry and the original working module, comparison and Classic PNG match their SHA-256 record.
- No physical-phone or Duet-scene FPS claim. $0 spent, no extra-usage credits, no paid tools, game login or automation.

## Optional local software timing

| CSS viewport / scale | Full median / p95 (ms) | Reduced median / p95 (ms) | FAR median / p95 (ms) |
|---|---:|---:|---:|
|390×844 / 100%|8.75 / 15.60|6.55 / 13.70|5.20 / 7.50|
|1280×720 / 100%|11.30 / 23.50|7.60 / 12.10|7.15 / 9.90|
|390×844 / 75%|7.80 / 15.40|4.80 / 8.60|3.80 / 8.00|
|1280×720 / 75%|8.25 / 12.50|5.80 / 9.30|5.10 / 9.20|

Two warmed comparison runs. Synchronous renderer, capture board, one shadow pass and readback are included; not integrated or physical-device timing.
