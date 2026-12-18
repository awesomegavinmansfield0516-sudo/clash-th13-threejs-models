// War Base Lab — Cannon 19 Far. Static, nonfunctional fantasy display geometry.
// Original geometry and pigment authored in code. No loaded meshes, maps or v1 import.
// Standard is the default. The two original geared looks remain static compatibility modes.
const cannon19FarSpec = Object.freeze({ id: "cannon-19-far", level: 19, townHall: 13, placements: 7, height: 1.9761431217193604, unitsPerTile: 1, farOnly: true, footprint: Object.freeze([3, 3]), front: "+Z", frontYaw: 0, origin: Object.freeze([0, 0, 0]) }), CANNON19_FAR_MODES = Object.freeze({ normal: "Standard", "geared-up-normal": "Geared \xB7 standard", "geared-up-burst": "Geared \xB7 burst" }), pools = /* @__PURE__ */ new WeakMap(), family = {
  stone: [0.87, 0.028],
  steel: [0.73, 0.11],
  warm: [0.59, 0.097],
  violet: [0.81, 0.055],
  ice: [0.58, 0.036],
  wood: [0.87, 0]
}, rand = (i) => {
  const r = Math.sin(i * 59.113 + 13.389) * 43758.5453;
  return r - Math.floor(r);
}, lerp = (x, y, t) => x + (y - x) * t;
function frac(x) {
  return x - Math.floor(x);
}
function paintHash(x, y, z) {
  const a = frac(x * 0.3183099 + 0.33) * 17, b = frac(y * 0.3183099 + 0.17) * 17, c = frac(z * 0.3183099 + 0.48) * 17;
  return frac(a * b * c * (a + b + c));
}
function paintNoise(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z);
  let a = frac(x), b = frac(y), c = frac(z);
  a = a * a * (3 - 2 * a), b = b * b * (3 - 2 * b), c = c * c * (3 - 2 * c);
  const plane = (k0) => lerp(lerp(paintHash(i, j, k0), paintHash(i + 1, j, k0), a), lerp(paintHash(i, j + 1, k0), paintHash(i + 1, j + 1, k0), a), b);
  return lerp(plane(k), plane(k + 1), c);
}
function parts(T, which) {
  const bin = /* @__PURE__ */ new Map(), C = new T.Color(), X = new T.Color(), P = (a) => a.map((x) => new T.Vector2(...x)), matrix = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz)), A = (m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => m.clone().multiply(matrix(x, y, z, rx, ry, rz, sx, sy, sz)), root2 = new T.Matrix4();
  function add(id, color, g, m = root2, wear = 0.07) {
    g.applyMatrix4(m);
    const h = g.index ? g.toNonIndexed() : g, pos = h.attributes.position.array, n = h.attributes.normal.array, colors = h.attributes.color?.array;
    let b = bin.get(id);
    b || (b = [[], [], []], bin.set(id, b)), C.set(color);
    for (let i = 0; i < pos.length; i += 3) {
      const x = pos[i], y = pos[i + 1], z = pos[i + 2], ny = n[i + 1], flecks = (Math.sin(x * 18.3 + y * 12.81 + z * 8.29) + 0.36 * Math.sin(x * 63.1 + z * 28.15)) * wear, ao = Math.max(0, 0.29 - y) * (id === "ice" ? 0.04 : 0.25);
      X.copy(C).multiplyScalar(0.9 + 0.076 * ny + Math.min(0.058, y * 0.081) + flecks - ao);
      const pigmentStrength = { stone: 0.147, steel: 0.099, warm: 0.092, violet: 0.078, ice: 0.094, wood: 0.167 }[id], units = id === "wood" ? [6.65, 2.45, 10.15] : [7.35, 7.7, 7], board = paintNoise(x * units[0], y * units[1], z * units[2]) - 0.5;
      X.multiplyScalar(1 + pigmentStrength * 0.76 * board), colors && (X.r *= colors[i], X.g *= colors[i + 1], X.b *= colors[i + 2]), b[0].push(x, y, z), b[1].push(n[i], ny, n[i + 2]), b[2].push(X.r, X.g, X.b);
    }
    h !== g && h.dispose(), g.dispose();
  }
  function prism(id, c, p, d, b, m = root2, wear = 0.06) {
    const bevel = b >= 0.029 ? b : 0, geo = new T.ExtrudeGeometry(new T.Shape(P(p)), { depth: d + 2 * (b - bevel), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, steps: 1, curveSegments: 6 }).translate(0, 0, -(d + 2 * (b - bevel)) / 2);
    add(id, c, geo, m, wear);
  }
  const cham = (w, d, a) => [[-w / 2 + a, -d / 2], [w / 2 - a, -d / 2], [w / 2, -d / 2 + a], [w / 2, d / 2 - a], [w / 2 - a, d / 2], [-w / 2 + a, d / 2], [-w / 2, d / 2 - a], [-w / 2, -d / 2 + a]];
  function box(id, c, w, h, d, b, m = root2, wear = 0.06) {
    b > 0 ? prism(id, c, [[-w / 2 + b, -h / 2 + b], [w / 2 - b, -h / 2 + b], [w / 2 - b, h / 2 - b], [-w / 2 + b, h / 2 - b]], d - 2 * b, b, m, wear) : add(id, c, new T.BoxGeometry(w, h, d), m, wear);
  }
  function plate(id, c, w, d, h, b, m = root2, wear = 0.06) {
    prism(id, c, cham(w - 2 * b, d - 2 * b, Math.min(w, d) * 0.135), h - 2 * b, b, A(m, 0, 0, 0, -Math.PI / 2), wear);
  }
  function course(id, base, levels, m = root2, wear = 0.065, { bottom = true, top = true } = {}) {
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
      if (j === 0 ? !bottom : !top) continue;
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
  function axial(id, c, rings, m, N = 12, phase = Math.PI / 12, wear = 0.055, facets = true) {
    const out = [], colors = [], vec = (ring, j) => {
      const [z, r, sy = 1] = ring, t = phase + j * 2 * Math.PI / N;
      return [r * Math.cos(t), r * Math.sin(t) * sy, z];
    }, exp = (p, idx, j) => {
      const f = facets ? 1 + ((idx * 3 + j * 2) % 9 - 4) * (id === "steel" ? 0.025 : 0.016) : 1, cv = new T.Color(rings[j][3] ?? "#ffffff").multiplyScalar(f);
      out.push(...p), colors.push(cv.r, cv.g, cv.b);
    };
    for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < N; i++) {
      const a = vec(rings[k], i), b = vec(rings[k], i + 1), c2 = vec(rings[k + 1], i + 1), d = vec(rings[k + 1], i);
      exp(a, i, k), exp(b, i, k), exp(d, i, k + 1), exp(b, i, k), exp(c2, i, k + 1), exp(d, i, k + 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(out, 3)), g.setAttribute("color", new T.Float32BufferAttribute(colors, 3)), g.computeVertexNormals(), add(id, c, g, m, wear);
  }
  const stone = "#2d414b", iron = "#253840", ice = "#9bd9ff", gold = "#ecc04b", violet = "#6f406b", shift = (p, f, dx = 0, dz = 0) => p.map(([x, z]) => [x * f + dx, z * f + dz]);
  plate("stone", "#263741", 2.775, 2.741, 0.128, 0.035, A(root2, 0, 0.074, 0)), plate("stone", "#24586a", 2.213, 2.193, 0.152, 0.052, A(root2, 0, 0.181, 0)), plate("stone", "#236b81", 2.174, 2.163, 0.047, 0.015, A(root2, 0, 0.27, 0));
  for (let i = 0; i < 4; i++) {
    const z = i < 2 ? 1 : -1, x = i % 2 === 0 ? -1 : 1, yaw = Math.atan2(x, z), m = A(root2, x * 0.947, 0, z * 0.947, 0, yaw), p = [[-0.234, -0.446], [0.222, -0.431], [0.37, -0.207], [0.432, 0.086], [0.234, 0.412], [-0.235, 0.416], [-0.429, 0.105], [-0.382, -0.235]];
    course("stone", stone, [[0.013, shift(p, 1.02), "#b2b6c3"], [0.11, shift(p, 1.05), "#bdc9ce"], [0.401, shift(p, 0.86), "#ffffff"], [0.467, shift(p, 0.74, 0, -0.036), "#dbe2ec"]], m, 0.105);
    const jewel = [[-0.318, -0.142], [-0.212, -0.323], [0.046, -0.386], [0.253, -0.314], [0.337, -0.128], [0.162, 0.079], [-0.089, 0.108], [-0.28, 0.012]], slope = A(m);
    slope.multiply(new T.Matrix4().set(1, 0, 0, 0, 0, 1, -0.201, 0, 0, 0, 1, 0, 0, 0, 0, 1)), course("ice", ice, [[0.397, shift(jewel, 1.038), "#6c9ad4"], [0.453, jewel, "#9bcaf1"], [0.479, shift(jewel, 0.906, 0, 3e-3), "#d2eeff"], [0.487, shift(jewel, 0.873, 8e-3, 7e-3), "#e4f7ff"]], slope, 0.107, { bottom: false }), prism("violet", "#55516a", [[-0.278, -0.132], [0.269, -0.134], [0.219, 0.14], [0.126, 0.192], [-0.151, 0.181], [-0.229, 0.125]], 0.069, 0.021, A(m, 0, 0.213, 0.4, -0.47), 0.07);
    const rid = [[-0.112, -0.077], [0.113, -0.075], [0.127, 0.071], [0.054, 0.109], [-0.122, 0.1]], pin = A(m, 4e-3, 0.233, 0.451, -0.47, 0, 0.025), face = [[0, -7e-3, 0.097], [-0.115, -0.067, 0.029], [0.116, -0.07, 0.029], [0.102, 0.09, 0.029], [-0.12, 0.087, 0.029]], g = new T.BufferGeometry(), v = [], cols = [];
    [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1], [4, 3, 2], [4, 2, 1]].forEach((f, i2) => f.forEach((j) => {
      v.push(...face[j]);
      const c = new T.Color(["#677981", "#4d646c", "#b4bebf", "#7c8e8e", "#273d44", "#293a42"][i2]);
      cols.push(c.r, c.g, c.b);
    })), g.setAttribute("position", new T.Float32BufferAttribute(v, 3)), g.setAttribute("color", new T.Float32BufferAttribute(cols, 3)), g.computeVertexNormals(), add("stone", "#31515a", g, pin, 0.061);
  }
  for (let i = 0; i < 4; i++) {
    const face = A(root2, 0, 0, 0, 0, i * Math.PI / 2);
    for (let j = 0; j < 2; j++) {
      const m = A(face, j === 0 ? -0.305 : 0.309, j === 0 ? 0.21 : 0.198, 1.1, -0.195, 0, j === 0 ? -0.046 : 0.068, j === 0 ? 0.94 : 1, j === 0 ? 1.09 : 0.94, 1);
      prism("warm", j === 0 ? "#d1a337" : "#c39429", [[-0.257, -0.14], [0.257, -0.135], [0.26, 0.099], [0.163, 0.171], [-0.171, 0.153], [-0.272, 0.068]], 0.312, 0.042, m, 0.06), box("warm", "#e8b94b", 0.316, 0.055, 0.245, 0.013, A(m, 0.018, 0.151, 0.019, -0.05, 0, -0.023), 0.079);
    }
    const ridge = new T.ConeGeometry(0.148, 0.19, 4, 1).rotateY(Math.PI / 4);
    add("warm", "#e5b74f", ridge, A(face, -0.024, 0.332, 1.288, 1.033, 0.03, 0.08, 1.05, 1, 0.88), 0.08);
  }
  const pbase = A(root2, 0.079, 0, -0.13), pivot = [[-0.474, -0.671], [0.416, -0.665], [0.627, -0.359], [0.522, 0.531], [0.363, 0.676], [-0.35, 0.663], [-0.64, 0.389], [-0.637, -0.361]];
  course("steel", "#28383f", [[0.268, shift(pivot, 0.924), "#b4b4bc"], [0.335, pivot, "#c3c9cd"], [0.52, shift(pivot, 0.944, 0, -0.032), "#e0e0e8"], [0.721, shift(pivot, 0.76, 0, -0.06), "#d5dbe3"]], pbase, 0.09, { bottom: false, top: false }), prism("violet", "#45475b", [[-0.292, -0.101], [0.262, -0.102], [0.328, 0.071], [0.272, 0.142], [-0.187, 0.133], [-0.327, 0.037]], 0.073, 0.019, A(pbase, -0.493, 0.477, 0.129, -0.3, -Math.PI / 2), 0.07);
  const twin = which === "geared-up-burst", barrel = (x, y, z, scale) => {
    const m = A(root2, x, y, z, -0.142, 0, 0, scale * 1.13, scale * 1.13, scale * 1.17), N = 10, a = Math.PI / N;
    m.multiply(new T.Matrix4().set(1, 0, 0, 0, 0, 1, -0.306, 0, 0, 0, 1, 0, 0, 0, 0, 1)), axial("steel", iron, [[-1.002, 0], [-0.985, 0.285], [-0.775, 0.458], [-0.379, 0.474], [-0.258, 0.44], [0.253, 0.401], [0.418, 0.402], [0.48, 0.34], [0.492, 0]], m, N, a, 0.075), axial("violet", "#684565", [[-0.246, 0.409], [-0.213, 0.46], [-0.146, 0.442], [-0.139, 0.385]], m, N, a, 0.048), axial("steel", "#2a3e45", [[-0.121, 0.408], [-0.095, 0.441], [0.065, 0.427], [0.126, 0.415]], m, N, a, 0.067), axial("violet", "#524d66", [[0.284, 0.38], [0.29, 0.433], [0.366, 0.447], [0.474, 0.456], [0.499, 0.423], [0.495, 0.35]], m, N, a, 0.068);
    const front = A(m, 0, 0, 0.582).multiply(matrix(0, 0, 0, -0.091, 0, 0, 1.051, 1.049, 1)).multiply(matrix(0, 0, -0.582));
    axial("warm", gold, [[0.348, 0.417, 1, "#aeb4be"], [0.408, 0.539, 1, "#ead3a7"], [0.601, 0.535, 1, "#ffffff"], [0.7, 0.461, 1, "#f1e3c7"], [0.73, 0.413, 1, "#cebba1"], [0.741, 0.356, 1, "#b1a193"]], front, N, a, 0.072), axial("violet", violet, [[0.709, 0.394, 1, "#b4afbf"], [0.754, 0.39], [0.792, 0.354], [0.812, 0.299], [0.819, 0.282], [0.78, 0.266]], front, N, a, 0.053), axial("ice", "#c4dcf6", [[0.782, 0.287, 1, "#8298c2"], [0.801, 0.307, 1, "#a3b7d9"], [0.85, 0.288, 1, "#eff7ff"], [0.85, 0.263, 1, "#bad9f9"]], front, 14, a, 0.032, false);
    {
      const rings = [[0.839, 0.276], [0.829, 0.248], [0.835, 0.138], [0.839, 0]], L = 12, v = [], co = [], idx = [];
      for (let j = 0; j < rings.length; j++) for (let i = 0; i < L; i++) {
        const a2 = i / L * Math.PI * 2, x2 = Math.cos(a2) * rings[j][1], y2 = Math.sin(a2) * rings[j][1], z2 = rings[j][0] + (1 - (x2 * x2 + y2 * y2) * 9.2) * 4e-3;
        v.push(x2, y2, z2);
        const top = (y2 + 0.275) / 0.55, glint = Math.max(0, 1 - Math.hypot(x2 + 0.073, y2 + 0.098) * 2.51), r = rings[j][1] / 0.276, topTint = new T.Color("#3466b2"), blue = new T.Color("#54afe9");
        topTint.lerp(blue, Math.max(0.1, 0.52 + glint * 0.26 - top * 0.54 + (1 - r) * 0.26)), topTint.lerp(new T.Color("#9eeaff"), Math.min(0.92, glint * 0.61 + (1 - r) * 0.71)), topTint.multiplyScalar(1.018 + glint * 0.224), co.push(topTint.r, topTint.g, topTint.b);
      }
      for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < L; i++) {
        const k = (i + 1) % L, a2 = j * L + i, b = j * L + k, d = (j + 1) * L + i, e = (j + 1) * L + k;
        idx.push(a2, b, d), j < rings.length - 2 && idx.push(b, e, d);
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(v, 3)), g.setAttribute("color", new T.Float32BufferAttribute(co, 3)), g.setIndex(idx), g.computeVertexNormals(), add("ice", "#ffffff", g, front, 0.023);
    }
    axial("ice", "#6ab3e7", [[-0.979, 0.037], [-0.964, 0.288], [-0.771, 0.436], [-0.691, 0.421]], m, N, a, 0.082);
    const armor = [[-0.197, -0.353], [-0.263, -0.221], [-0.223, 0.108], [-0.177, 0.239], [0.165, 0.234], [0.231, 0.094], [0.247, -0.223], [0.151, -0.344]], shell = [[-0.185, -0.322], [-0.224, -0.192], [-0.207, 0.147], [-0.146, 0.234], [-0.057, 0.177], [0.149, 0.25], [0.215, 0.101], [0.217, -0.204], [0.145, -0.313]];
    for (let j = 0; j < 5; j++) {
      const turn = (j - 2) * Math.PI * 0.34, k = A(m, 0, 0, 0, 0, 0, turn);
      if (prism("violet", "#625a73", armor, 0.109, 0.024, A(k, 0, 0.4, -0.656, -Math.PI / 2, 0, 0, 1, j % 2 ? 0.79 : 1, 1), 0.06), prism("warm", j % 2 ? "#c99c2d" : "#dbae3c", shell, 0.078, 0.028, A(k, 0.01, 0.479, -0.66, -Math.PI / 2, 0, (rand(j + 24) - 0.5) * 0.081, j % 2 ? 0.977 : 1, j % 2 ? 0.82 : 1, 1), 0.069), j % 2 === 0) {
        const p = j === 2 ? [[-0.194, -0.189], [-0.081, -0.248], [0.109, -0.242], [0.187, -0.101], [0.143, 0.079], [0.064, 0.14], [-0.132, 0.103], [-0.194, 0.024]] : [[-0.181, -0.212], [-0.069, -0.251], [0.105, -0.228], [0.162, -0.087], [0.13, 0.096], [0.029, 0.123], [-0.124, 0.084], [-0.157, -0.017]], seat = j === 4 ? A(m, 0, 0, 0, 0, 0, 1.845) : k, jm = A(
          seat,
          j === 4 ? 0.01 : j === 2 ? 0.104 : 0,
          j === 4 ? 0.647 : 0.548,
          j === 4 ? -0.781 : j === 2 ? -0.721 : -0.764,
          -Math.PI / 2,
          0,
          j === 2 ? 0.017 : -0.052,
          j === 0 ? 0.78 : j === 2 ? 0.92 : 1,
          j === 4 ? 0.88 : 1,
          1
        );
        if (j !== 2) prism("ice", j === 4 ? "#73b8ed" : "#67a6dc", p, 0.071, 0.034, jm, 0.105);
        else {
          const arr = [], col = [], outer = p.map(([x2, y2], i) => [x2, y2, 8e-3 + rand(i + 49) * 0.014]), high = p.map(([x2, y2], i) => [x2 * 0.82 + 5e-3, y2 * 0.84 - 7e-3, 0.045 + 0.09 * (y2 + 0.17) + (i === 3 ? 9e-3 : 0)]), tip = [-0.042, 0.046, 0.092], rgb = (hex) => new T.Color(hex).toArray(), bot = ["#5a90bc", "#5b92c2", "#63a4d3"], lit = ["#86c8fa", "#99d7fc", "#84b9eb", "#75b8ef", "#75bfee", "#a1d8fe", "#aee6ff", "#91d7ff"], push = (p2, c) => {
            arr.push(...p2), col.push(...rgb(c));
          };
          for (let i = 0; i < p.length; i++) {
            const k2 = (i + 1) % p.length;
            push(outer[i], bot[i % 3]), push(outer[k2], bot[k2 % 3]), push(high[i], lit[i]), push(outer[k2], bot[k2 % 3]), push(high[k2], lit[k2]), push(high[i], lit[i]), push(high[i], lit[i]), push(high[k2], lit[k2]), push(tip, "#a7e5ff");
          }
          for (const f of T.ShapeUtils.triangulateShape(P(p), [])) for (const k2 of f.reverse()) push(outer[k2], bot[k2 % 3]);
          const g = new T.BufferGeometry();
          g.setAttribute("position", new T.Float32BufferAttribute(arr, 3)), g.setAttribute("color", new T.Float32BufferAttribute(col, 3)), g.computeVertexNormals(), add("ice", "#ffffff", g, jm, 0.086);
        }
      } else {
        const pts = [[0, 0.021, 0.102], [-0.1, 0.015, -0.088], [0.111, 0.015, -0.085], [0, 0.125, -0.043]], buf = [], pts0 = pts.map((p) => new T.Vector3(...p)), center = pts0.reduce((a2, p) => a2.add(p), new T.Vector3()).multiplyScalar(0.25);
        for (const f of [[0, 3, 2], [0, 1, 3], [3, 1, 2], [0, 2, 1]]) {
          const [a2, b, c] = f.map((i) => pts0[i]);
          new T.Vector3().subVectors(b, a2).cross(new T.Vector3().subVectors(c, a2)).dot(new T.Vector3().subVectors(a2, center)) < 0 && f.reverse();
          for (const t of f) buf.push(...pts[t]);
        }
        const g = new T.BufferGeometry();
        g.setAttribute("position", new T.Float32BufferAttribute(buf, 3)), g.computeVertexNormals(), add("warm", "#ffd05a", g, A(k, 6e-3, 0.561, -0.641, 0, 0.14, 0, 1.09, 0.94, 1.12), 0.045);
      }
    }
    {
      const brace = [[-0.212, -0.035], [-0.123, -0.064], [0.14, -0.034], [0.198, 6e-3], [0.132, 0.041], [-0.181, 0.032]], k = A(m, 0, 0, 0, 0, 0, 2.08);
      prism("warm", "#ae913d", brace, 0.029, 0.011, A(k, -0.016, 0.483, -0.419, 0, Math.PI / 2, -0.114), 0.063);
    }
  };
  if (twin) {
    const bridge = A(root2, 0, 0.537, -0.038);
    plate("steel", "#3b4256", 2.105, 1.217, 0.196, 0.045, bridge), barrel(-0.55, 1.054, 0.043, 0.962), barrel(0.626, 1.078, 0.151, 0.96);
    const link = A(root2, 0.035, 0.955, 0.683, -0.068, -0.129, 0.022, 1, 0.9, 1);
    prism("warm", "#d3a53a", [[-0.195, -0.191], [-0.174, 0.055], [-0.111, 0.112], [0.068, 0.083], [0.153, 0.127], [0.198, 6e-3], [0.182, -0.187], [0.071, -0.219], [-0.093, -0.222]], 0.377, 0.049, link, 0.08), prism("warm", "#e3b743", [[-0.139, -0.107], [-0.142, 3e-3], [-0.079, 0.071], [0.056, 0.045], [0.141, 0.101], [0.151, 0.021], [0.125, -0.11], [-0.011, -0.15]], 0.069, 0.026, A(link, 0, 0.013, 0.19), 0.077);
  } else barrel(0.112, 1.095, 0.071, 1.035);
  if (which !== "normal") {
    const m = A(root2, -1.71, 0, -0.735, 0, -0.57, 0, 1.15, 1, 1.13);
    plate("violet", "#5a586e", 0.379, 0.489, 0.088, 0.028, A(root2, -1.442, 0.067, -0.711, 0, -0.347, 0.027)), prism("violet", "#736d84", cham(0.455, 0.551, 0.099), 0.077, 0.023, A(m, 0, 0.073, 0, -Math.PI / 2));
    const half = [];
    for (let j2 = 0; j2 <= 9; j2++) {
      const a = Math.PI * j2 / 9;
      half.push([Math.cos(a) * 0.24, Math.sin(a) * 0.231]);
    }
    prism("wood", "#875637", half, 0.284, 0.026, A(m, 0, 0.099, 0, 0, Math.PI * 0.5));
    const lids = [];
    for (let j2 = 0; j2 <= 9; j2++) {
      const a = Math.PI * j2 / 9;
      lids.push([Math.cos(a) * 0.19, Math.sin(a) * 0.185]);
    }
    prism("wood", "#603d2e", lids, 0.305, 0.025, A(m, 0, 0.104, 0, 0, Math.PI * 0.5), 0.096);
    const d = which === "geared-up-normal" ? new T.Vector3(-0.226, 0.939, -0.252) : new T.Vector3(0.695, 0.121, 0.708), head = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()), h = new T.Matrix4().compose(new T.Vector3(-1.737, 0.299, -0.761), head, new T.Vector3(1, which === "geared-up-normal" ? 2.04 : 1.22, 1)), c = new T.CylinderGeometry(0.047, 0.041, 0.365, 7).translate(0, 0.173, 0);
    add("steel", "#286eaf", c, h, 0.059);
    const j = new T.CylinderGeometry(0.073, 0.067, 0.137, 7).translate(0, 0.386, 0);
    add("ice", "#409fe3", j, h, 0.069), add("ice", "#459edb", new T.IcosahedronGeometry(0.077, 0), A(h, 0, 0.463, 0, 0, 0, 0, 1.03, 0.59, 1.03), 0.062);
  }
  return pack(T, bin);
}
function pack(T, bin) {
  const p = [], n = [], c = [], s = [], indices = [], lookup = /* @__PURE__ */ new Map();
  for (const [familyName, [pp, nn, cc]] of bin) {
    const [rough, metal] = family[familyName], rq = Math.round(rough * 65535), mq = Math.round(metal * 65535);
    for (let j = 0; j < pp.length; j += 9) {
      const ux = pp[j + 3] - pp[j], uy = Math.max(0, pp[j + 4]) - Math.max(0, pp[j + 1]), uz = pp[j + 5] - pp[j + 2], vx = pp[j + 6] - pp[j], vy = Math.max(0, pp[j + 7]) - Math.max(0, pp[j + 1]), vz = pp[j + 8] - pp[j + 2], ax = uy * vz - uz * vy, ay = uz * vx - ux * vz, az = ux * vy - uy * vx;
      if (!(ax * ax + ay * ay + az * az < 1e-16))
        for (let k = j; k < j + 9; k += 3) {
          const pos = [pp[k], Math.max(0, pp[k + 1]), pp[k + 2]].map(Math.fround), nor = nn.slice(k, k + 3).map(Math.fround), rgb = cc.slice(k, k + 3).map((x) => Math.max(0, Math.min(65535, Math.round(x * 65535 / 1.5)))), key = [...pos, ...nor, ...rgb, familyName].join(",");
          let ix = lookup.get(key);
          ix === void 0 && (ix = p.length / 3, lookup.set(key, ix), p.push(...pos), n.push(...nor), c.push(...rgb), s.push(rq, mq)), indices.push(ix);
        }
    }
  }
  const g = new T.BufferGeometry();
  return g.name = "Cannon 19 Far / vertex-colored display geometry", g.setAttribute("position", new T.Float32BufferAttribute(p, 3)), g.setAttribute("normal", new T.Float32BufferAttribute(n, 3)), g.setAttribute("color", new T.Uint16BufferAttribute(c, 3, true)), g.setAttribute("cannonFarSurface", new T.Uint16BufferAttribute(s, 2, true)), g.setIndex(indices), g.computeBoundingBox(), g.computeBoundingSphere(), g;
}
function get(T, mode) {
  if (!Object.hasOwn(CANNON19_FAR_MODES, mode)) throw new RangeError("Unsupported Cannon 19 Far appearance: " + mode);
  let p = pools.get(T);
  if (!p) {
    const m = new T.MeshStandardMaterial({ name: "Cannon 19 Far / pooled surface", roughness: 1, metalness: 1, vertexColors: true });
    m.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
attribute vec2 cannonFarSurface;
varying vec2 vCannonFarSurface;`).replace("#include <color_vertex>", `#include <color_vertex>
vColor.rgb *= 1.5;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vCannonFarSurface = cannonFarSurface;`), shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
varying vec2 vCannonFarSurface;`).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
roughnessFactor *= vCannonFarSurface.x;`).replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
metalnessFactor *= vCannonFarSurface.y;`);
    }, m.customProgramCacheKey = () => "wbl-c19-far-v1-vertex-pigment16", p = { m, geometry: /* @__PURE__ */ new Map() }, pools.set(T, p);
  }
  return p.geometry.has(mode) || p.geometry.set(mode, parts(T, mode)), { g: p.geometry.get(mode), m: p.m };
}
function tag(o, { shadows = true, castShadow = shadows, receiveShadow = shadows } = {}) {
  return o.name = "Cannon 19 Far / " + (o.isInstancedMesh ? "instanced" : "solo"), o.castShadow = !!castShadow, o.receiveShadow = !!receiveShadow, o;
}
function root(T, mode, batched) {
  const o = new T.Group();
  return o.name = "Cannon \xB7 19 / far", o.userData = { ...cannon19FarSpec, mode, detail: false, batched }, o;
}
function createCannon19Far(T, { mode = "normal", ...options } = {}) {
  const o = root(T, mode, false);
  return o.setMode = (next) => {
    const { g, m } = get(T, next);
    return o.clear(), o.userData.mode = next, o.add(tag(new T.Mesh(g, m), options)), o;
  }, o.setMode(mode);
}
function instanceCannon19Far(T, matrices, { mode = "normal", ...options } = {}) {
  const o = root(T, mode, true);
  if (!Object.hasOwn(CANNON19_FAR_MODES, mode)) throw new RangeError("Unsupported Cannon 19 Far appearance: " + mode);
  if (!matrices.length) return o;
  const { g, m } = get(T, mode), b = tag(new T.InstancedMesh(g, m, matrices.length), options);
  return matrices.forEach((matrix, i) => b.setMatrixAt(i, matrix)), b.instanceMatrix.needsUpdate = true, b.computeBoundingBox(), b.computeBoundingSphere(), o.add(b), o;
}
function batchCannon19Far(T, placements, options = {}) {
  const mode = options.mode ?? "normal", a = root(T, mode, true), groups = /* @__PURE__ */ new Map();
  for (const e of placements) {
    const k = e?.mode ?? mode, mm = e?.isMatrix4 ? e : e?.matrix;
    if (!mm?.isMatrix4) throw new TypeError("Pass a Matrix4 or a {mode, matrix} placement.");
    groups.has(k) || groups.set(k, []), groups.get(k).push(mm);
  }
  groups.size > 1 && (a.userData.mode = "mixed");
  for (const [k, mm] of groups) {
    const g = instanceCannon19Far(T, mm, { ...options, mode: k });
    a.add(...g.children.slice());
  }
  return a;
}
function removeCannon19Far(o) {
  o.removeFromParent(), o.traverse((v) => {
    v.isInstancedMesh && v.dispose();
  }), o.clear();
}
export {
  CANNON19_FAR_MODES,
  batchCannon19Far,
  cannon19FarSpec,
  createCannon19Far,
  instanceCannon19Far,
  removeCannon19Far
};
