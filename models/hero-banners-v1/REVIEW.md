# Hero Banners · Town Hall 13 · v1

**Grade: close, not identical.** All six appearances are original geometry and materials. This is one planner asset with swappable looks, not six buildings that can be placed simultaneously.

## Subject and footprint verification

- **Four placed defensive posts, 2 × 2 tiles each, no banner upgrade levels.** Supercell's [TH17 update](https://supercell.com/en/games/clashofclans/blog/game-updates/the-town-hall-17-update-is-here-2/) sets four active slots at TH13 and above and documents assignable defense posts. Its [Heroes & Pets support page](https://sc-clashofclans.zendesk.com/hc/en-us/articles/49529108034843-About-Heroes-Pets) confirms that defenders can be swapped at a post and lists the town-hall and Hero Hall thresholds.
- The [Hero Banner building record](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/data/home/army-buildings/hero-banner.json) gives the 2 × 2 size and counts of 1/2/3/4 at TH7/9/11/13. It lists appearance keys rather than an upgrade track; the model therefore exports `level: null`. Hero Hall 7 is the TH13 cap, not the banner's level. An assigned hero's own level is not a post appearance.
- The five eligible heroes are **Barbarian King, Archer Queen, Minion Prince, Grand Warden and Royal Champion**. The **empty** state has no cloth and is supported. **Dragon Duke is excluded**: Supercell lists TH15 / Hero Hall 9. The white and green lineups are specimen displays, not a legal six-post base.
- Comparison source: the six unlevelled 132 × 192 character-state illustrations in the building record's `images` map. The [Supercell defense-selection screenshot](https://support.supercell.com/images/CC_HeroDefenseMenu.png?v=1732023908) independently confirms the blue Champion and swappable presentation in a village view; it is not used as a higher-resolution rear angle. No corroborating rear art was located.

The public images appear in the **review comparison only**. No source pixels, game models, extracted texture data or third-party model data participate in the reconstruction, shade calculations or offline preview.

## Observed in the fronts

| State | Identifying features checked against the image |
| --- | --- |
| Empty | Brown upright and copper-brown crossbar, two cold metal end wraps, clipped two-step stone footing, wood socket, no cloth or crest. |
| Barbarian King | Crimson hanging cloth; gold crown and face mark; irregular stone steps with gold rim; little pale bone and angled steel-blue sword ornament. |
| Archer Queen | Olive cloth and pierced golden bow/arrow crest; timber deck and strapped violet riser, two heights of blue-gray bolted corners, leaning red and cream practice disc. |
| Minion Prince | Indigo cloth; split gold horn shapes and low diamond; tan bedrock, large left rear outcrop, fore and side indigo crystal points. |
| Grand Warden | Saturated violet, gold shield and small center; pale metal diamond pad; wide gold insets, four guards, tiered center with red and brass nest. |
| Royal Champion | Cobalt cloth; gold diamond separated from a broad lower chevron; split stone footing, faceted silver surround, inset dark timber floor and square pole socket. |

The occupied states share the post, crossbar, fittings and closed cloth construction. The swappable base, cloth colors and sculpted emblem change with the assignee. No character model, effect, damage or game-state logic is included.

## Inferred, not reference-verified

- The undecorated cloth reverse and seam return, rolled sleeve underside, rear of the steel fittings, wood join orientation and grain direction on the hidden faces.
- Back and underside of each stand; where masonry joints terminate behind the post; placement of unseen chips and fasteners.
- The Queen target's rear brace, King ornament's concealed seating, rear crystals within the Prince outcrop, underside of Warden collar and the Champion's unseen plank joins. These are physically modeled continuations, not an assertion about the game mesh.

## Remaining differences

- **Shared:** The ferrule highlight is less icy and the dark under-beam streak more even. The rolled cloth lips are thinner and less luminous; flag shading is smoother, and the gold gradients and paint edge wear are more regular.
- **Empty:** Slab courses are more uniform. The short rear-left break and the scattered chips at the forward tip do not follow every reference notch.
- **King:** Sword, hilt and bone have cleaner edges. The shield-shaped stone courses and their gold strip read straighter, with fewer small chips, seams and dark patches near the left-front corner.
- **Queen:** Violet band wrapping, bolt seats and grain are tidier. The bow and arrow junction is thicker; the practice disc sits tighter to the platform and its bevel/ring wear is more regular.
- **Prince:** Foreground bedrock is flatter across the front and more faceted around the lip. The left crystal cluster and small front-right faces differ in cut, depth and exact angle.
- **Warden:** Guard blocks and gold lines are straighter; the ice-blue stepped plate is less mottled and does not catch the same soft white specular streak; the shield’s opening is more circular and crisp.
- **Champion:** Silver rim corners and plank gaps are more regular; the broken paver outlines do not produce all of the same shadow breaks, and the chevron has cleaner bevels and a shallower dip.

## Render and verification evidence

- 24 distinct matched rounds are recorded in `COMPARISON-LOG.md`; each round compared all six states at registered scale and angle. Use the separate comparison and white Classic images for visual review. The footer render labeled **green Classic** is context only.
- The comparison uses a fixed orthographic camera, keeps the faces square to it, and matches scale and pose to the crossbar and footing. Exact original camera/light values are not published. Matching the projected cap/flag proportions first leaves visible differences in different footing silhouettes.
- Both full and reduced detail checked on extracted offline preview at desktop (1160×800), tablet (768×1024), and phone (390×844 and 360×800), via `file://` with network disabled. No external request or render/console errors. Review package includes full scene, rear and close-up sheets and both single-hero and all-state white Classic captures at a real 390px responsive viewport. Results are in `GEOMETRY-VERIFICATION.json` and `RENDER-VERIFICATION.json`.
- Preview shortcut: double-click **`preview-standalone.html`**. Select the appearance and detail level. The controls turn, show the inferred rear, zoom to cloth, or display all appearances on white or green Classic scenery. `preview.html` is the readable modular source entry, served on an optional local static HTTP server. WebGL 2 is required for live 3D; PNGs still open without it.

## Measured performance

| View | Full triangles | Reduced triangles | Material batches | Visible / with one shadow pass |
| --- | ---: | ---: | ---: | ---: |
| Empty | 846 | 556 | 3 | 3 / 6 |
| Barbarian King | 4,208 | 2,676 | 5 | 5 / 10 |
| Archer Queen | 5,812 | 3,634 | 4 | 4 / 8 |
| Minion Prince | 3,674 | 1,892 | 6 | 6 / 12 |
| Grand Warden | 3,752 | 2,204 | 5 | 5 / 10 |
| Royal Champion | 3,353 | 2,027 | 5 | 5 / 10 |
| Four mixed: King, Queen, Warden, Champion | 17,125 | 10,541 | 5 | 5 / 10 |
| Four mixed: King, Queen, Prince, Warden | 17,446 | 10,406 | 6 | 6 / 12 |
| Four identical instanced Minion Prince (benchmark) | 14,696 | 7,568 | 6 | 6 / 12 |

Counts exclude scenery, UI, contact shadows and placement markers. With shadows, count one directional shadow render on top of visible calls. Triangle figures are for the geometry before any extra render passes. Shared materials are vertex-colored stone, wood, iron, cloth, gilding and crystal. The material cache is shared across variants and LODs; shader grain and scuffs are computed from geometry, not textures. Static preview redraws only on interaction/resize. These unit checks are not a full War Base Lab frame-rate measurement.

## Swap into the planner

```js
import { HERO_BANNER, createHeroBanner, instanceHeroBanners, batchHeroBanners }
  from './hero-banners.js';

// THREE = the planner's current three.js module instance
const banner = createHeroBanner(THREE, { state: 'archer-queen', detail: false });
banner.position.set(tileCenterX, groundY, tileCenterZ);
scene.add(banner);
```

- One unit per tile. Board-aligned **2 × 2**; origin at the center of the footing on the ground, **Y up**. The cloth faces the diagonal **−X / +Z** (`HERO_BANNER.frontYaw`), so it reads head-on from the corresponding game camera; do not rotate the stone pad to square it twice. Roughly **3.26 tiles** tall.
- Allowed keys: `empty`, `barbarian-king`, `archer-queen`, `minion-prince`, `grand-warden`, `royal-champion`. For a live slot, replace the group when the hero or detail changes and keep the prior transform. Don't dispose of pooled material/geometry when removing one banner.
- `batchHeroBanners(THREE, [{state, matrix}, …], {detail:false})` merges a fixed mixed roster by material into at most **six** meshes. When a placement moves or changes, re-batch; call `child.geometry.dispose()` on the *retired mixed batch only*. Selection/collisions still use logical 2 × 2 placement or separate group hit targets. Preview the object in orbit, but enforce roster and placement rules in the planner.
- `instanceHeroBanners(THREE, matrices, {state, detail:false})` is useful for repeated copies of an appearance, comparison sheets and stress tests. A repeated benchmark is not a legal duplicate defending hero.
- All model code stays independent of the sample scenery. No downloads at run time. The bundled Three.js r180 carries its own MIT notice (`THREE-LICENSE.txt`).
