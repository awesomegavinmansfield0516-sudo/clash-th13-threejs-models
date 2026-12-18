// Mortar 13 FAR — War Base Lab
// Static procedural Clash of Clans display, attack frames ≤21 CSS px only.
// Use the unmodified original Mortar 13 v1 for all larger views.
const mortar13FarSpec = Object.freeze({
  id: "mortar-13-far",
  sourceId: "mortar-13",
  level: 13,
  townHall: 13,
  footprint: Object.freeze([3, 3]),
  origin: Object.freeze([0, 0, 0]),
  front: "+Z",
  frontYaw: 0,
  up: "+Y",
  unitsPerTile: 1,
  attackOnly: !0,
  maxProjectedHeightCSSPx: 21,
  placementsAtTH13: 4,
  heightByMode: Object.freeze({ normal: 2.064, "geared-up-normal": 2.064, "geared-up-burst": 1.609 })
}), MORTAR13_FAR_MODES = Object.freeze({ normal: "Standard", "geared-up-normal": "Geared \xB7 standard", "geared-up-burst": "Geared \xB7 burst" }), pools = /* @__PURE__ */ new WeakMap(), family = {
  stone: [0.87, 0.028],
  steel: [0.73, 0.11],
  warm: [0.59, 0.097],
  violet: [0.81, 0.055],
  ice: [0.58, 0.036],
  wood: [0.87, 0],
  ember: [0.77, 0]
}, rand = (i) => {
  const r = Math.sin(i * 59.113 + 13.389) * 43758.5453;
  return r - Math.floor(r);
}, lerp = (x, y, t) => x + (y - x) * t;
function parts(T, which) {
  const bin = /* @__PURE__ */ new Map(), C = new T.Color(), X = new T.Color(), cheap = (xs, keep) => keep.map((i) => xs[i]), P = (a) => a.map((x) => new T.Vector2(...x)), matrix = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz)), A = (m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => m.clone().multiply(matrix(x, y, z, rx, ry, rz, sx, sy, sz)), root = new T.Matrix4();
  function add(id, color, g, m = root, wear = 0.07) {
    g.applyMatrix4(m);
    const h = g.index ? g.toNonIndexed() : g, pos = h.attributes.position.array, n = h.attributes.normal.array, colors = h.attributes.color?.array;
    let b = bin.get(id);
    b || (b = [[], [], []], bin.set(id, b)), C.set(color), (id === "warm" || id === "violet" || id === "wood") && C.multiplyScalar(1);
    for (let i = 0; i < pos.length; i += 3) {
      const x = pos[i], y = pos[i + 1], z = pos[i + 2], ny = n[i + 1], flecks = (Math.sin(x * 18.3 + y * 12.81 + z * 8.29) + 0.36 * Math.sin(x * 63.1 + z * 28.15)) * wear, ao = Math.max(0, 0.29 - y) * (id === "ice" ? 0.04 : 0.25);
      X.copy(C).multiplyScalar(0.9 + 0.076 * ny + Math.min(0.058, y * 0.081) + flecks - ao), colors && (X.r *= colors[i], X.g *= colors[i + 1], X.b *= colors[i + 2]);
      const pigment = 1 + 1 * (0.016 * Math.sin(x * 5.78 + y * 7.54 + z * 3.85) * Math.cos(z * 7.21 - y * 4.11) + 0.011 * Math.sin(x * 13.19 - y * 9.1 + z * 19.45));
      X.multiplyScalar(pigment), id === "steel" && y < 0.9 ? (X.r *= 1 - 0.10584999999999999, X.g *= 1 - 0.08176, X.b *= 1 - 0.04088) : id === "steel" ? (X.r *= 1 - 0.04088, X.g *= 1 - 0.03285, X.b *= 1 - 0.01898) : id === "warm" ? X.multiplyScalar(1 + 0.0292) : id === "ice" ? X.multiplyScalar(1 - 0.01679) : id === "stone" && X.multiplyScalar(1 + 0.01168), b[0].push(x, y, z), b[1].push(n[i], ny, n[i + 2]), b[2].push(X.r, X.g, X.b);
    }
    h !== g && h.dispose(), g.dispose();
  }
  function prism(id, c, p, d, b, m = root, wear = 0.06) {
    const bevel = b >= 0 && b >= 0.029 ? b : 0, geo = new T.ExtrudeGeometry(new T.Shape(P(p)), { depth: d + 2 * (b - bevel), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, steps: 1, curveSegments: 6 }).translate(0, 0, -(d + 2 * (b - bevel)) / 2);
    add(id, c, geo, m, wear);
  }
  function box(id, c, w, h, d, b, m = root, wear = 0.06) {
    b > 0 ? prism(id, c, [[-w / 2 + b, -h / 2 + b], [w / 2 - b, -h / 2 + b], [w / 2 - b, h / 2 - b], [-w / 2 + b, h / 2 - b]], d - 2 * b, b, m, wear) : add(id, c, new T.BoxGeometry(w, h, d), m, wear);
  }
  function course(id, base, levels, m = root, wear = 0.065) {
    const q = [], rgb = [];
    function v(p, c) {
      q.push(...p);
      const a = new T.Color(c ?? "#ffffff");
      if (id === "ice") {
        const tint = 0.96 + 0.11 * Math.sin(p[0] * 3.8 + p[2] * 4.4) - 0.083 * p[2];
        a.multiplyScalar(tint), a.r *= 0.88 + 0.13 * Math.sin(p[0] * 4.2 + 0.94), a.b *= 1.02;
      } else id === "stone" && a.multiplyScalar(0.97 + 0.065 * Math.sin(p[2] * 5.6 + 3 * p[0]) - 0.027 * p[2]);
      rgb.push(a.r, a.g, a.b);
    }
    for (let j = 0; j < levels.length - 1; j++) {
      const [y, l, lc] = levels[j], [h, u] = levels[j + 1];
      for (let i = 0; i < l.length; i++) {
        const k = (i + 1) % l.length, a = [l[i][0], y, l[i][1]], b = [u[i][0], h, u[i][1]], d = [l[k][0], y, l[k][1]], e = [u[k][0], h, u[k][1]];
        for (const p of [a, b, e, a, e, d]) v(p, lc);
      }
    }
    for (const j of [0, levels.length - 1]) {
      const [y, p, c] = levels[j];
      for (const f of T.ShapeUtils.triangulateShape(P(p), [])) {
        const [a, b, d] = f.map((i) => p[i]), dx = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
        (j > 0 && dx > 0 || j === 0 && dx < 0) && f.reverse();
        const peek = (id === "ice" && j > 0, null);
        for (const k of f) v([p[k][0], y, p[k][1]], peek ?? c);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(q, 3)), g.setAttribute("color", new T.Float32BufferAttribute(rgb, 3)), g.computeVertexNormals(), add(id, base, g, m, wear);
  }
  const po = "#593c62", slate = "#605971", brass = "#f5df80", ice = "#a6bbd1", pi = Math.PI, burst = which === "geared-up-burst", lever = which !== "geared-up-normal", XZ = (p, f = 1, ox = 0, oz = 0) => p.map(([x, z]) => [x * f + ox, z * f + oz]);
  function profileX(id, c, p, width, b, m, wear = 0.08) {
    prism(id, c, p, width - 2 * b, b, A(m, 0, 0, 0, 0, pi / 2), wear);
  }
  function shard(c, p, width, b, m, which2, wear) {
    const len = width - 2 * b, g = new T.ExtrudeGeometry(new T.Shape(P(p)), {
      depth: len,
      bevelEnabled: !0,
      bevelThickness: b,
      bevelSize: b,
      bevelSegments: 1,
      steps: 1,
      curveSegments: 4
    }).translate(0, 0, -len / 2), pos = g.attributes.position, n = g.attributes.normal, colors = [];
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = n.getZ(i), edge = n.getX(i) * which2, isFacet = Math.max(0, 1 - Math.abs(z)), a = new T.Color(c).lerp(new T.Color("#6f9ed0"), isFacet * (0.22 + 0.28 * Math.max(0, -edge))), grain = 0.94 + 0.055 * Math.sin(x * 17.2 + y * 8.1) * Math.sin(y * 11.1 + x * 5.2);
      a.multiplyScalar(grain + 0.12 * Math.min(1, y / 0.72) + 0.08 * Math.max(0, n.getY(i)) - 0.092 * isFacet), colors.push(...a.toArray());
    }
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3)), add("ice", "#ffffff", g, A(m, 0, 0, 0, 0, pi / 2), wear);
  }
  function rail(color, p, width, b, m, side, seed) {
    const mid = p.reduce(([x, y], [a, v]) => [x + a / p.length, y + v / p.length], [0, 0]), shape = (t, px, py) => p.map(([u, y], i) => {
      const vx = u - mid[0], vy = y - mid[1], den = Math.hypot(vx, vy) || 1, off = t * (0.69 + 0.26 * rand(seed + i));
      return [u - vx / den * off + px + 0.012 * (rand(seed + i * 4 + 7) - 0.5), y - vy / den * off + py + 0.011 * (rand(seed + i * 7 + 11) - 0.5)];
    }), d = width * 0.5, poly = (x, s, px, py) => [x, shape(s, px, py)], endA = poly(-d, b * 0.99, -0.01, -0.013), inA = poly(-d + b * 0.44, b * 0.48, -4e-3, -7e-3), outer = poly(-d + b * 0.96, 0, 3e-3, 0), right = poly(d - b, 0, 8e-3, 3e-3), inB = poly(d - b * 0.3, b * 0.62, 0.015, -3e-3), endB = poly(d, b * 1.02, 0.019, -0.012), full = side > 0 ? [endA, inA, outer, right, inB, endB] : [endB, inB, right, outer, inA, endA].map(([x, a]) => [-x, a]), slices = cheap(full, burst ? [0, 2, 5] : [0, 2, 3, 5]), ps = [], cs = [], push = (ix, j, c) => {
      const [x, poly2] = slices[ix], [u, y] = poly2[j];
      ps.push(x, y, -u), cs.push(...new T.Color(c).toArray());
    }, faceShade = (i, j) => {
      const a = p[i], b2 = p[(i + 1) % p.length], middle = (a[1] + b2[1]) * 0.5, rough = 0.89 + 0.17 * rand(seed + 3 * i) + 0.067 * Math.sin(i * 2.2);
      return new T.Color("#e5edf1").multiplyScalar((middle > 0.7 ? 1.07 : middle > 0.3 ? 0.96 : 0.85) * rough * (j === 1 || j === 3 ? 1.137 : j === 2 ? 1.034 : 0.9));
    };
    for (let j = 0; j < slices.length - 1; j++) for (let i = 0; i < p.length; i++) {
      const k = (i + 1) % p.length, c = faceShade(i, j);
      for (const [a, l] of [[j, i], [j + 1, i], [j, k], [j, k], [j + 1, i], [j + 1, k]]) push(a, l, c);
    }
    for (const [j] of [[0], [slices.length - 1]]) {
      const list = T.ShapeUtils.triangulateShape(P(slices[j][1]), []);
      for (const f of list) {
        const [a, b2, c] = f.map((k) => slices[j][1][k]), d2 = (b2[0] - a[0]) * (c[1] - a[1]) - (b2[1] - a[1]) * (c[0] - a[0]);
        (j === 0 && d2 > 0 || j > 0 && d2 < 0) && f.reverse();
        const tint = new T.Color("#dbe2e7").multiplyScalar(0.87 + 0.105 * rand(f[1] + seed));
        for (const k of f) push(j, k, tint);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(ps, 3)), g.setAttribute("color", new T.Float32BufferAttribute(cs, 3)), g.computeVertexNormals(), add("steel", color, g, m, 0.151);
  }
  function linkedRail(m, p, side) {
    const mean = p.reduce(([x, y], [a, b]) => [x + a / p.length, y + b / p.length], [0, 0]), lanes = side > 0 ? [[-0.2525, 0.062, -8e-3, -0.01, 0], [-0.196, 3e-3, 0, 1e-3, 0], [-0.024, 2e-3, 8e-3, 1e-3, 0], [-9e-3, 0.01, 9e-3, 1e-3, 1], [0.061, 7e-3, 8e-3, 2e-3, 1], [0.074, 3e-3, 7e-3, 8e-3, 2], [0.228, 2e-3, 7e-3, 0.011, 2], [0.274, 0.046, 0.016, -3e-3, 2]] : [[-0.3225, 0.061, -9e-3, -0.013, 0], [-0.264, 2e-3, 3e-3, 1e-3, 0], [-0.041, 2e-3, 4e-3, 1e-3, 0], [-0.033, 0.01, 6e-3, 1e-3, 1], [0.055, 8e-3, 6e-3, 1e-3, 1], [0.071, 3e-3, 5e-3, 9e-3, 2], [0.229, 3e-3, 8e-3, 0.011, 2], [0.274, 0.044, 0.015, 1e-3, 2]];
    lanes.splice(2, 1), lanes.splice(4, 1);
    const pts = lanes.map(([x, t, q, r]) => p.map(([u, y], i) => {
      const [ox, oy] = mean, dx = u - ox, dy = y - oy, den = Math.hypot(dx, dy) || 1, taper = (0.69 + 0.29 * rand(i * 4 + side + 43)) * t;
      return [x * side, y + r - dy * taper / den, -(u + q - dx * taper / den)];
    }));
    side < 0 && (pts.reverse(), lanes.reverse());
    const colors = ["#293b42", "#573d60", "#293b47"], sets = [{ p: [], c: [] }, { p: [], c: [] }];
    function tri(points, shade, hue) {
      const group2 = hue === 1 ? sets[1] : sets[0], base = new T.Color(colors[hue]).multiplyScalar(shade * 0.94);
      for (const q of points)
        group2.p.push(...q), group2.c.push(...base.toArray());
    }
    for (let j = 0; j < pts.length - 1; j++) {
      const hue = j === 2 ? 1 : j < 2 ? side > 0 ? 0 : 2 : side > 0 ? 2 : 0;
      for (let i = 0; i < p.length; i++) {
        const k = (i + 1) % p.length, shade = (0.81 + 0.24 * rand(19 + 6 * i + side) + 0.06 * Math.sin(i * 2.2)) * (j === 0 || j === 6 ? 1.1 : j === 2 || j === 4 ? 0.91 : 1.01);
        tri([pts[j][i], pts[j + 1][i], pts[j][k]], shade, hue), tri([pts[j][k], pts[j + 1][i], pts[j + 1][k]], shade, hue);
      }
    }
    for (const k of [0, pts.length - 1]) {
      const q = pts[k], tris = T.ShapeUtils.triangulateShape(P(q.map(([x, y, z]) => [-z, y])), []);
      for (const f of tris) {
        const [a, b, c] = f.map((i) => q[i]), nx = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]);
        (k === 0 && nx > 0 || k > 0 && nx < 0) && f.reverse(), tri(f.map((i) => q[i]), 0.88 + 0.13 * rand(f[1] + side + 32), side > 0 ? k === 0 ? 0 : 2 : k === 0 ? 2 : 0);
      }
    }
    for (const [i, { p: q, c }] of sets.entries()) {
      if (!q.length) continue;
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(q, 3)), g.setAttribute("color", new T.Float32BufferAttribute(c, 3)), g.computeVertexNormals(), add(i ? "violet" : "steel", "#ffffff", g, m, 0.13);
    }
  }
  const pad = [[-0.439, -0.61], [0.279, -0.625], [0.488, -0.394], [0.493, 0.128], [0.39, 0.328], [0.169, 0.349], [0.125, 0.242], [-0.07, 0.237], [-0.18, 0.37], [-0.423, 0.386], [-0.546, 0.225], [-0.564, -0.311]];
  course("stone", "#303341", cheap([[0, XZ(pad, 1.02), "#8b8996"], [0.091, pad, "#aaa7ba"], [0.236, XZ(pad, 1.1, 0.022), "#c2c3cf"], [0.368, XZ(pad, 0.966, -0.014), "#bcbaca"], [0.508, XZ(pad, 0.84, -0.03, -0.07), "#d1cfdf"], [0.63, XZ(pad, 0.654, -0.06, -0.16), "#b6bacf"]], burst ? [0, 2, 5] : [0, 2, 4, 5]), A(root, 6e-3, 0, -0.09), 0.151);
  const saddle = [[-0.218, -0.224], [0.124, -0.22], [0.205, -0.13], [0.203, 0.147], [0.106, 0.225], [-0.097, 0.212], [-0.215, 0.125], [-0.221, -0.067]];
  burst || course("stone", "#29313c", [
    [3e-3, XZ(saddle, 0.915), "#858b94"],
    [0.068, saddle, "#a6a4b2"],
    [0.219, XZ(saddle, 0.955), "#c2becf"],
    [0.31, XZ(saddle, 0.79, -7e-3, -0.03), "#bbc1cf"]
  ], A(root, 0.417, 0, 0.291, 0, 0.2), 0.121);
  const arch = [[-0.901, 0.11], [-0.938, 0.374], [-0.902, 0.535], [-0.759, 0.694], [-0.523, 0.855], [-0.284, 0.993], [-0.041, 1.05], [0.177, 1.043], [0.363, 0.977], [0.595, 0.819], [0.764, 0.617], [0.839, 0.443], [0.844, 0.166], [0.739, 0.051], [0.56, 0.037], [0.392, 0.073], [0.353, 0.345], [0.216, 0.508], [0.046, 0.583], [-0.14, 0.562], [-0.295, 0.448], [-0.374, 0.29], [-0.429, 0.1], [-0.64, 0.04], [-0.808, 0.055]], cropped = (p, sx = 1, sy = 1, tx = 0, ty = 0) => p.map(([x, y]) => [x * sx + tx, y * sy + ty]);
  for (const side of [-1, 1]) {
    const m = A(root, side > 0 ? 0.869 : -0.847, 0, side > 0 ? 0.017 : -0.073, 0, side === 1 ? -0.024 : 0.027, 0, 1, side === 1 ? 1.166 : 1.11, 0.899), authored = arch.map(([u, y], i) => {
      if (side > 0 && i >= 7 && i <= 11) {
        const lifts = [[0.019, 0.033], [0.049, 0.092], [0.082, 0.125], [0.071, 0.126], [0.033, 0.067]];
        return [u + lifts[i - 7][0], y + lifts[i - 7][1]];
      }
      if (side < 0 && i >= 1 && i <= 5) {
        const delta = [0.033, 0.081, 0.112, 0.088, 0.048][i - 1];
        return [u - delta, y + delta * 0.61];
      }
      return [u, y];
    }), form = cheap(authored, burst ? [0, 1, 3, 5, 7, 9, 11, 12, 13, 15, 17, 19, 21, 23, 24] : [0, 1, 2, 3, 5, 6, 8, 10, 12, 13, 15, 17, 19, 21, 22, 23, 24]), seam = cheap(authored, [0, 1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24]);
    side === 1 && m.multiply(new T.Matrix4().set(1, 0, -0.069, 0.044, 0, 1, 0, 0, 0, 0, 0.915, 0.051, 0, 0, 0, 1)), linkedRail(m, form, side), burst || profileX("stone", side === 1 ? "#27343b" : "#202b34", [[-0.277, 0.06], [0.259, 0.051], [0.347, 0.184], [0.258, 0.354], [0.073, 0.453], [-0.137, 0.421], [-0.313, 0.155]], 0.248, 0, A(m, -side * 0.302, 0, 0.04), 0.146);
    const frontIce = [[-0.209, 0.062], [0.072, 0.021], [0.277, 0.037], [0.369, 0.157], [0.367, 0.355], [0.326, 0.51], [0.265, 0.65], [0.122, 0.7], [3e-3, 0.616], [-0.151, 0.458], [-0.232, 0.326]], farIce = [[-0.386, 0.125], [-0.381, 0.348], [-0.338, 0.547], [-0.235, 0.644], [-0.13, 0.682], [0.021, 0.621], [0.104, 0.453], [0.199, 0.267], [0.178, 0.049], [0.018, 0.026], [-0.231, 0.043]];
    shard(ice, cropped(cheap(frontIce, [0, 1, 2, 4, 5, 7, 9, 10]), 1.06, 1.146), 0.249, 0.043, A(m, side * (side === 1 ? 0.356 : 0.258), 2e-3, 0.219, 0, side * 0.035, side * 0.032), -side, 0.136), shard("#9aaebf", cropped(cheap(farIce, [0, 1, 3, 4, 6, 7, 8, 10]), 0.987, 1.044), 0.219, 0.035, A(m, side * (side === 1 ? 0.376 : 0.267), 0.015, -0.278, 0, side * -0.02, side * 0.021), side, 0.113), profileX("stone", slate, cropped([[-0.125, 0.044], [0.124, 0.031], [0.161, 0.155], [0.062, 0.812], [-0.087, 0.965], [-0.226, 0.932], [-0.206, 0.759], [-0.146, 0.591]], side === 1 ? 1.18 : 1.03, side === 1 ? 1.062 : 0.853), 0.165, 0.028, A(m, side * (side === 1 ? 0.43 : 0.306), 0, -0.036, 0, 0, side * 0.044), 0.159);
    const holes = [[-0.101, -0.071], [0.072, -0.073], [0.118, 0.017], [0.053, 0.096], [-0.059, 0.085], [-0.119, 0.035]];
    for (let j = 0; j < 2; j++) {
      const q = A(m, side * ((side === 1 ? 0.531 : 0.41) - 0.011 * j), 0.278 + j * 0.177, 0.026 + j * 0.023, 0, side * pi / 2, 0);
      prism("steel", "#162c33", holes, 0.01, 0.011, q, 0.052), prism("ice", j ? "#9acbbb" : "#86b6a4", [[-0.084, -0.051], [0.086, -0.023], [0.046, 0.077]], 0.017, 9e-3, A(q, -6e-3, 0.012, 0.025, 0, -0.044, j ? 0.062 : -0.042), 0.081);
    }
    for (const dir of [-1, 1]) {
      const toe = A(m, side * (dir < 0 ? 0.052 : 0.043), 0, dir * (side === 1 ? dir < 0 ? 0.808 : 0.883 : 0.842), 0, dir * 0.111), f = [[-0.25, -0.193], [0.116, -0.221], [0.27, -0.153], [0.287, 0.105], [0.154, 0.211], [-0.171, 0.214], [-0.31, 0.141], [-0.316, -0.082]];
      course("warm", "#b99231", cheap([[7e-3, XZ(f, 0.91), "#777784"], [0.055, XZ(f, 0.95), "#a5aa9e"], [0.153, f, "#cec281"], [0.176, XZ(f, 1.044), "#efdba2"], [0.211, XZ(f, 1.035), "#fae9b1"], [0.233, XZ(f, 1, side * 7e-3), "#fff2c8"]], burst ? [0, 2, 5] : [0, 2, 5]), toe, 0.143);
      const cap = [[-0.125, -0.094], [0.094, -0.103], [0.129, -0.075], [0.131, 0.075], [0.091, 0.102], [-0.116, 0.108], [-0.14, 0.053], [-0.143, -0.069]], capD = [
        [0.011, XZ(cap, 0.86), "#9c9c98"],
        [0.048, XZ(cap, 0.96), "#b9b1a5"],
        [0.176, cap, "#f2d694"],
        [0.208, XZ(cap, 1.06), "#ffffc5"],
        [0.259, XZ(cap, 1.02), "#ffffe1"]
      ];
      course("warm", side < 0 ? "#bc9730" : "#d3ac3b", cheap(capD, side < 0 && dir < 0 || side > 0 && dir > 0 ? [0, 3, 4] : burst ? [0, 4] : [0, 4]), A(toe, side * 0.141, 0, dir * 0.14, 0, dir * 0.109, 0, 1, 1, 0.93), 0.118);
    }
    for (let i = 0; i < 2; i++) {
      const farRear = side < 0 && i === 1, u = A(
        m,
        i === 0 ? side > 0 ? -0.066 : 0 : side > 0 ? 0.127 : -0.169,
        i === 0 ? 1.124 : farRear ? 0.952 : 1.075,
        i === 0 ? side > 0 ? 0.054 : 0.194 : farRear ? -0.372 : -0.245,
        i === 0 ? 0.148 : farRear ? -0.223 : -0.11,
        side * 0.055,
        i === 0 ? -0.062 : 0.062,
        farRear ? 0.71 : 1,
        1,
        farRear ? 0.79 : 1
      );
      prism("warm", i === 0 ? brass : "#dfbe53", [[-0.188, -0.069], [-0.172, -0.105], [0.137, -0.108], [0.195, -0.074], [0.179, 0.088], [0.051, 0.101], [-0.172, 0.088], [-0.196, 0.037]], 0.079, 0.018, A(u, 0, 0, 0, -pi / 2), 0.131);
    }
    profileX("violet", "#6d5c78", cropped([[-0.119, 0.706], [0.091, 0.71], [0.126, 0.913], [0.067, 1.033], [-0.103, 1.029], [-0.158, 0.955]], 1.15, side === 1 ? 1.02 : 0.866), 0.104, 0.017, A(m, side * (side === 1 ? 0.377 : 0.298), 0, -0.018, 0, 0, side * 0.037), 0.12), side > 0 && !burst && prism("warm", "#edce65", [[-0.099, -0.068], [0.093, -0.065], [0.113, -0.016], [0.085, 0.073], [-0.074, 0.083], [-0.121, 0.04]], 0.065, 0.017, A(m, 0.061, 1.076, 0.247, -pi / 2 + 0.181, 0.011, -0.064), 0.111);
  }
  function cup(x, y, z, k, turn = 0) {
    const m = A(root, x, y, z, -0.22, turn, -0.089, k, k, k), bearing = [[-0.261, -0.292], [0.178, -0.322], [0.285, -0.155], [0.311, 0.166], [0.192, 0.286], [0.084, 0.29], [0.06, 0.19], [-0.096, 0.169], [-0.152, 0.317], [-0.269, 0.288], [-0.346, 0.115], [-0.359, -0.164]], joint = A(root, x + 0.018, 0, z + 0.088, 0, 0.287 + turn, 0, k, 1, k);
    if (burst) {
      const inset = cheap(bearing, [0, 1, 2, 4, 8, 10]);
      course("violet", "#41425c", [[1e-3, inset, "#9f9db2"], [y + 0.044, XZ(inset, 0.81, -0.03, -0.05), "#c6c0ce"]], joint, 0.145);
    }
    burst || course("violet", "#37384e", cheap([
      [5e-3, XZ(bearing, 0.9), "#848894"],
      [0.073, bearing, "#a9aab6"],
      [y * 0.44, XZ(bearing, 1.05, -0.025, 0.013), "#c6c5df"],
      [y * 0.731, XZ(bearing, 0.996, -0.016, -0.022), "#b3b7c0"],
      [y * 0.953, XZ(bearing, 0.78, 0.022, -0.012), "#d6d1e0"],
      [y + 0.125, XZ(bearing, 0.58, 0.037, -0.087), "#c8c6d7"]
    ], burst ? [0, 2, 4, 5] : [0, 2, 3, 4, 5]), joint, 0.154);
    const cheek = [[-0.131, -0.119], [0.107, -0.116], [0.137, -0.019], [0.106, 0.098], [-0.054, 0.124], [-0.133, 0.051]];
    for (const side of [-1, 1]) {
      const buttress = A(joint, side * (side < 0 ? 0.2 : 0.178), 0.165, 0.226, 0, side * 0.5, side * 0.193);
      !burst && side > 0 && prism("stone", side < 0 ? "#48455b" : "#3c3c51", cheek, 0.145, 0.026, buttress, 0.147);
    }
    burst || prism("steel", "#111a24", [[-0.085, -0.046], [0.089, -0.062], [0.107, 0.013], [0.074, 0.082], [0.031, 0.111], [-0.043, 0.101], [-0.088, 0.059]], 0.021, 9e-3, A(joint, -0.02, 0.121, 0.204, -0.062, 0.137, 0.058), 0.084);
    const N = burst ? 12 : 18, ringPhase = pi / 16;
    function rings(id, profile, keep, segments, paint) {
      const stops = cheap(profile, keep), rpoint = (s, t) => {
        const [h, r, hex, grain = 0] = s, n = r ? 1 + grain * (0.45 * Math.sin(t * 5 + 1) + 0.31 * Math.sin(t * 9) + 0.16 * Math.sin(t * 15 + 2)) : 1;
        return new T.Vector3(r * n * Math.cos(t), h + grain * 0.087 * Math.sin(t * 7), r * n * Math.sin(t));
      }, p = [], co = [], v = [];
      for (let j = 0; j < stops.length; j++) for (let i = 0; i <= segments; i++) {
        const steps = burst ? [0, 2, 3, 5, 6, 8, 9, 10, 12, 13, 15, 17, 18] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18], t = (segments === steps.length - 1 ? steps[i] / 18 : i / segments) * 2 * pi + ringPhase, [h, r, hex, grain = 0] = stops[j], n = r ? 1 + grain * (0.45 * Math.sin(t * 5 + 1) + 0.31 * Math.sin(t * 9) + 0.16 * Math.sin(t * 15 + 2)) : 1;
        v.push([r * n * Math.cos(t), h + grain * 0.087 * Math.sin(t * 7), r * n * Math.sin(t), paint(hex, t, h, r, j)]);
      }
      const index = [], col = new T.Color();
      for (let j = 0; j < stops.length - 1; j++) for (let i = 0; i < segments; i++) {
        const a = j * (segments + 1) + i, b = a + 1, c = (j + 1) * (segments + 1) + i, d = c + 1;
        stops[j][1] > 1e-4 && index.push(a, c, b), stops[j + 1][1] > 1e-4 && index.push(b, c, d);
      }
      for (const [a, b, c, d] of v)
        p.push(a, b, c), col.set(d), co.push(col.r, col.g, col.b);
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(p, 3)), g.setAttribute("color", new T.Float32BufferAttribute(co, 3)), g.setIndex(index), g.computeVertexNormals();
      const nn = g.attributes.normal;
      if (id === "steel") for (let j = 0; j < stops.length; j++) for (let i = 0; i <= segments; i++) {
        const l = keep[j];
        if (stops[j][1] < 1e-4) continue;
        const t = Math.atan2(v[(segments + 1) * j + i][2], v[(segments + 1) * j + i][0]), dt = 2e-3, ds = rpoint(profile[Math.min(l + 1, profile.length - 1)], t).sub(rpoint(profile[Math.max(0, l - 1)], t)), da = rpoint(stops[j], t + dt).sub(rpoint(stops[j], t - dt)), grad = ds.cross(da).normalize(), a = (segments + 1) * j + i, slope = new T.Vector3().fromBufferAttribute(nn, a).lerp(grad, 0.86).normalize();
        nn.setXYZ(a, ...slope);
      }
      for (let j = 0; j < stops.length; j++) {
        const a = j * (segments + 1), b = a + segments, vec = new T.Vector3().fromBufferAttribute(nn, a).add(new T.Vector3().fromBufferAttribute(nn, b)).normalize();
        nn.setXYZ(a, ...vec), nn.setXYZ(b, ...vec);
      }
      add(id, "#ffffff", g, m, id === "ember" ? 0.012 : 0.03);
    }
    const shade = (h, t, y2, r) => {
      const c = new T.Color(h);
      if (burst && y2 > 0.318 && y2 < 0.733) {
        const notch = Math.abs(Math.sin((t - 0.12) * 2)), ice2 = new T.Color(notch > 0.51 ? "#7296c0" : "#334853");
        c.lerp(ice2, (notch > 0.51 ? 0.69 : 0.37) * (y2 < 0.42 ? 0.66 : 1));
      }
      const fleck = Math.sin(t * 8.5 + Math.cos(t * 17 + 0.4) * 0.69) + 0.62 * Math.sin(t * 16.7 + y2 * 15.2), long = Math.max(0, Math.cos(t - 0.47)), back = Math.max(0, Math.cos(t - 4.98));
      if (c.multiplyScalar((0.891 + 0.115 * long + 0.048 * fleck) * 0.97), y2 > 0.807 && r > 0.38) {
        const sheen = (0.65 * Math.pow(long, 19) + 0.43 * Math.pow(back, 9)) * (0.78 + 0.23 * Math.cos(t * 5.6));
        c.lerp(new T.Color("#83afa1"), sheen * (r > 0.48 ? 1 : 0.53));
      }
      if (y2 > 0.79 && r > 0.36) {
        const spread = 0.5 + 0.5 * Math.cos(t - 0.51);
        c.lerp(new T.Color("#557f7a"), 0.07 * spread * (r > 0.52 ? 0.4 : 1));
      }
      return c;
    };
    rings("steel", [
      [0.017, 0, "#202b31"],
      [0.019, 0.24, "#202a31", 8e-3],
      [0.165, 0.313, "#29373f", 0.014],
      [0.344, 0.368, "#26333c", 0.018],
      [0.564, 0.422, "#293c45", 0.012],
      [0.591, 0.443, "#243641", 9e-3],
      [0.653, 0.49, "#243742", 0.012],
      [0.714, 0.535, "#20313b", 0.017],
      [0.745, 0.547, "#121f2b", 0.015],
      [0.761, 0.557, "#172631", 0.019],
      [0.785, 0.56, "#263842", 0.016]
    ], burst ? [0, 1, 3, 4, 10] : [0, 1, 3, 4, 6, 10], N, shade), rings("steel", [
      [0.785, 0.56, "#233641", 0.016],
      [0.796, 0.564, "#364f58", 0.018],
      [0.807, 0.562, "#435f65", 0.018],
      [0.823, 0.548, "#587978", 0.018],
      [0.841, 0.53, "#537370", 0.015],
      [0.85, 0.498, "#456664", 0.015],
      [0.851, 0.469, "#365962", 0.013],
      [0.847, 0.441, "#284451", 0.013],
      [0.84, 0.413, "#294651", 0.011],
      [0.838, 0.375, "#2d4650", 0.01],
      [0.826, 0.351, "#304752", 0.01],
      [0.804, 0.338, "#25383f", 0.011],
      [0.778, 0.326, "#2f3032", 9e-3]
    ], burst ? [0, 2, 3, 5, 8, 12] : [0, 2, 4, 5, 8, 10, 12], N, shade);
    for (let j = 0; j < 4; j++) {
      let shield = function(hue, lo, hi, half, phase) {
        const outline = [[0.344, 0.368], [0.564, 0.422], [0.591, 0.443], [0.653, 0.49], [0.719, 0.535]], bound = (h) => {
          for (let j2 = 1; j2 < outline.length; j2++) if (h <= outline[j2][0]) {
            const [y2, r] = outline[j2 - 1], [Y, R] = outline[j2];
            return lerp(r, R, (h - y2) / (Y - y2));
          }
          return 0.535;
        }, allRows = [[lo, 0.75], [lo + 0.056, 0.91], [lo + 0.116, 1], [0.563, 1], [0.607, 0.995], [hi - 0.037, 0.935], [hi, 0.92]], rows = cheap(allRows, burst ? [0, 2, 4, 6] : [0, 2, 4, 6]), p = [], cc = [], indices = [], L = burst ? 4 : 3;
        for (let r = 0; r < rows.length; r++) {
          const [h, b] = rows[r];
          for (let i = 0; i < L; i++) {
            const f = i / (L - 1) * 2 - 1, t = phase + f * b * half, yy = h + (Math.abs(f) * 0.025 - 5e-3) * Math.sin(r * 0.83 + 0.72 + j) * k2, atLip = r === rows.length - 1, sideEdge = Math.abs(f) > 0.99, rad = bound(yy) + (atLip ? 6e-3 : sideEdge ? 0.012 : 0.022) + (atLip ? 1e-3 : 8e-3) * rand(j * 19 + r * 3);
            p.push(Math.cos(t) * rad, yy, Math.sin(t) * rad);
            const color = new T.Color(hue).multiplyScalar(0.859 + 0.053 * r + 0.094 * Math.sin(f * 2.4 + r * 1.4 + j));
            color.lerp(new T.Color("#a8c5df"), Math.max(0, 1 - Math.abs(f + 0.37) * 2.25) * (0.13 + 0.017 * r)), cc.push(color.r, color.g, color.b);
          }
        }
        for (let r = 0; r < rows.length - 1; r++) for (let i = 0; i < L - 1; i++) {
          const a2 = r * L + i, b = a2 + 1, c = a2 + L, d = c + 1;
          indices.push(a2, c, b, b, c, d);
        }
        const g = new T.BufferGeometry();
        g.setAttribute("position", new T.Float32BufferAttribute(p, 3)), g.setAttribute("color", new T.Float32BufferAttribute(cc, 3)), g.setIndex(indices), g.computeVertexNormals(), add("ice", "#ffffff", g, m, 0.101);
      };
      const theta = j * pi / 2 + 0.798, k2 = 0.96 + 0.11 * rand(j + 99), a = A(m, 0, 0, 0, 0, pi * 0.5 - (theta + 0.69));
      burst || shield(j % 3 === 0 ? "#6f9ed3" : j % 3 === 1 ? "#5782b4" : "#779fca", 0.368 + (rand(j + 51) - 0.5) * 0.041, 0.69, 0.672 * k2, theta);
    }
    const pinShape = [[-0.09, -0.101], [0.06, -0.114], [0.101, -0.042], [0.09, 0.093], [0.025, 0.146], [-0.066, 0.131], [-0.099, 0.064]], hinge = A(m, 0.018, 0, 0, 0, 2.27);
    !burst && !lever && prism("violet", "#636170", pinShape, 0.05, 0.018, A(hinge, 4e-3, 0.511, 0.452, 0.076, 0, -0.108), 0.128), !burst && !lever && prism("warm", "#80604a", [[-0.046, -0.068], [0.05, -0.072], [0.068, -0.022], [0.049, 0.064], [-0.015, 0.087], [-0.062, 0.056]], 0.038, 0.012, A(hinge, 8e-3, 0.515, 0.487, 0.068, 0.038, -0.144), 0.119);
    const skirt = [[-0.255, -0.357], [0.239, -0.367], [0.363, -0.186], [0.374, 0.201], [0.25, 0.361], [-0.196, 0.359], [-0.367, 0.213], [-0.367, -0.21]];
    course("violet", burst ? "#524f70" : "#45465f", cheap([[0.013, XZ(skirt, 0.96), "#aaadb3"], [0.122, XZ(skirt, 1.11), "#bec1ce"], [0.251, XZ(skirt, 1.07), "#d0cfd9"], [0.379, XZ(skirt, 1), "#e4e2ee"]], burst ? [0, 1, 3] : [0, 1, 2, 3]), m, 0.13), burst || prism("steel", "#263740", [[-0.229, -0.194], [0.239, -0.186], [0.217, 0.105], [0.075, 0.166], [-0.185, 0.154], [-0.252, 4e-3]], 0.096, 0.028, A(m, 0.123, 0.207, 0.381, -0.34, 0.38, 0.09), 0.115);
    const gemCenter = new T.Vector3(0.274, 0.362, 0.479).applyMatrix4(m).addScaledVector(new T.Vector3(0.092, 0.019, -0.071), k), gemFrame = new T.Quaternion().setFromEuler(new T.Euler(-0.822, 0.666, 0.047, "YXZ")), crownA = new T.Matrix4().compose(gemCenter, gemFrame, new T.Vector3(k, k, k));
    burst || prism("violet", "#443e59", [[-0.244, 0.04], [-0.081, 0.136], [0.083, 0.133], [0.247, 0.015], [0.148, -0.094], [-0.047, -0.125]], 0.093, 0.021, A(crownA, 0, -0.011, -0.029), 0.125);
    const jewel = [[-0.013, 0.14], [0.206, 0.017], [0.124, -0.035], [8e-3, -0.14], [-0.163, -0.056], [-0.22, 0.015]];
    {
      const lower = jewel.map(([x2, y2]) => [x2, y2, -0.031]), rim = jewel.map(([x2, y2], i) => [x2 * 0.923, y2 * 0.926, 0.022 + 5e-3 * Math.sin(i * 3.33)]), tip = [-7e-3, 7e-3, 0.036], inner = jewel.map(([x2, y2], i) => [x2 * 0.759 + 1e-3, y2 * 0.782 - 8e-3, 0.022 + 0.013 + 5e-3 * Math.cos(i * 1.73)]), p = [], co = [], base = ["#8cafd5", "#739dce", "#90b2d6", "#96b9d9", "#6d93bd", "#a1bee1"], edge = ["#aed2ff", "#94baff", "#9ccaff", "#c3e2fa", "#b8d8f1", "#95b9f2"], inside = ["#88b5fb", "#84aff0", "#91b9f5", "#b7dbff", "#a7cef8", "#91b8fb"], v = (point, c) => {
        p.push(...point), co.push(...new T.Color(c).toArray());
      };
      for (let i = 0; i < jewel.length; i++) {
        const k2 = (i + 1) % jewel.length;
        v(rim[k2], edge[k2]), v(rim[i], edge[i]), v(lower[i], base[i]), v(lower[k2], base[k2]), v(rim[k2], edge[k2]), v(lower[i], base[i]), v(tip, "#98bdff"), v(rim[k2], edge[k2]), v(rim[i], edge[i]), burst || (v([0, 0, -0.031], "#83a1c3"), v(lower[i], base[i]), v(lower[k2], base[k2]));
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(p, 3)), geo.setAttribute("color", new T.Float32BufferAttribute(co, 3)), geo.computeVertexNormals(), add("ice", "#ffffff", geo, A(crownA, 3e-3, 6e-3, 0.028, 0, 0, 8e-3, 1.102, 1.057, 1), 0.102);
    }
    rings("ember", [
      [0.778, 0.326, "#4c3531", 9e-3],
      [0.755, 0.323, "#70432e", 0.01],
      [0.716, 0.313, "#a75524", 0.01],
      [0.686, 0.301, "#bf5818", 0.01],
      [0.657, 0.281, "#e36e12", 0.013],
      [0.629, 0.251, "#ed7d08", 0.015],
      [0.6, 0.225, "#ff9705", 0.017],
      [0.577, 0.177, "#ffa407", 0.017],
      [0.555, 0.103, "#ffa909", 0.012],
      [0.548, 0, "#ff9b0b", 0]
    ], burst ? [0, 1, 4, 9] : [0, 1, 3, 6, 9], burst ? 12 : 18, (hex, t, y2, r) => {
      const col = new T.Color(hex), ramp = 0.5 + 0.5 * Math.cos(t - 0.96), streak = (0.89 + 0.1 * Math.sin(t * 5.3 + y2 * 16) + 0.106 * Math.sin(t * 15.2 + y2 * 4) + 0.075 * Math.cos(t * 24 - y2 * 7)) * Math.min(1, r * 8), stalk1 = Math.exp(-Math.pow(Math.sin((t - 3.87 + (y2 - 0.6) * 0.85) * 0.5) * 19.1, 2)), stalk2 = Math.exp(-Math.pow(Math.sin((t - 4.47 + (y2 - 0.62) * 0.32) * 0.5) * 20.7, 2)), flare1 = 1.04 - Math.min(0.77, Math.abs(y2 - 0.6) * 4.37), flare2 = 0.73 - Math.min(0.64, Math.abs(y2 - 0.634) * 3.19), plume = stalk1 * flare1 + stalk2 * flare2;
      return col.multiplyScalar(1.04 + 0.37 * streak * ramp - 0.12 * (1 - ramp) * Math.min(1, r * 4)), col.lerp(new T.Color("#ffba22"), Math.min(0.74, 1 * plume * (0.28 + (0.775 - y2) * 3.56) * Math.min(1, r * 4.4) + Math.max(0, (0.644 - y2) * 0.83))), col.g *= 0.846 * 1 * (burst ? 1 + 0.1665 : 1 + 0.054), col.b = (col.b + 6e-3) * (burst ? 1 - 0.162 : 1 - 0.0495), col.multiplyScalar(1), col;
    });
  }
  if (burst ? (cup(-0.713, 0.72, -0.221, 0.835, 0.041), cup(4e-3, 0.844, -0.657, 0.808, -0.089), cup(0.105, 0.839, 0.254, 0.815, 0.08)) : cup(-0.093, 0.935, -0.11, 1.197, 0.02), lever) {
    let wrapWood = function(profile) {
      const from = [], colors = [], face = ["#62432d", "#6a4831", "#8c6243", "#9b6e4d", "#aa7e5c", "#ad8662", "#af8864", "#a97d59", "#9c6e4f", "#92674b", "#7a5238", "#62412d"], back = "#4d362a", front = "#5b3f2c";
      function tri(points, tint, edge) {
        for (const [x, y, z] of points) {
          from.push(x, y, z);
          const col = new T.Color(tint).multiplyScalar(0.946 + 0.061 * Math.sin(x * 12.1 - y * 14.3) + 0.043 * Math.sin(z * 31.3 + x * 4.3));
          edge === 1 && (col.lerp(new T.Color("#987059"), 0.065 + Math.max(0, z * 0.4)), col.multiplyScalar(1 - 0.12240000000000001)), colors.push(...col.toArray());
        }
      }
      const pts = profile.map(([x, y], i) => [x, y + (i > 1 && i < 11 ? 0.014 : 0)]);
      for (let i = 0; i < pts.length; i++) {
        const k = (i + 1) % pts.length, [x, y] = pts[i], [X2, Y] = pts[k];
        tri([[x, y, -0.171], [X2, Y, -0.171], [X2, Y, 0.171]], face[i], 0), tri([[x, y, -0.171], [X2, Y, 0.171], [x, y, 0.171]], face[i], 0);
      }
      for (const zz of [-0.171, 0.171]) for (const f of T.ShapeUtils.triangulateShape(P(pts), [])) {
        const seq = f.map((i) => [...pts[i], zz]), [[x, y], [X2, Y], [u, v]] = seq;
        ((X2 - x) * (v - y) - (Y - y) * (u - x)) * zz < 0 && seq.reverse(), tri(seq, zz > 0 ? front : back, 1);
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(from, 3)), g.setAttribute("color", new T.Float32BufferAttribute(colors, 3)), g.computeVertexNormals(), add("wood", "#ffffff", g, w, 0.116);
    };
    const at = A(root, -0.252, 0, 0.734, 0, -0.136, 0, 1.02, 1, 0.965), foundation = [[-0.434, -0.222], [0.335, -0.244], [0.432, -0.122], [0.416, 0.157], [0.281, 0.245], [-0.368, 0.245], [-0.462, 0.127], [-0.463, -0.139]];
    course("stone", "#83758a", [[6e-3, XZ(foundation, 0.97), "#aaa5b5"], [0.043, foundation, "#a3abb4"], [0.085, XZ(foundation, 1.015), "#d9cdd1"], [0.109, XZ(foundation, 0.975), "#f8e5e2"]], at, 0.144);
    const wedge = [[-0.29, -0.086], [0.295, -0.093], [0.277, 3e-3], [0.232, 0.061], [0.177, 0.118], [0.087, 0.162], [-0.022, 0.186], [-0.134, 0.173], [-0.196, 0.146], [-0.26, 0.098], [-0.298, 0.043], [-0.312, -0.014]], w = A(at, -5e-3, 0.192, -0.023, 0, -0.064, -0.052, 0.985, 0.894, 1);
    wrapWood(wedge);
    const grip = A(at, burst ? 0.094 : -0.123, burst ? 0.277 : 0.33, burst ? 0.154 : 0.112, burst ? -1.162 : 0.132, 0, burst ? -0.779 : 0.762);
    add("ice", "#429bd9", new T.CylinderGeometry(0.054, 0.064, 0.544, 6), A(grip, 0, burst ? 0.179 : 0.268, 0, 0, 0, 0, 1, burst ? 0.78 : 1, 1), 0.081), add("ice", "#63baf2", new T.CylinderGeometry(0.07, 0.082, 0.105, 6), A(grip, 0, burst ? 0.397 : 0.547, 0), 0.092);
  }
  return pack(T, bin);
}
function pack(T, bin) {
  const p = [], n = [], c = [], s = [], indices = [], map = /* @__PURE__ */ new Map();
  for (const [id, [pp, nn, cc]] of bin) {
    const [rough, metal] = family[id], r = Math.round(255 * rough), m = Math.round(255 * metal), amber = id === "ember" ? 255 : 0;
    for (let i = 0; i < pp.length; i += 9) {
      const u = [pp[i + 3] - pp[i], Math.max(0, pp[i + 4]) - Math.max(0, pp[i + 1]), pp[i + 5] - pp[i + 2]], v = [pp[i + 6] - pp[i], Math.max(0, pp[i + 7]) - Math.max(0, pp[i + 1]), pp[i + 8] - pp[i + 2]];
      if (!(Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) < 1e-9))
        for (let j = i; j < i + 9; j += 3) {
          const a = [pp[j], Math.max(0, pp[j + 1]), pp[j + 2]].map(Math.fround), b = nn.slice(j, j + 3).map(Math.fround), rgb = cc.slice(j, j + 3).map((k) => Math.min(65535, Math.max(0, Math.round(k * 65535 / 1.5)))), key = [...a, ...b, ...rgb, r, m, amber].join(",");
          let ix = map.get(key);
          ix === void 0 && (ix = p.length / 3, map.set(key, ix), p.push(...a), n.push(...b), c.push(...rgb), s.push(r, m, amber)), indices.push(ix);
        }
    }
  }
  const geo = new T.BufferGeometry();
  return geo.name = "Mortar 13 Far / display", geo.setAttribute("position", new T.Float32BufferAttribute(p, 3)), geo.setAttribute("normal", new T.Float32BufferAttribute(n, 3)), geo.setAttribute("color", new T.Uint16BufferAttribute(c, 3, !0)), geo.setAttribute("mortarFarSurface", new T.Uint8BufferAttribute(s, 3, !0)), geo.setIndex(indices), geo.computeBoundingBox(), geo.computeBoundingSphere(), geo;
}
function model(T, mode) {
  if (!Object.hasOwn(MORTAR13_FAR_MODES, mode)) throw new RangeError("Unsupported Mortar 13 FAR appearance: " + mode);
  let pool = pools.get(T);
  if (!pool) {
    const material = new T.MeshStandardMaterial({ name: "Mortar 13 Far / painted vertex surface", vertexColors: !0, roughness: 1, metalness: 1 });
    material.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute vec3 mortarFarSurface; varying vec3 mFar;`).replace("#include <color_vertex>", `#include <color_vertex>
vColor.rgb *= 1.5;`).replace("#include <begin_vertex>", `#include <begin_vertex>
mFar = mortarFarSurface;`), s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 mFar;`).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
roughnessFactor *= mFar.x;`).replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
metalnessFactor *= mFar.y;`).replace("#include <opaque_fragment>", `outgoingLight = mix(outgoingLight, diffuseColor.rgb, mFar.z);
#include <opaque_fragment>`);
    }, material.customProgramCacheKey = () => "wbl-m13-far-painted-v1", pool = { material, geometries: /* @__PURE__ */ new Map() }, pools.set(T, pool);
  }
  return pool.geometries.has(mode) || pool.geometries.set(mode, parts(T, mode)), { geometry: pool.geometries.get(mode), material: pool.material };
}
function tag(mesh, { shadows = !0, castShadow = shadows, receiveShadow = shadows } = {}) {
  return mesh.name = "Mortar 13 Far / " + (mesh.isInstancedMesh ? "instanced" : "display"), mesh.castShadow = !!castShadow, mesh.receiveShadow = !!receiveShadow, mesh;
}
function group(T, mode, batched) {
  const g = new T.Group();
  return g.name = "Mortar \xB7 13 / far", g.userData = { ...mortar13FarSpec, mode, detail: !1, batched, ownsGeometry: !1 }, g;
}
function createMortar13Far(T, { mode = "normal", ...options } = {}) {
  const g = group(T, mode, !1);
  return g.setMode = (next) => {
    const { geometry, material } = model(T, next);
    return g.clear(), g.userData.mode = next, g.add(tag(new T.Mesh(geometry, material), options)), g;
  }, g.setMode(mode);
}
function assertMatrix(T, m) {
  if (!m?.isMatrix4 || m.elements.some((e) => !Number.isFinite(e)) || !(m.determinant() > 0)) throw new TypeError("Pass a finite, positive determinant Matrix4.");
  return m;
}
function instanceMortar13Far(T, matrices, { mode = "normal", ...options } = {}) {
  const g = group(T, mode, !0);
  if (!Object.hasOwn(MORTAR13_FAR_MODES, mode)) throw new RangeError("Unsupported Mortar 13 FAR appearance: " + mode);
  if (!matrices.length) return g;
  const { geometry, material } = model(T, mode), batch = tag(new T.InstancedMesh(geometry, material, matrices.length), options);
  return matrices.forEach((m, i) => batch.setMatrixAt(i, assertMatrix(T, m))), batch.instanceMatrix.needsUpdate = !0, batch.computeBoundingBox(), batch.computeBoundingSphere(), g.add(batch), g;
}
function mergePlaced(T, items, options) {
  const templates = items.map(({ mode, matrix }) => ({ ...model(T, mode), matrix })), pos = [], nor = [], col = [], surface = [], idx = [], matrix3 = new T.Matrix3(), v = new T.Vector3();
  let offset = 0;
  for (const { geometry: g, matrix } of templates) {
    const { position, normal, color, mortarFarSurface } = g.attributes;
    matrix3.getNormalMatrix(matrix);
    for (let i = 0; i < position.count; i++) {
      pos.push(...v.fromBufferAttribute(position, i).applyMatrix4(matrix)), nor.push(...v.fromBufferAttribute(normal, i).applyNormalMatrix(matrix3));
      for (let k = 0; k < 3; k++)
        col.push(color.array[i * 3 + k]), surface.push(mortarFarSurface.array[i * 3 + k]);
    }
    for (const i of g.index.array) idx.push(i + offset);
    offset += position.count;
  }
  const geometry = new T.BufferGeometry();
  return geometry.setAttribute("position", new T.Float32BufferAttribute(pos, 3)), geometry.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)), geometry.setAttribute("color", new T.Uint16BufferAttribute(col, 3, !0)), geometry.setAttribute("mortarFarSurface", new T.Uint8BufferAttribute(surface, 3, !0)), geometry.setIndex(idx), geometry.computeBoundingBox(), geometry.computeBoundingSphere(), tag(new T.Mesh(geometry, templates[0].material), options);
}
function batchMortar13Far(T, placements, options = {}) {
  const mode = options.mode ?? "normal", g = group(T, mode, !0), sets = /* @__PURE__ */ new Map(), items = [];
  for (const p of placements) {
    const k = p?.mode ?? mode, matrix = assertMatrix(T, p?.isMatrix4 ? p : p?.matrix);
    if (!Object.hasOwn(MORTAR13_FAR_MODES, k)) throw new RangeError("Unsupported Mortar 13 FAR appearance: " + k);
    sets.has(k) || sets.set(k, []), sets.get(k).push(matrix), items.push({ matrix, mode: k });
  }
  if (sets.size > 1 && (g.userData.mode = "mixed", options.compact))
    return g.add(mergePlaced(T, items, options)), g.userData.ownsGeometry = !0, g;
  for (const [k, ms] of sets) {
    const bin = instanceMortar13Far(T, ms, { ...options, mode: k });
    g.add(...bin.children.slice());
  }
  return g;
}
function removeMortar13Far(g) {
  g.removeFromParent(), g.traverse((o) => {
    o.isInstancedMesh && o.dispose(), o.isMesh && g.userData.ownsGeometry && o.geometry.dispose();
  }), g.clear(), g.userData.ownsGeometry = !1;
}
var shipping_source_default = createMortar13Far;
export {
  MORTAR13_FAR_MODES,
  batchMortar13Far,
  createMortar13Far,
  shipping_source_default as default,
  instanceMortar13Far,
  mortar13FarSpec,
  removeMortar13Far
};
