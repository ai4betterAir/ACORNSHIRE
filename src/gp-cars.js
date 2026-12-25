import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { paint } from "./gp-model.js";
export const V = (...a) => new T.Vector3(...a);
export function part(root, g, mat, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(g, mat);
  m.position.set(x, y, z);
  root.add(m);
  return m;
}
export function box(root, mat, x, y, z, w, h, l, r = 0) {
  return part(
    root,
    r ? new RoundedBoxGeometry(w, h, l, 2, r) : new T.BoxGeometry(w, h, l),
    mat,
    x,
    y,
    z,
  );
}
// Merge fixed components per finish so wheels can spin independently.
export function batch(root) {
  const sets = new Map();
  for (const m of [...root.children]) {
    if (!m.isMesh) continue;
    m.updateMatrix();
    const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry;
    geo.deleteAttribute("uv");
    geo.applyMatrix4(m.matrix);
    if (!sets.has(m.material)) sets.set(m.material, []);
    sets.get(m.material).push(geo);
    root.remove(m);
  }
  for (const [mat, pieces] of sets) part(root, mergeGeometries(pieces), mat);
}
export function rod(root, mat, a, b, r, sides = 8, top = r) {
  const mid = a.clone().lerp(b, 0.5);
  const m = part(
    root,
    new T.CylinderGeometry(top, r, a.distanceTo(b), sides),
    mat,
    ...mid.toArray(),
  );
  m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}
// A loft from bumper to bumper, with rolled shoulders and a curved crown.
function shell(root, mat, stations, cabin = false) {
  const profile = cabin
    ? [
        [1, 0],
        [0.96, 0.24],
        [0.8, 0.89],
        [0.71, 0.96],
        [0.55, 0.985],
        [0, 1],
      ]
    : [
        [0.84, 0],
        [0.97, 0.12],
        [1, 0.48],
        [0.99, 0.79],
        [0.93, 0.97],
        [0.8, 1],
        [0.62, 0.95],
        [0.46, 0.93],
        [0, 0.96],
      ];
  profile.push(
    ...profile
      .slice(0, -1)
      .reverse()
      .map(([x, y]) => [-x, y]),
  );
  const vertices = [],
    faces = [],
    n = profile.length;
  stations.forEach(([z, w, base, h], k) => {
    profile.forEach(([x, y], j) => {
      vertices.push(x * w, base + y * (h - base), z);
      if (k) {
        const a = (k - 1) * n + j,
          b = (k - 1) * n + ((j + 1) % n);
        faces.push(a, b, a + n, b, b + n, a + n);
      }
    });
  });
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  g.setIndex(faces);
  g.computeVertexNormals();
  part(root, g, mat);
  for (const [k, d] of [
    [0, -1],
    [stations.length - 1, 1],
  ]) {
    const face = [],
      [z, w, base, h] = stations[k];
    for (let j = 0; j < n; j++) {
      const p = 3 * (k * n + j),
        q = 3 * (k * n + ((j + 1) % n));
      face.push(
        0,
        (h + base) * 0.5,
        z,
        ...vertices.slice(p, p + 3),
        ...vertices.slice(q, q + 3),
      );
    }
    const f = new T.BufferGeometry();
    f.setAttribute("position", new T.Float32BufferAttribute(face, 3));
    f.computeVertexNormals();
    part(root, f, mat);
  }
}
export function vehicle(index, shade) {
  const root = new T.Group(),
    body = new T.Group(),
    wheels = [];
  root.add(body);
  const rally = index === 1,
    gt = index === 2;
  const mat = (color, roughness = 0.45, metalness = 0.12) =>
    new T.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      side: T.DoubleSide,
    });
  const enamel = mat(paint[shade], 0.21, 0.45),
    glass = mat(0x102439, 0.13, 0.58),
    trim = mat(0x101621),
    tyre = mat(0x12151b, 0.85),
    rim = mat(0xb0bfcb, 0.27, 0.72),
    disc = mat(0x42505e, 0.5, 0.6);
  const led = new T.MeshBasicMaterial({ color: 0xeaffff }),
    red = new T.MeshBasicMaterial({ color: 0xff2538 });
  const b = (...a) => box(body, ...a);
  const hi = rally ? 1.57 : gt ? 1.18 : 1.33,
    hood = rally ? 0.92 : gt ? 0.75 : 0.82;
  const top = rally ? 1.12 : gt ? 0.82 : 0.96;
  shell(body, enamel, [
    [-2.28, 0.73, 0.19, 0.5],
    [-2.21, 0.95, 0.15, 0.6],
    [-1.97, 1.02, 0.15, hood * 0.88],
    [-1.48, 1.048, 0.16, hood],
    [-1.26, 1.036, 0.16, hood + 0.015],
    [-0.85, 0.993, 0.16, hood],
    [-0.22, 0.973, 0.16, hood + 0.025],
    [0.51, 0.994, 0.15, hood + 0.05],
    [1.22, 1.064, 0.15, top],
    [1.55, 1.052, 0.15, top],
    [2.03, 0.99, 0.16, top - 0.04],
    [2.17, 0.9, 0.21, top - 0.1],
  ]);
  shell(body, glass, [
    [-1.11, 0.91, hood - 0.15, hood - 0.01],
    [-0.98, 0.935, hood - 0.15, hood + 0.038],
    [-0.28, 0.88, hood - 0.08, hi - 0.045],
    [-0.05, 0.875, hood - 0.07, hi],
    [0.45, 0.89, hood - 0.08, hi],
    [rally ? 1.18 : 0.74, 0.91, hood - 0.1, hi - 0.056],
    [rally ? 1.65 : 1.43, 0.955, hood - 0.07, top + 0.055],
    [1.83, 0.89, hood - 0.09, top - 0.03],
  ]);
  b(
    gt ? trim : enamel,
    0,
    hi - 0.022,
    rally ? 0.5 : 0.21,
    1.34,
    0.074,
    rally ? 1.38 : 0.95,
    0.037,
  );
  for (const s of [-1, 1]) {
    rod(
      body,
      enamel,
      V(0.892 * s, hood - 0.017, -1.04),
      V(s * 0.65, hi - 0.03, -0.24),
      0.043,
    );
    rod(
      body,
      enamel,
      V(0.946 * s, top - 0.07, 1.55),
      V(0.65 * s, hi - 0.055, rally ? 1.13 : 0.64),
      rally ? 0.108 : 0.077,
    );
    rod(
      body,
      trim,
      V(s * 0.884, hood, 0.39),
      V(s * 0.69, hi - 0.03, 0.35),
      0.046,
    );
    b(trim, s * 0.985, 0.86, -0.57, 0.24, 0.047, 0.06);
    b(enamel, 1.095 * s, 0.9, -0.565, 0.21, 0.12, 0.19, 0.056);
    b(glass, 1.095 * s, 0.9, -0.465, 0.17, 0.079, 0.018, 0.009);
    b(trim, s * 0.99, 0.19, 0, 0.11, 0.12, 2.32, 0.04);
    b(trim, s * 0.987, hood - 0.09, 0.31, 0.023, 0.04, 0.205, 0.015);
    for (let k = 0; k < 3; k++)
      b(
        trim,
        s * (0.42 + k * 0.038),
        hood * 0.943,
        -1.48,
        0.021,
        0.018,
        0.39,
        0.009,
      ).rotation.y = s * 0.06;
    // Recessed light housings, running lights and air intakes.
    const light = b(glass, s * 0.685, 0.553, -2.2, 0.56, 0.155, 0.126, 0.059);
    light.rotation.y = -s * 0.18;
    for (let k = 0; k < 2; k++)
      b(
        led,
        s * 0.68,
        0.544 + k * 0.049,
        -2.263,
        0.433 - k * 0.055,
        0.022,
        0.027,
        0.009,
      ).rotation.y = -s * 0.18;
    b(trim, s * 0.756, 0.333, -2.219, 0.333, 0.206, 0.128, 0.047);
    for (let k = -1; k <= 1; k++)
      b(disc, s * 0.756, 0.333 + k * 0.043, -2.285, 0.28, 0.012, 0.018);
    b(red, s * 0.652, top - 0.236, 2.209, 0.491, 0.056, 0.038, 0.019);
    b(red, s * 0.783, top - 0.312, 2.206, 0.23, 0.023, 0.02, 0.01);
    rod(
      body,
      rim,
      V(0.708 * s, 0.287, 2.08),
      V(0.708 * s, 0.287, 2.237),
      0.088,
      18,
    );
    rod(
      body,
      trim,
      V(0.708 * s, 0.287, 2.21),
      V(0.708 * s, 0.287, 2.245),
      0.066,
      18,
    );
    if (gt || rally) {
      b(trim, 0.63 * s, top + 0.057, 1.905, 0.057, 0.354, 0.106).rotation.x =
        0.29;
      b(enamel, s * 1.047, top + 0.24, 1.95, 0.048, 0.16, 0.38, 0.024);
    }
    for (const z of [-1.394, 1.382]) {
      const w = new T.Group();
      w.position.set(0.972 * s, 0.366, z);
      root.add(w);
      wheels.push(w);
      const circle = (material, r, depth, x) =>
        rod(
          w,
          material,
          V((x - depth / 2) * s, 0, 0),
          V((x + depth / 2) * s, 0, 0),
          r,
          32,
        );
      circle(tyre, 0.363, 0.266, 0);
      circle(trim, 0.283, 0.035, 0.126);
      circle(disc, 0.211, 0.023, 0.144);
      part(
        w,
        new T.TorusGeometry(0.257, 0.015, 7, 32),
        rim,
        0.151 * s,
        0,
        0,
      ).rotation.y = Math.PI / 2;
      for (let j = 0; j < 10; j++) {
        const a = (j * Math.PI) / 5;
        box(
          w,
          rim,
          0.163 * s,
          Math.cos(a) * 0.144,
          Math.sin(a) * 0.144,
          0.023,
          0.224,
          0.027,
        ).rotation.x = a + 0.14;
      }
      circle(trim, 0.079, 0.041, 0.161);
      circle(enamel, 0.045, 0.026, 0.179);
      batch(w);
      part(
        body,
        new T.TorusGeometry(0.38, 0.031, 7, 32, Math.PI),
        trim,
        s * 1.036,
        0.366,
        z,
      ).rotation.y = (s * Math.PI) / 2;
    }
  }
  b(trim, 0, 0.317, -2.265, 1.12, 0.25, 0.134, 0.064);
  for (let j = -5; j <= 5; j++)
    b(disc, j * 0.085, 0.317, -2.336, 0.013, 0.193, 0.019);
  b(trim, 0, 0.158, -2.125, 2.06, 0.071, 0.487, 0.035);
  b(trim, 0, top - 0.254, 2.143, 1.889, 0.201, 0.113, 0.047);
  b(red, 0, top - 0.214, 2.202, 1.39, 0.022, 0.017);
  b(trim, 0, 0.265, 2.113, 1.909, 0.22, 0.207, 0.063);
  b(disc, 0, top - 0.443, 2.184, 0.427, 0.113, 0.02);
  for (let j = -3; j <= 3; j++)
    b(trim, j * 0.15, 0.175, 2.116, 0.037, 0.152, 0.309);
  b(
    gt || rally ? trim : enamel,
    0,
    top + (gt || rally ? 0.224 : -0.034),
    1.993,
    gt || rally ? 2.13 : 1.886,
    0.064,
    0.302,
    0.029,
  ).rotation.x = -0.11;
  batch(body);
  const shadow = new T.MeshBasicMaterial({
    color: 0x0c1020,
    transparent: true,
    opacity: 0.66,
    depthWrite: false,
  });
  part(root, new T.CircleGeometry(1, 32), shadow, 0, 0.055, 0)
    .rotateX(-Math.PI / 2)
    .scale.set(1.32, 2.69, 1);
  return { root, body, wheels, red };
}
