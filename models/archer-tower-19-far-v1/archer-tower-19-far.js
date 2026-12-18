// War Base Lab — Archer Tower Level 19, separate far-only sibling.
// Same TH13 tile anchor and height as the approved v1. Standard catalog form
// has an unoccupied open deck. The opt-in archer is a static planner depiction.
// Original procedural geometry. No maps, extracted game assets or v1 imports.
const archerTower19FarSpec = Object.freeze({
  id: "archer-tower-19-far",
  level: 19,
  townHall: 13,
  placements: 8,
  height: 2.601,
  unitsPerTile: 1,
  farOnly: true,
  footprint: Object.freeze([3, 3]),
  origin: Object.freeze([0, 0, 0]),
  front: "+Z",
  mode: "standard",
  states: Object.freeze(["standard"]),
  archerAnchor: Object.freeze([0, 2.141, 0])
}), cached = /* @__PURE__ */ new WeakMap(), PI = Math.PI;
function geometry(T, occupied) {
  const V = (x, y, z) => new T.Vector3(x, y, z), C = (s) => new T.Color(s), U = V(0, 1, 0), D = V(0, -1, 0), Z = V(0, 0, 1), pos = [], nor = [], rgb = [], indices = [], vertices = /* @__PURE__ */ new Map(), normalMatrix = new T.Matrix3(), I = new T.Matrix4(), M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz, "YXZ")).setPosition(x, y, z), mm = (A, B) => A.clone().multiply(B), shade = (s, a = 1) => C(s).multiplyScalar(a), oct = (r, d = r, c = r * 0.15, x = 0, z = 0) => [[-r + c, -d], [r - c, -d], [r, -d + c], [r, d - c], [r - c, d], [-r + c, d], [-r, d - c], [-r, -d + c]].map(([a, b]) => [a + x, b + z]), rect = (r, d = r, x = 0, z = 0) => [[-r, -d], [r, -d], [r, d], [-r, d]].map(([a, b]) => [a + x, b + z]), points = (poly) => poly.map((a) => new T.Vector2(...a)), vec = (p, y) => V(p[0], y, p[1]), sceneWind = (p, expect) => p.dot(expect) < 0, silhouette = (y) => 0.86 * (1 + 0.056 * Math.max(0, 1 - y / 0.91) - 0.058 * Math.max(0, Math.min(1, (y - 1.34) / 0.59)));
  function add(p, n, c, A) {
    const v = p.clone().applyMatrix4(A), t = n.clone().applyNormalMatrix(normalMatrix), sc = silhouette(v.y), dy = (silhouette(v.y + 2e-4) - silhouette(v.y - 2e-4)) / 4e-4;
    t.set(t.x / sc, t.y - dy * (t.x * v.x + t.z * v.z) / sc, t.z / sc).normalize(), v.x *= sc, v.z *= sc;
    const q = [...v.toArray(), ...t.toArray(), c.r, c.g, c.b].map(Math.fround), k = q.map((x2, i) => Math.round(x2 * (i < 3 ? 1e7 : 1e6))).join(",");
    let x = vertices.get(k);
    x === void 0 && (x = pos.length / 3, vertices.set(k, x), pos.push(...q.slice(0, 3)), nor.push(...q.slice(3, 6)), rgb.push(...q.slice(6, 9))), indices.push(x);
  }
  function tri(a, b, c, h, i, j, A = I, e = U, n = null) {
    const N = b.clone().sub(a).cross(c.clone().sub(a));
    if (N.lengthSq() < 1e-15) return;
    N.normalize();
    const flip = sceneWind(N, e);
    flip && N.negate();
    const nums = n ?? [N, N, N];
    normalMatrix.getNormalMatrix(A), add(a, nums[0], h, A), flip ? (add(c, nums[2], j, A), add(b, nums[1], i, A)) : (add(b, nums[1], i, A), add(c, nums[2], j, A));
  }
  function quad(a, b, c, d, ca, cb, cc, cd, A, e, n = null) {
    tri(a, b, c, ca, cb, cc, A, e, n ? [n[0], n[1], n[2]] : null), tri(a, c, d, ca, cc, cd, A, e, n ? [n[0], n[2], n[3]] : null);
  }
  function loft(rows, A = I, { top = true, bottom = true, mat = null, variance = 0.08, height = (y) => y, cut = null } = {}) {
    for (let k = 0; k < rows.length - 1; k++) {
      const [y, a, c] = rows[k], [h, b, d] = rows[k + 1];
      for (let i = 0; i < a.length; i++) {
        if (cut?.(i, k)) continue;
        const j = (i + 1) % a.length, wind = V(a[j][1] - a[i][1], 0, a[i][0] - a[j][0]), tone = mat ? mat(i, k) : 1 + variance * Math.sin(i * 1.87 + k * 0.62), ca = shade(c, tone), cb = shade(d, tone), p0 = vec(a[i], height(y, a[i], k, i)), p1 = vec(a[j], height(y, a[j], k, j)), p2 = vec(b[j], height(h, b[j], k + 1, j)), p3 = vec(b[i], height(h, b[i], k + 1, i));
        quad(p0, p1, p2, p3, ca, ca.clone().multiplyScalar(0.95 + variance * 0.48), cb, cb.clone().multiplyScalar(1.041), A, wind);
      }
    }
    for (const [k, up] of [[0, false], [rows.length - 1, true]]) {
      if (up ? !top : !bottom) continue;
      const [y, P, c] = rows[k], xyz = P.map((p, i) => vec(p, height(y, p, k, i)));
      for (const [a, b, e] of T.ShapeUtils.triangulateShape(points(P), []))
        tri(xyz[a], xyz[b], xyz[e], shade(c, 1.012), shade(c, 1.04), shade(c, 1), A, up ? U : D);
    }
  }
  function edge3(poly, front, back, A, cl, side, paint = null, { backCap = true, sides = true } = {}) {
    const p = poly.map(([x, y], i) => V(x, y, front(x, y, i))), q = poly.map(([x, y], i) => V(x, y, back(x, y, i))), sign = Math.sign(poly.reduce((sum, [x, y], i) => sum + x * poly[(i + 1) % poly.length][1] - y * poly[(i + 1) % poly.length][0], 0));
    for (const [i, j, k] of T.ShapeUtils.triangulateShape(points(poly), [])) {
      const colors = [i, j, k].map((k2) => paint ? paint(p[k2], k2) : C(cl));
      tri(p[i], p[j], p[k], ...colors, A, Z), backCap && tri(q[i], q[k], q[j], shade(side, 0.91), shade(side, 0.96), shade(side, 0.88), A, V(0, 0, -1));
    }
    if (sides) for (let i = 0; i < p.length; i++) {
      if (typeof sides == "function" && !sides(i)) continue;
      const j = (i + 1) % p.length, e = V(poly[j][1] - poly[i][1], poly[i][0] - poly[j][0], 0).multiplyScalar(sign), c = shade(side, 1 + 0.12 * Math.sin(i * 1.43));
      quad(p[i], q[i], q[j], p[j], c, c, c, c, A, e);
    }
  }
  loft([
    [0, oct(0.706, 0.719, 0.149), "#202b35"],
    [0.055, oct(0.777, 0.77, 0.17), "#302e41"],
    [0.226, oct(0.737, 0.729, 0.163), "#383044"],
    [0.498, oct(0.635, 0.637, 0.119), "#272a34"],
    [1.732, oct(0.626, 0.628, 0.133), "#272a34"],
    [2.039, oct(0.848, 0.838, 0.151), "#222e3e"]
  ], I, { variance: 0.1, top: false });
  for (let j = 0; j < 4; j++) {
    const side = M(0, 0, 0, 0, j * PI / 2), foot = mm(side, M(0.846, 0, 0.847)), P = (y, r, d, c, s, x = 0, z = 0) => [y, oct(r, d, c, x, z), s], armor = (y, r, d, c, col) => {
      const b = -0.097 + (y - 2.25) * 0.08;
      return [y, [[b, -d], [r - c, -d], [r, -d + c], [r, d - c], [r - c, d], [-r + c, d], [-r, d - c], [-r, b], [b, b]], col];
    }, boot = [
      P(0, 0.349, 0.331, 0.119, "#1b242c", 0.016, 0.024),
      P(0.036, 0.368, 0.35, 0.132, "#2a2b39", 0.017, 0.019),
      P(0.122, 0.355, 0.344, 0.128, "#493f55"),
      P(0.758, 0.303, 0.288, 0.13, "#403d53", -9e-3, -0.017),
      P(0.889, 0.277, 0.267, 0.125, "#4b435b", -0.013, -0.02),
      P(1.049, 0.239, 0.238, 0.096, "#69607d", -6e-3, -0.013),
      P(1.114, 0.214, 0.213, 0.077, "#786983", -0.014, -0.011)
    ];
    loft(boot.filter((_, i) => [0, 2, 3, 6].includes(i)), foot, {
      variance: 0.17,
      top: false,
      mat: (i, k) => [0.88, 0.93, 0.91, 0.52, 1.04, 1.11, 0.92, 0.84][i] * (1 + 0.06 * Math.sin(j * 1.62 + k * 0.59))
    });
    const diagonal = mm(foot, M(0, 0, 0, 0, PI / 4)), shoe = [
      [-0.141, 0.08],
      [-0.103, 0.044],
      [0.103, 0.046],
      [0.149, 0.083],
      [0.118, 0.652],
      [0.075, 0.854],
      [0.043, 0.905],
      [-0.05, 0.903],
      [-0.095, 0.856],
      [-0.119, 0.641]
    ], toeZ = (x, y) => 0.464 - 0.151 * y - 0.063 * x * x;
    edge3(
      shoe.filter((_, i) => ![1, 3, 6, 7].includes(i)),
      toeZ,
      (x, y) => toeZ(x, y) - 0.073,
      diagonal,
      "#263742",
      "#42394e",
      (p, i) => shade(i === 1 || i === 4 ? "#314653" : "#21323d", 1.02 + 0.14 * Math.sin(i * 1.2 + j * 0.73)),
      { backCap: false }
    ), loft([P(1.033, 0.22, 0.224, 0.089, "#473351"), P(1.113, 0.244, 0.246, 0.096, "#744967"), P(1.221, 0.21, 0.218, 0.079, "#573a58")], foot, { top: false, bottom: false });
    for (let sideI = 0; sideI < 2; sideI++) {
      const R = mm(foot, M(0, 0, 0, 0, sideI * PI / 2)), outer = sideI === 0 ? j % 2 === 0 : j % 2 !== 0, sx = sideI ? 0.05 : -0.065, levels = [0.353, 0.593];
      for (let k = 0; k < 2; k++) {
        const y = levels[k], z = 0.36 - (y - 0.05) * 0.135, shape = [[-0.107, -0.072], [0.128, -0.077], [0.119, 0.098], [-0.105, 0.082]].map(([x, a2]) => [x + sx, y + a2]);
        k === 0 && edge3(shape, (x, y2) => 0.347 - (y2 - 0.05) * 0.133 + 8e-3, (x, y2) => 0.347 - (y2 - 0.05) * 0.133 - 0.019, R, "#24313a", "#171d26", null, { backCap: false, sides: false });
        const A = V(sx - 0.099, y + 0.078, z - 5e-3), B = V(sx + 0.124, y + 0.09, z + 8e-3), G = V(sx + 0.105, y - 0.112, z + 0.028), P2 = V(sx - 0.058, y - 0.031, z + 0.108), a = shade(outer ? "#6db0aa" : "#8db2aa", outer ? 0.64 : 1.19), b = shade(outer ? "#477f77" : "#a7efdd", outer ? 0.7 : 1.29), c = C(outer ? "#1b363c" : "#466d6c");
        tri(A, B, P2, a, b, b, R, Z), tri(B, G, P2, b, c, b, R, Z), tri(G, A, P2, c, a, c, R, Z);
      }
    }
    loft([
      P(1.158, 0.202, 0.207, 0.057, "#1e6580"),
      P(1.704, 0.222, 0.22, 0.066, "#2b7690"),
      P(2.004, 0.233, 0.237, 0.067, "#154760")
    ], foot, { variance: 0.18, top: false, bottom: false, mat: (i, k) => [1.12, 0.97, 1.05, 0.77, 0.93, 0.91, 0.75, 0.98][i] });
    const lowerGold = [
      armor(1.609, 0.263, 0.269, 0.092, "#6e4e1c"),
      armor(1.683, 0.307, 0.313, 0.096, "#996f25"),
      armor(1.793, 0.361, 0.365, 0.11, "#c59732"),
      armor(1.871, 0.38, 0.384, 0.116, "#d6a73b"),
      armor(1.902, 0.375, 0.378, 0.119, "#9e7433")
    ];
    loft(lowerGold.filter((v, i) => i !== 1 && i !== 3), foot, {
      variance: 0.16,
      top: false,
      bottom: false,
      cut: (i) => i === 8
    });
    const darkShield = [
      armor(1.861, 0.353, 0.35, 0.115, "#2b283d"),
      armor(1.921, 0.378, 0.377, 0.132, "#332e47"),
      armor(2.248, 0.383, 0.385, 0.129, "#38334d"),
      armor(2.309, 0.366, 0.373, 0.116, "#4d465d")
    ];
    loft(darkShield.filter((v, i) => i !== 1), foot, {
      variance: 0.13,
      top: false,
      bottom: false,
      cut: (i) => i === 8
    });
    const upperGold = [
      armor(2.257, 0.373, 0.375, 0.122, "#846226"),
      armor(2.286, 0.394, 0.394, 0.133, "#c89c34"),
      armor(2.345, 0.394, 0.394, 0.133, "#e3b846"),
      armor(2.418, 0.376, 0.379, 0.119, "#f1ca63")
    ];
    loft(upperGold.filter((v, i) => i !== 1), foot, {
      variance: 0.14,
      bottom: false,
      cut: (i) => i === 8
    });
  }
  loft([
    [1.999, oct(0.749, 0.737, 0.076), "#132d3e"],
    [2.073, oct(0.786, 0.758, 0.06), "#174d62"],
    [2.109, oct(0.748, 0.719, 0.053), "#1c4055"]
  ], I, { top: true, bottom: false });
  const deckM = M(0, 0, 0, 0, PI / 2);
  for (let i = 0; i < 4; i++) {
    const x = -0.514 + i * 0.344, d = 0.709 + i % 2 * 8e-3, w = 0.158 - (i === 1 ? 8e-3 : 0), high = rect(w - 0.01, d - 7e-3, x), deckC = ["#2d809b", "#328ba5", "#2b8098", "#215f79"][i], paint = (p) => C(deckC).multiplyScalar(0.72 + 0.29 * Math.exp(-Math.pow(p.z + 0.111 * (i - 1), 2) * 2.2) + 0.21 * Math.max(0, 1 - Math.hypot((p.x - x) * 1.3, p.z - 0.26 + 0.12 * i) * 1.6) + 0.078 * Math.sin((p.x + p.z) * 5.5 + i)), middle = V(x + 0.039 * Math.sin(i * 1.9), 2.141, 0.115 * Math.cos(i + 0.32));
    for (let k = 0; k < high.length; k++) {
      const a = vec(high[k], 2.141), b = vec(high[(k + 1) % high.length], 2.141);
      tri(a, b, middle, paint(a), paint(b), paint(middle), deckM, U, [U, U, U]);
    }
  }
  const rim = [
    [2.041, oct(0.957, 0.958, 0.083), oct(0.697, 0.693, 0.048), "#3b384c", "#24384e"],
    [2.101, oct(1.019, 1.021, 0.066), oct(0.667, 0.668, 0.047), "#49475d", "#60718a"],
    [2.211, oct(1.11, 1.114, 0.083), oct(0.632, 0.636, 0.043), "#565469", "#9fadce"],
    [2.39, oct(1.087, 1.089, 0.083), oct(0.677, 0.677, 0.046), "#656378", "#c6d0ea"],
    [2.468, oct(1.007, 1.014, 0.077), oct(0.722, 0.721, 0.05), "#8189a0", "#d3e0fd"],
    [2.506, oct(0.954, 0.963, 0.068), oct(0.756, 0.752, 0.048), "#8490a6", "#d8e6ff"]
  ];
  for (let i = 0; i < rim.length - 1; i++) {
    const [y, P, Q, a, b] = rim[i], [h, R, S, c, d] = rim[i + 1];
    for (let j = 0; j < 8; j++) {
      const k = (j + 1) % 8, dir = V(P[k][1] - P[j][1], 0, P[j][0] - P[k][0]), s = [0.96, 1.02, 0.91, 1.01, 0.97, 0.92, 1.06, 1.03][j];
      quad(vec(P[j], y), vec(P[k], y), vec(R[k], h), vec(R[j], h), shade(a, s * 0.89), shade(a, s), shade(c, s * 1.09), shade(c, s * 1.02), I, dir);
      const reflected = [1.16, 1.06, 0.77, 0.995, 1.065, 1.045, 1.23, 1.14][j];
      quad(vec(Q[j], y), vec(Q[k], y), vec(S[k], h), vec(S[j], h), shade(b, s * 0.81 * reflected), shade(b, s * 0.86 * reflected), shade(d, s * 1.01 * reflected), shade(d, s * 1.06 * reflected), I, dir.clone().negate());
    }
  }
  for (const i of [0, rim.length - 1]) {
    const [y, A, B, c, d] = rim[i], v = i === 0 ? D : U;
    for (let j = 0; j < 8; j++) {
      const k = (j + 1) % 8;
      if (i === 0) quad(vec(A[j], y), vec(A[k], y), vec(B[k], y), vec(B[j], y), shade(c, 0.99), shade(c, 0.94), C(d), shade(d, 1.03), I, v);
      else {
        const V0 = vec(A[j], y), V1 = vec(A[k], y), V2 = vec(B[k], y), V3 = vec(B[j], y), Y0 = V3.clone().lerp(V0, 0.236).add(V(0, 4e-3, 0)), Y1 = V2.clone().lerp(V1, 0.236).add(V(0, 4e-3, 0));
        quad(V0, V1, Y1, Y0, shade(c, 0.88), shade(c, 0.94), shade("#a0aec8"), shade("#9aa8c0"), I, v), quad(Y0, Y1, V2, V3, shade("#bfd1eb"), shade("#adc2df"), shade("#e0ebff"), shade(d, 1.02), I, v);
      }
    }
  }
  const iceOutline = [
    [0.379, 1.005],
    [0.43, 0.947],
    [0.51, 0.906],
    [0.672, 0.903],
    [0.827, 0.901],
    [0.9, 0.897],
    [0.903, 0.809],
    [0.893, 0.579],
    [0.897, 0.475],
    [0.941, 0.417],
    [1.048, 0.428],
    [1.121, 0.542],
    [1.193, 0.706],
    [1.232, 0.894],
    [1.251, 1.142],
    [1.173, 1.226],
    [1.075, 1.247],
    [0.821, 1.228],
    [0.592, 1.217],
    [0.439, 1.181],
    [0.379, 1.109]
  ], icemid = [0.949, 0.956];
  for (let j = 0; j < 4; j++) {
    const A = M(0, 0, 0, 0, j * PI / 2), o = iceOutline.filter((_, i) => ![1, 3, 4, 8, 11, 13, 16, 19].includes(i)), plateQ = (a, b) => o.map(([x, z], i) => [
      icemid[0] + (x - icemid[0]) * a + 0,
      icemid[1] + (z - icemid[1]) * a + 0
    ]), sk = [
      [2.396, plateQ(0.928, 0), "#598fc3"],
      [2.43, plateQ(1, 1), "#76b7e6"],
      [2.591, plateQ(0.952, 1), "#a3d9fc"]
    ];
    loft(sk, A, { top: false, bottom: false, mat: (i, k) => 1 + 0.095 * Math.sin(i * 1.3 + k * 0.71) + 0.075 * Math.sin(i * 3.04 + j), height: (y2, p, k, i) => y2 + (k === sk.length - 1 ? Math.sin(i * 1.26 + j * 2) * 2e-3 + 9e-3 * Math.max(0, p[0] + p[1] - 1.52) : 0), variance: 0.14 });
    const [y, P] = sk.at(-1), cen = V(0.986, y + 0.021, 0.988), top = P.map(([x, z], i) => V(x, y + Math.sin(i * 1.26 + j * 2) * 2e-3 + 9e-3 * Math.max(0, x + z - 1.52), z)), paint = (p, i) => {
      const tone = 1.04 + 0.062 * Math.sin(i * 1.76 + j * 3.1) + 0.228 * Math.max(0, 1 - Math.hypot(p.x - 0.65, p.z - 1.13) * 2.4);
      return C(i % 7 === 1 ? "#87bfed" : i % 6 === 0 ? "#beedff" : "#a8dfff").lerp(C("#cdf6ff"), 0.16 * Math.max(0, 1 - Math.hypot(p.x - 1.15, p.z - 0.65) * 2.1)).multiplyScalar(tone);
    };
    for (const [i, k, l] of T.ShapeUtils.triangulateShape(points(P), []))
      tri(top[i], top[k], top[l], paint(top[i], i), paint(top[k], k), paint(top[l], l), A, U);
  }
  for (let sideI = 0; sideI < 4; sideI++) {
    const R = M(0, 0, 0, 0, sideI * PI / 2);
    for (const [x, i] of [[-0.435, 0], [0.461, 1]]) {
      const clip = mm(R, M(x, 2.242 + (i ? 0.019 : 0), 1.15, 0.221, 0, i ? 0.03 : -0.045)), clipFoot = rect(0.094, 0.099);
      loft([[-0.188, clipFoot, "#8b641f"], [0.162, rect(0.103, 0.104), "#cda13b"], [0.19, rect(0.091, 0.092), "#f6d465"]], clip, { bottom: false, cut: (i2) => i2 === 0 });
    }
    const hanging = [
      [-0.351, 2.195],
      [0.351, 2.187],
      [0.337, 1.405],
      [0.241, 1.15],
      [0.135, 1.392],
      [0.051, 1.091],
      [-0.046, 1.106],
      [-0.129, 1.388],
      [-0.217, 1.168],
      [-0.302, 1.484]
    ], clothFront = (x, y) => 0.827 + (y - 1.36) * 0.165 + 0.029 * Math.sin((x + 0.06) * 17 + 0.09 * sideI) + 0.01 * Math.sin(y * 6.9 + sideI);
    edge3(hanging, clothFront, (x, y) => clothFront(x, y) - 0.043, R, "#427c20", "#26471d", (p, i) => {
      const sc = 1.19 + 0.19 * Math.sin(p.x * 9 + 0.48) + 0.088 * Math.sin((i + sideI * 4) * 1.48);
      return shade(i % 4 === 2 ? "#508c27" : "#448122", sc * (0.91 + 0.11 * Math.cos(p.y * 4.6)));
    }, { backCap: false, sides: (i) => i === 1 || i === 8 || i === 9 });
    const tray = mm(R, M(0, 0, 0.709));
    loft([
      [0.05, oct(0.356, 0.249, 0.083), "#2b303d"],
      [0.12, oct(0.383, 0.258, 0.091), "#554f60"],
      [0.372, oct(0.337, 0.222, 0.085), "#605d72"],
      [0.432, oct(0.286, 0.185, 0.073), "#8a837b"]
    ], tray, { variance: 0.17, bottom: false, cut: (i, k) => i === 0 || k === 0 && i === 7 }), edge3([[-0.192, 0.401], [-0.143, 0.855], [-0.07, 0.95], [0.103, 0.935], [0.171, 0.783], [0.164, 0.417]], (x, y) => 0.855 + (y - 0.45) * 0.054, () => 0.804, R, "#131c29", "#2e2b42", null, { backCap: false, sides: false });
    const fins = [-1, 1];
    for (const i of fins) {
      const spread = i * 0.085, tilt = i * 0.035, fin = [[-0.154 + spread, 0.474], [-0.107 + spread, 0.463], [-0.074 + spread + tilt, 0.891 + i % 2 * 0.028], [-0.113 + spread + tilt, 0.932 + i % 2 * 0.027]], color = i === 0 ? "#f5c654" : i < 0 ? "#c29134" : "#e9b843";
      edge3(
        fin,
        (x, y) => 0.916 + (y - 0.5) * 0.041 + i % 2 * 0.014,
        () => 0.839,
        R,
        color,
        "#856127",
        (p, k) => shade(k === 1 ? "#977123" : color, k === 2 ? 1.17 : k === 3 ? 1.08 : 0.9),
        { backCap: false }
      );
    }
  }
  if (occupied) {
    let ribbon = function(pts, width, color) {
      const half = width / 2, ring = pts.map((p, i) => {
        const v = V(...p), before = V(...pts[Math.max(0, i - 1)]), after = V(...pts[Math.min(pts.length - 1, i + 1)]), u = V(0, 0, 1).cross(after.sub(before).normalize()).multiplyScalar(half);
        return [v.clone().add(u), v.clone().sub(u), v.clone().add(V(0, 0, half * 0.72))];
      });
      for (let j = 0; j < ring.length - 1; j++)
        for (let k = 0; k < 3; k++) {
          const next = (k + 1) % 3, a = ring[j][k], b = ring[j + 1][k], c = ring[j + 1][next], d = ring[j][next], e = a.clone().add(d).multiplyScalar(0.5).sub(V(...pts[j])), col = shade(color, 1 + 0.07 * Math.sin(j * 1.4 + k * 2.1));
          quad(a, b, c, d, col, col, col, col, q, e);
        }
    };
    const q = M(0.018, 2.139, 0.106, 0, 0.14), swatches = {
      boots: "#483146",
      tunic: "#4b892b",
      trim: "#679c36",
      cloak: "#326328",
      flesh: "#efb17b",
      hair: "#e33996",
      shadow: "#a83272",
      bow: "#d19758"
    }, hex = (x, z) => [[-x * 0.66, -z], [x * 0.66, -z], [x, 0], [x * 0.66, z], [-x * 0.66, z], [-x, 0]];
    for (const [x, z, k] of [[-0.092, 0.064, -1], [0.087, -0.031, 1]]) {
      const m = mm(q, M(x, 0, z, 0, k * 0.17, 0));
      loft([[2e-3, rect(0.039, 0.055), swatches.boots], [0.158, rect(0.035, 0.027, -k * 9e-3), "#604053"]], m, { bottom: true, top: false, variance: 0.07 });
    }
    loft([
      [0.122, hex(0.117, 0.079), swatches.cloak],
      [0.209, hex(0.088, 0.066), swatches.tunic],
      [0.297, hex(0.112, 0.055), swatches.trim]
    ], q, { bottom: false, variance: 0.11 }), loft([
      [0.282, hex(0.072, 0.055), swatches.shadow],
      [0.363, hex(0.105, 0.074), swatches.hair],
      [0.449, hex(0.08, 0.061), "#f259ac"],
      [0.457, hex(0.037, 0.034), "#f367b0"]
    ], q, { bottom: false, variance: 0.1, cut: (k, t) => k === 3 && t === 0 }), edge3([[-0.067, 0.317], [-0.032, 0.291], [0.048, 0.305], [0.078, 0.352], [0.043, 0.391], [-0.034, 0.389]], (x, y) => 0.077 + 0.013 * Math.sin((y - 0.289) * 36), () => 0.061, q, swatches.flesh, swatches.flesh, null, { backCap: false, sides: false }), ribbon([[-0.096, 0.255, 0.016], [-0.141, 0.206, 0.063], [-0.072, 0.209, 0.111]], 0.049, swatches.flesh), ribbon([[0.093, 0.264, 0.016], [0.135, 0.223, 0.064], [0.186, 0.239, 0.113]], 0.044, swatches.flesh), ribbon([[0.145, 0.126, 0.114], [0.19, 0.174, 0.114], [0.23, 0.234, 0.114], [0.177, 0.315, 0.114], [0.143, 0.361, 0.114]], 0.032, swatches.bow);
  }
  const g = new T.BufferGeometry();
  return g.name = "Archer Tower 19 Far / merged vertex finish", g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)), g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)), g.setAttribute("color", new T.Float32BufferAttribute(rgb, 3)), g.setIndex(indices), g.computeBoundingBox(), g.computeBoundingSphere(), g;
}
function get(T, occupied) {
  let c = cached.get(T);
  return c || (c = { g: /* @__PURE__ */ new Map(), m: new T.MeshStandardMaterial({ name: "Archer Tower 19 Far / shared vertex finish", vertexColors: true, roughness: 0.74, metalness: 0.035 }) }, cached.set(T, c)), c.g.has(occupied) || c.g.set(occupied, geometry(T, occupied)), { g: c.g.get(occupied), m: c.m };
}
function allowed(mode) {
  if (mode !== void 0 && !["standard", "normal", "idle"].includes(mode)) throw new RangeError("Archer Tower 19 Far supplies the intact standard form only.");
}
const defaultArcher = false;
function setup(T, options, batched) {
  allowed(options.mode);
  const archer = options.archer ?? defaultArcher, g = new T.Group();
  if (typeof archer != "boolean") throw new TypeError("archer must be a boolean.");
  return g.name = "Archer Tower \xB7 Level 19 (far" + (batched ? " instances" : "") + ")", g.userData = { ...archerTower19FarSpec, detail: false, batched, archer }, g;
}
function tag(o, { shadows = true, castShadow = shadows, receiveShadow = shadows }) {
  return o.name = "Archer Tower 19 Far / merged vertex finish", o.castShadow = !!castShadow, o.receiveShadow = !!receiveShadow, o;
}
function createArcherTower19Far(T, options = {}) {
  const root = setup(T, options, false), { g, m } = get(T, root.userData.archer);
  root.add(tag(new T.Mesh(g, m), options));
  const a = new T.Object3D();
  return a.name = "Archer anchor", a.position.fromArray(archerTower19FarSpec.archerAnchor), root.archerAnchor = a, root.add(a), root;
}
function instanceArcherTower19Far(T, matrices, options = {}) {
  const root = setup(T, options, true);
  if (!matrices.length) return root;
  const { g, m } = get(T, root.userData.archer), o = tag(new T.InstancedMesh(g, m, matrices.length), options);
  return matrices.forEach((t, i) => o.setMatrixAt(i, t)), o.instanceMatrix.needsUpdate = true, o.computeBoundingBox(), o.computeBoundingSphere(), root.add(o), root;
}
function batchArcherTower19Far(T, placements, options = {}) {
  const transforms = placements.map((p) => {
    if (p?.isMatrix4) return p;
    if (p?.matrix?.isMatrix4) return p.matrix;
    if (!p || ![p.x ?? 0, p.y ?? 0, p.z ?? 0, p.rotation ?? 0].every(Number.isFinite)) throw new TypeError("Archer Tower placements use a Matrix4, {matrix}, or {x,y,z,rotation} (radians).");
    return new T.Matrix4().makeRotationY(p.rotation ?? 0).setPosition(p.x ?? 0, p.y ?? 0, p.z ?? 0);
  });
  return instanceArcherTower19Far(T, transforms, options);
}
function removeArcherTower19Far(o) {
  o.removeFromParent(), o.traverse((m) => {
    m.isInstancedMesh && m.dispose();
  }), o.clear();
}
export {
  archerTower19FarSpec,
  batchArcherTower19Far,
  createArcherTower19Far,
  instanceArcherTower19Far,
  removeArcherTower19Far
};
