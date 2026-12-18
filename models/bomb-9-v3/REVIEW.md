# Bomb 9 · TH13 · angular-shell rebuild

**Main correction:** the dark body is one closed, faceted truncated icosahedron. Its 20 hexagons and 12 pentagons are structural faces, including the three lighter front faces. There is no sphere behind them. Use **Shell only**, then **Next angle** in the preview to inspect the underlying silhouette without the ornaments.

## Files and integration
- `bomb-9.js`: `createBomb9(THREE, { detail: true })` makes a centered, static 1 × 1 tile prop, Y up, +Z front. Its visible envelope is approximately 0.90 × 0.85 × 0.67 tiles (W × H × D), including the decorative glint. The normal version uses 3,892 triangles across eight meshes. Reduced detail uses 2,116 triangles across seven meshes. The shell and eight separate-looking studs are each batched.
- `preview-standalone.html`: double-click after unzipping to open the WebGL viewer without npm or a server. Its public reference needs internet access; the included comparison PNG works offline. Three.js is bundled under the included MIT license.
- `preview.html`: editable native module at the matching angle, a separate public-reference panel, rotate/shell-only/reset controls, and the separate Classic scene. From the extracted folder, run `npm ci` then `python3 -m http.server 8000` and open `http://localhost:8000/preview.html`. The online reference is displayed separately. No reference image is used as a model texture or mesh.
- `bomb-9-comparison.png`: actual WebGL next to the exact-level art. `bomb-9-shell-inspection.png`: shell alone at an alternate angle. `bomb-9-classic.png`: placement-context capture. The prior rejected round-shell comparison and an early angular pass are included for change review.
- `verify.js`: `node verify.js` checks both detail levels and confirms closed, planar shell topology (32 faces, 60 vertices, 90 edges, each edge shared by two faces), eight decorative studs and the 1 × 1 tile envelope.

## Changes made against the reference
Replaced the spherical geometry first, then fitted the shell orientation and the three light faces. Re-seated the gold studs on the shell, compared each visible footprint, adjusted the outer and front stud profiles, and revised the contrast in the navy bevels and the glint. Checked the silhouette with the ornaments hidden through eight distinct angles, plus a fresh-install build, narrow layout, keyboard controls, and a seven-unit mixed-detail village placement.

## Differences and uncertainties
- The crisp seam widths and bevel highlights do not line up pixel-for-pixel with the painted reference. Some pyramid face highlights and the glint have a different falloff.
- Exact material response and far-side color assignments cannot be determined from the single 77 × 77 reference view. The rear follows the same closed faceted form and matte navy finish.
- Exact-level [public image](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/traps/bomb/normal/level-9.png) is byte-identical to the [Fandom image](https://static.wikia.nocookie.net/clashofclans/images/5/5d/Bomb9.png/revision/latest). The [GiBiArena level gallery](https://gibiarena.com/en/clash-of-clans/upgrades/bomb) shows a smaller crop of the same angle. [Supercell’s TH13 patch notes](https://supercell.com/en/games/clashofclans/blog/news/december-update-patch-notes/) confirm the level.
