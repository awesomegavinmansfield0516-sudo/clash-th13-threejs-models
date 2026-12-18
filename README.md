# Clash of Clans TH13 building models for three.js (unofficial fan recreations)

Free procedural 3D recreations of Town Hall 13-era Clash of Clans buildings,
written as plain three.js modules. No game assets, textures, or extracted files:
every model is geometry and vertex colors generated in code, observed from
reference images. Built in December 2026 for a fan base-planning tool that was
cancelled before launch; published here so the models can still be useful.

## What's inside

53 model folders under `models/`, including defenses (Archer Tower,
Cannon, Mortar, Air Defense, Wizard Tower, X-Bow, Inferno Tower, Eagle
Artillery, Scattershot, Hidden Tesla, Bomb Tower, Air Sweeper), army and
resource buildings (Barracks, Dark Barracks, Squad Barracks, Army Camp,
Laboratory, Spell Factories, Workshop, Blacksmith, Hero Hall, Pet House, Gold
Mine, Elixir Collector, Dark Elixir Drill), Town Hall 13, Clan Castle, Wall
segments, huts, hero banners, and a Bomb trap.

Folders ending in `-far-v1` are lightweight variants (roughly 2,000-2,500
triangles, one material/draw call) meant to be swapped in at distance in
large scenes. Folders without a version suffix are earlier iterations kept
for reference; the `-v1`/`-v3` folders are the later, more detailed passes.
Each folder contains the model module and, where available, a `REVIEW.md`
noting known differences from the reference. These are close recreations, not
identical copies, and they are provided as-is with no support.

## Usage

Each module exports a spec object and a `create<Name>(THREE, options)`
factory (some also export an `instance<Name>` helper for repeated placement).
Pass your own three.js namespace; the models have no other dependencies and
use one unit per tile, front facing +Z.

```js
import * as THREE from 'three';
import { createBarracks15 } from './models/barracks-15-v1/barracks-15.js';

const barracks = createBarracks15(THREE);
scene.add(barracks);
```

See `example.html` for a minimal runnable scene (serve the folder over HTTP,
e.g. `npx serve .`, then open `example.html`).

## Models

- `models/air-defense-11/`
- `models/air-defense-11-far-v1/`
- `models/air-defense-11-v1/`
- `models/air-sweeper-7-v1/`
- `models/archer-tower-19/`
- `models/archer-tower-19-far-v1/`
- `models/archer-tower-19-v1/`
- `models/army-camp-11-v1/`
- `models/barracks-15-far-v1/`
- `models/barracks-15-v1/`
- `models/blacksmith-6-v1/`
- `models/bob-hut/`
- `models/bomb-9-v3/`
- `models/bomb-tower-8-far-v1/`
- `models/bomb-tower-8-v1/`
- `models/builder-hut-1/`
- `models/cannon-19-far-v1/`
- `models/cannon-19-v1/`
- `models/clan-castle-9/`
- `models/dark-barracks-10-v1/`
- `models/dark-elixir-drill-9-v1/`
- `models/dark-spell-factory-6-v1/`
- `models/eagle-artillery-4/`
- `models/eagle-artillery-4-far-v1/`
- `models/eagle-artillery-4-v1/`
- `models/elixir-collector-15-v3/`
- `models/gold-mine-15-v3/`
- `models/helper-hut/`
- `models/hero-banners-v1/`
- `models/hero-hall-7-v1/`
- `models/hidden-tesla-12-far-v1/`
- `models/hidden-tesla-12-v1/`
- `models/inferno-tower-7/`
- `models/inferno-tower-7-far-v1/`
- `models/inferno-tower-7-v1/`
- `models/laboratory-11-v1/`
- `models/mortar-13-far-v1/`
- `models/mortar-13-v1/`
- `models/pet-house-v1/`
- `models/scattershot-2/`
- `models/scattershot-2-far-v1/`
- `models/scattershot-2-v1/`
- `models/spell-factory-7-v1/`
- `models/squad-barracks-6-v1/`
- `models/town-hall-13/`
- `models/wall-14-v1/`
- `models/wizard-tower-13/`
- `models/wizard-tower-13-far-v1/`
- `models/wizard-tower-13-v1/`
- `models/workshop-5-v1/`
- `models/x-bow-8/`
- `models/x-bow-8-far-v1/`
- `models/x-bow-8-v1/`

## License and disclaimer

The code in this repository is released under the MIT License (see
`LICENSE`). This is an unofficial fan project. It is not affiliated with,
endorsed by, or sponsored by Supercell. Clash of Clans and all building
designs are trademarks and copyrighted works of Supercell Oy; no rights in
those designs are granted by this repository. Use at your own risk.
