# Cannon 19 · War Base Lab · v1

**Grade: close, not identical.** Three static decorative appearances, with original geometry, pigments and procedural wear. No game asset, game shader, texture or source pixels are embedded in the reconstruction. The catalog pictures are only in the side-by-side review PNG. This package does not implement firing or gameplay.

## Verified subject

- Level **19** is the **Town Hall 13** cap, with **seven** Cannon placements, each **3×3 tiles**, and **ground-only** targeting. Normal range is **9 tiles**. [Pinned building record](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/data/home/defenses/cannon.json) · [TH13 count/cap table](https://keepwatch.gg/buildings/cannon)
- One Cannon may be geared up from level **7**, with the Builder Base Double Cannon at level **4** and the Master Builder available. [Supercell's Gear Up introduction](https://supercell.com/en/games/clashofclans/blog/news/actual-welcome-to-the-builder-base/) · [Gear-up conditions and visuals](https://clashofclans.fandom.com/wiki/Cannon)
- The upgrade and the selected mode are separate. Standard operation stays at **9 tiles** after gearing up and still shows one opening, but adds a visible upright blue lever. Burst mode has **7-tile** range and **four-shot bursts**. It shows two identical-pattern casings on one foundation with the same lever laid down. The upgrade takes no additional building slot. [Cannon mode table and variants](https://coc.guide/defense/cannon)
- Exact comparison images: [standard](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/cannon/normal/level-19.png), [geared standard](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/cannon/geared-up-normal/level-19.png), [geared burst](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/cannon/geared-up-burst/level-19.png). All are **238×195** and share the base/footing registration. They do not provide a separate view of the rear.

## Comparison

31 distinct matched WebGL rounds, with the normal model judged first at a shared camera and scale. Details are in [COMPARISON-LOG.md](COMPARISON-LOG.md). The projection is an approximately **−44° azimuth, 51° elevation** fit to the reference's ground corners and ornament centers. The exact camera and studio lights of the sprites are not known. One scene scale was used across the three modes so a variant was not made to fit by resizing its panel. The opaque icy center is a deliberately sculpted, slightly recessed, closed display surface.

**Observed:** One or two dark faceted casings with plum bands, thick warm gold collars and pale blue inset faces; cut gold armor with raised triangular faces and cyan flank/rear-top inlays; deep teal recessed platform; dark four-corner shoes with slate-plum noses and inset dark facets, icy highlights, and warm axle-like trim between the shoes. Geared units show a shaped wood lever mounting on a mauve support with distinct upright and lowered blue grip positions. These are visible level-19 cues, not decals traced from the sprite.

**Inferred, not verified:** Rear and underside panel profiles, axle-like seating and hidden backing of the casing, how the corner shoes and armor attach, and the depth and back of the external lever housing. They are modeled and closed. The render suite includes rear views of the single and twin casings; these establish construction, not reference accuracy.

**Remaining differences for polish:**
1. The gold collar bevels and cast flats are more even than the reference. The standard opening reads a little more circular face-on; the gray-blue lip and the core highlight have smoother, broader transitions than the sprite.
2. The rear gold shields and cyan side wedge sit more cleanly against the dark casing. The plum band is more sharply separated, and the dark steel lacks some of the reference's patchy highlights.
3. The base shoes and icy caps have more regular joints and cuts. The teal recess appears a bit broader and the gold blocks and corner rivet-like faces are tidier.
4. On geared burst, the gold join between the two faces is thicker. The wood mounting and blue grip are cleaner and the standard grip rises at a slightly different angle. Rear, underside and concealed joinery remain inferred.

## Performance and integration

<!-- VERIFIED_COUNTS_START -->
| Placement | Triangles full | Triangles reduced | Draws, no shadow / one shadow pass |
|---|---:|---:|---:|
| One standard | 5,024 | 2,846 | 5 / 10 |
| One geared standard | 5,596 | 3,110 | 6 / 12 |
| One geared burst | 8,012 | 4,660 | 6 / 12 |
| Seven standard | 35,168 | 19,922 | 5 / 10 |
| Six standard + one geared burst (grouped) | 38,156 | 21,736 | 11 / 22 |
| Six standard + one geared burst (compact; static) | 38,156 | 21,736 | 6 / 12 |
<!-- VERIFIED_COUNTS_END -->

The counts exclude scenery. Multiply triangle counts by two for the measured single shadow pass including the visible pass. Six material families are pooled across all three appearances and both detail levels. Standard needs only five of them. The seven-mixed case is the legal six standard plus one geared burst, not seven geared Cannons. The footprint reserves exactly 3×3 tiles, with one unit per tile, Y up, a ground-anchored center origin and **front yaw 0 (+Z)**. The geared switch intentionally protrudes outside the visible footing, not the planner reservation. Normal fits inside the 3×3 envelope.

- From **cannon-19.js**, call **createCannon19(THREE, {mode, detail})**. Modes: **normal**, **geared-up-normal**, **geared-up-burst**. Switch a single preview with **group.setMode(mode)**.
- Use **instanceCannon19(THREE, matrices, {mode, detail})** for same-mode placements. For a mixed layout, **batchCannon19(THREE, [{mode, matrix}, …], {detail})** groups placements by mode and preserves instancing. **compact:true** is an optional fixed-layout path: it packs those same shapes into six material meshes, with the original local pigments, to cut draw calls. It duplicates some vertices to do so and is best for an unchanged showcase, not each live edit. Dispose a retired compact batch with **group.dispose()**; do not dispose pooled materials or instanced geometry when removing one placement. The full seven-mixed case stores 88,990 vertices in compact mode versus 30,160 in grouped mode. The reduced proof matched pixel-for-pixel. The full shadowed proof differed at 29 of 588,900 pixels (only four by more than four RGB levels). Rendering helpers do not enforce village placement rules; the planner should enforce at most one geared Cannon and seven total at TH13.
- Full retains irregular shoe cuts and small pigment breaks. Reduced simplifies the rims/facets and small bevels, keeping the same slot and all mode-defining features. The material appearance uses local baked vertex pigments and a texture-free WebGL shader.

## Preview and checks

Extract the ZIP and open **preview-standalone.html** from disk in a WebGL 2 browser. Network and server are not required. **preview.html** is the editable module entry for a local development server. Switch appearance, detail, reference angle, rear, detail zoom, or white/green Classic context. Vendored Three.js r180 has its MIT notice in **THREE-LICENSE.txt**.

The ZIP includes the final comparison sheet, separate white and green Classic renders, rear and detail views, real browser captures at a **390px** mobile width, and a seven-placement mobile check using the compact preset. **GEOMETRY-VERIFICATION.json** and **WEBGL-VERIFICATION.json** contain the measurements. **verify.js** checks bounds and shared geometry, valid indexes and three mode switches. **verify-preview.cjs** checks actual Chromium WebGL counters and the offline **1280×820** desktop and **390×844** mobile viewports, with all modes and both detail levels, no console errors and no HTTP(S) requests. This is viewport verification, not a claim about frame rate on a physical phone.
