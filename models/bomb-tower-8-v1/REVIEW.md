# Bomb Tower 8 · War Base Lab visual review

**Grade: close, not identical.** Original static Three.js asset, standard empty-deck appearance, 3 × 3 footprint, level 8 at the TH13 cap. TH13 has two placements. The model has one decorative shell beneath the deck, not a stack: the catalog reference shows a clear top deck. No geared or alternate Level 8 model was verified. A staffed or animated state isn't represented.

## Reference views inspected

- [Fandom standard Level 8, original image URL](https://static.wikia.nocookie.net/clashofclans/images/b/bc/Bomb_Tower8.png/revision/latest) (150 × 200), raised front catalog view. [jsDelivr catalog mirror](https://cdn.jsdelivr.net/npm/clash-of-clans-data@0.16.0/images/home/defenses/bomb-tower/normal/level-8.png) was byte-identical. The native image was included only as an inset in the comparison proof, never as geometry, a texture, or a preview dependency.
- [House of Clashers Level 8 gallery image](https://img.houseofclashers.com/images/bomb-tower/bomb-tower-level-8.466b1aa43722.webp) (80 × 92). Same general angle, useful for silhouette and color corroboration; not a separate back or side angle.
- [TH13 allowance and footprint](https://clashmasters.app/items/buildings/bomb-tower/?level=8&th=13) and [TH13 building count](https://houseofclashers.com/your-village/buildings-calculator/town-hall-13).
- Side, rear, details and scene views in the archive are model-only inspection views, not independently verified reference angles.

## What is still off

- The broad front footing remains more solid and less ragged around the toes. The real-looking catalog stone edges have more irregular chips and stronger local contrast than the procedural shading here.
- The glacis wedge, foreground ice corners and gold clamps remain more blocky; the teal planks are straighter, and the catalog deck grain turns more around the center. The two foreground clamps sit a little high and read heavier.
- The lower shell and collar are smoother, with fewer tiny tonal changes. The visible rim marks are approximations, not an exact rivet pattern. The wick is simplified; the amber underglow is layered geometry but its transition is still harder and flatter than the reference.
- The rear supports, underside, inside of the cradle and hidden fasteners are inferred. The limited catalog image cannot establish these details or an exact camera.

## Measured geometry

| Model-only | Full | Reduced |
| --- | ---: | ---: |
| One tower | 7,768 triangles | 5,136 triangles |
| Two batched towers | 15,536 triangles | 10,272 triangles |

Seven shared material families and no model textures. One tower or two batched instances: 7 visible draw calls, or 13 with a single directional shadow pass. For the White Classic demo, scenery raises the total to 27; this is not the model-only budget. Height is approximately 2.29 units. One tile is one unit, centered ground origin and Y up. Preview screenshots show desktop, 390px, rear and detail, plus the green Classic cross-check.
