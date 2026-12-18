# Air Defense 11 v1 · Delivery review

**Grade: close, not identical.** Announced start **20:40:17 CST Thu 2026-12-17**, cap **21:10:17 CST**. Archives and review images: `air-defense-11-v1.zip`, `air-defense-11-v1-comparison.png`, `air-defense-11-classic.png`. **$0 spent; no extra-usage credits.**

## Reference and structure

- Primary front image: [Level 11 catalog art from CoC Data](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/air-defense/normal/level-11.png), 165 × 225. Fresh download matched the retained original byte for byte. [House of Clashers exact Level 11 image](https://img.houseofclashers.com/images/air-defense/air-defense-level-11.906d9021cb0c.webp) cross-checks placement of the gold/black contrasts, icy shoulders, purplish bridge, and green accents. It is a similar front pose, not separate verification of the rear.
- [Supercell's December 2019 release notes](https://supercell.com/en/games/clashofclans/blog/news/december-update-patch-notes/) verify Level 11 at TH13. [House of Clashers' TH13 entry](https://houseofclashers.com/home-village/defenses/air-defense?th=13) shows four placements. [Clash Masters' exact tier](https://clashmasters.app/items/buildings/air-defense/?level=11&th=13) and [Spokland's building guide](https://clashofclans.spokland.com/building/defense/air_defense) corroborate 3 × 3.
- Four visible raised banded pieces, each posed and length-matched separately by eye. The near one has a bent-in decorative border and an inset gold shape, not a solid capped decal. Each has curved cylinder-like surfaces, a beveled ring, recessed interior faces and an inset gold form. They are static, nonfunctional scenery; no working internals, effects, or firing behaviors. No extra pipes/rivets or alternate state. The underlying teal and slate structures are solid from typical orbiting angles.
- Source art appears only in review insets, never in runtime files or mapped on the mesh. All shaping and weather variation are original vertices, faces and colors. The offline preview's soft shadow on the ground is separate from the model.

## Scale and cost

One tile = one unit. Ground-center origin (0, 0, 0), Y up, +Z forward. **3 × 3** planner occupancy. The visible ground structure fits at any heading; geometry tests include the radial bound and eight rendered/rotated headings. The exact game height and camera are not published; **2.991 model units** is a visual fit using the project's shared scale. Read-only height checks: Archer Tower 19 **2.601**, Wall 14 straight crest **0.964**, Barracks 15 including pole **3.125**. Source matched on white at the camera and scale stamped in the capture manifest; not an assertion of an exact recovered game camera. The front colored silhouette has width/height 0.675 vs. the catalog's 0.668 using the same threshold. This is only a projected proportion diagnostic, not a fidelity score.

Exports: `createAirDefense11`, `instanceAirDefense11`, `batchAirDefense11`; metadata `airDefense11Spec`; cleanup `removeAirDefense11`.

| Detail | Triangles, one | Triangles, four | Triangles for four, including one directional shadow pass |
|---|---:|---:|---:|
| Full | 9,387 | 37,548 | 75,096 |
| Reduced | 3,192 | 12,768 | 25,536 |

One indexed mesh and **one shared vertex-color material**, **zero model textures**. One placement or four in one instanced batch cost **1 draw without shadows / 2 including one directional shadow pass**. Four ordinary meshes cost **4 / 8**. Two simultaneous LOD batches use **2 / 4** in the isolated host. Scene additions and other passes are not counted. Reduced detail removes **66.0%** of base-pass triangles; use it on the full base. It keeps the gold/coal breaks as distinct strips and preserves all four silhouettes and the same blue shoulder and base palette, removing some hidden subdivisions and weather microgeometry.

## Verification and comparison evidence

- `node --check air-defense-11.js`: pass. Geometry checks include indices, continuous ground contact samples, material identity, finite/unit normals, nondegenerate triangles, footprint, height, and actual instance-array parity. The per-part bevels are shading geometry, not texture lookup.
- Offline `file://` in Chromium WebGL 2 on desktop and at 390 CSS px (1× and 2×): full and reduced modes, White Classic, orbit, rear, detail and four in base. No external requests, page exceptions or console errors. Included PNGs are saved from real WebGL renders. Modular/standalone parity and model-only draw counts are checked separately from the scenery. The 32 reduced-vs-full silhouette checks hit a minimum 97.4% mask overlap (IoU); this compares LODs, not source art.
- `COMPARISON-LOG.md`, `iteration-atlas.jpg`, and `ITERATION-MANIFEST.json` document **125 captured passes**, separating geometry/LOD work from lighting/position checks. Late work corrected the relative quartet positioning, collar seating, dark-vs-gold bands in reduced, slate toe edges and side cuff, and gold, teal and frost values, then moved the rear middle gold band into view. The catalog is still smoother on a few cap edges and rougher in small weathered zones; the atlas is not a claim of identity.
- Render evidence describes a standalone software-backed Chromium environment, not an actual phone or the integrated Duet attack scene. It does not certify 30 fps, Safari support, or use on a specific device.

## Differences and inferences

- **Cluster:** upper bevels and gold band transitions still vary in width and edge reflectance relative to the art, especially on the far dark shoulder. The near dome/halo is cleaner and its dark opening has deliberately modeled depth rather than the reference's painted light break. Angles and lengths are estimated from the one front view, not exact in-game measurements.
- **Ice / slate:** the far cold shoulder is less visible from the match camera than in the art; the near cap's frost pattern and angular gradient are approximated. Toes are crisper and less ragged, with cleaner broad planes and purple bridge joints. Catalog grass fringe and baked contact shadow are not model content.
- **Support and hardware:** teal face breakup, folded strap thickness, heel clasp, mint toe inserts and two small color accents under the front fitting have hand-modeled geometry. Their scuffs, fold contours and some individual edges differ from the art. No hidden rivets were invented.
- **Unseen geometry:** rear fastener locations, rear bridge, underside joinery at the slate rails and the exact height are inferred. Checked closure and supported contact from multiple angles; no claim that those hidden surfaces match an unavailable source.
