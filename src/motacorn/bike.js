import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { bikes } from "./model.js";
export const V = (...a) => new T.Vector3(...a),
  PI = Math.PI;
export function group(parent, x = 0, y = 0, z = 0) {
  const o = new T.Group();
  parent.add(o);
  o.position.set(x, y, z);
  return o;
}
export function mesh(p, g, m, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(g, m);
  p.add(o);
  o.position.set(x, y, z);
  return o;
}
export const metal = (color, metalness = 0.5, roughness = 0.32) =>
  new T.MeshStandardMaterial({
    color,
    metalness,
    roughness,
    side: T.DoubleSide,
  });
export const solid = (color) =>
  new T.MeshBasicMaterial({ color, side: T.DoubleSide });
export const box = (p, m, x, y, z, w, h, l) =>
  mesh(p, new T.BoxGeometry(w, h, l), m, x, y, z);
const oval = (p, m, x, y, z, w, h, l) => {
  let o = mesh(
    p,
    new T.SphereGeometry(1, w < 0.005 ? 5 : 20, w < 0.005 ? 3 : 13),
    m,
    x,
    y,
    z,
  );
  o.scale.set(w, h, l);
  return o;
};
export function rod(p, m, start, end, r, r2 = r, N = 12) {
  let a = V(...start),
    b = V(...end),
    dir = b.clone().sub(a),
    o = mesh(
      p,
      new T.CylinderGeometry(r2, r, dir.length(), N),
      m,
      ...a.lerp(b, 0.5).toArray(),
    );
  o.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
  return o;
}
const hose = (p, m, r, ...pts) =>
  mesh(
    p,
    new T.TubeGeometry(
      new T.CatmullRomCurve3(pts.map((a) => V(...a))),
      16,
      r,
      8,
    ),
    m,
  );
const ring = (p, m, x, y, z, r, w, start = 0, len = PI * 2) => {
  let o = mesh(p, new T.TorusGeometry(r, w, 10, 48, len), m, x, y, z);
  o.rotation.set(start, PI / 2, 0);
  return o;
};
// Compress rigid parts by material. Wheel hubs, forks and rider joints remain independent.
export function batch(p) {
  let sets = new Map();
  for (let o of [...p.children]) {
    if (!o.isMesh) continue;
    o.updateMatrix();
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
    if (!o.material.map) g.deleteAttribute("uv");
    if (!sets.has(o.material)) sets.set(o.material, []);
    sets.get(o.material).push(g.applyMatrix4(o.matrix));
    p.remove(o);
  }
  for (let [m, gs] of sets) mesh(p, mergeGeometries(gs), m);
}
// Loft across sections [longitudinal station, underside, crown, half width].
function shell(p, m, rows, power = 0.73) {
  const points = [],
    index = [],
    n = 32;
  const path = (a) => new T.CatmullRomCurve3(a, false, "catmullrom", 0.34);
  const curve = path(rows.map(([z, y, h]) => V(z, y, h))),
    width = path(rows.map((r) => V(r[3], 0, 0)));
  const f = (x) => Math.sign(x) * Math.abs(x) ** power;
  const steps = rows.length * 4;
  for (let i = 0; i <= steps; i++) {
    let { x: z, y, z: h } = curve.getPoint(i / steps),
      w = width.getPoint(i / steps).x;
    for (let j = 0; j < n; j++) {
      let a = (j * 2 * PI) / n;
      points.push(
        w * f(Math.cos(a)),
        (h + y) / 2 + (h - y) * 0.5 * f(Math.sin(a)),
        z,
      );
      if (i) {
        let a = (i - 1) * n + j,
          b = (i - 1) * n + ((j + 1) % n);
        index.push(a, b, a + n, b, b + n, a + n);
      }
    }
  }
  let g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  mesh(p, g, m);
}
function stripe(p, m, s, pts) {
  let g = new T.BufferGeometry().setFromPoints(
    pts.map(([x, y, z]) => V(s * x, y, z)),
  );
  let idx = [];
  for (let i = 2; i < pts.length; i++)
    idx.push(i % 2 ? i - 1 : i - 2, i % 2 ? i - 2 : i - 1, i);
  g.setIndex(idx);
  g.computeVertexNormals();
  mesh(p, g, m);
}
export function motorcycle(id, kit = {}, withRider = true, detail = true) {
  const b = bikes[id],
    root = new T.Group(),
    lean = group(root),
    body = group(lean),
    wheelbase = b.base / 2;
  const paint = metal(kit.paint || b.paint, 0.69, 0.23),
    trim = metal(kit.part === 3 ? "#d76d47" : b.accent, 0.32, 0.24),
    black = metal(0x14181c, 0.25, 0.45),
    rubber = metal(0x161619, 0.03, 0.72),
    alloy = metal(0xa5acb0, 0.8, 0.24),
    steel = metal(0x454951, 0.81, 0.29),
    gold = metal(0xd59b36, 0.72, 0.23),
    rim = kit.part === 6 ? black : metal(kit.rim || 0x34363c, 0.74, 0.26),
    screen = metal(0x101923, 0.65, 0.105),
    lamp = solid(0xff2921),
    seat = metal(0x222328, 0.05, 0.7);
  const exposed = [1, 4, 5].includes(id),
    handle = exposed ? 0.986 : 0.917,
    short = id === 0 || id === 3;
  let wheels = [];
  for (let s of [-1, 1]) {
    const rear = s === 1,
      z = s * wheelbase,
      w = group(lean, 0, 0.306, z);
    wheels.push(w);
    const half = (rear ? b.rear : b.front) / 2000;
    // Rounded rubber shoulder, 17-inch rim, a hollow hub and individual Y spokes.
    let tyre = mesh(w, new T.TorusGeometry(0.259, 0.047, 16, 56), rubber);
    tyre.rotation.y = PI / 2;
    tyre.scale.z = half / 0.047;
    for (let sign of [-1, 1]) {
      const side = sign * half * 0.76;
      ring(w, rim, side, 0, 0, 0.215, 0.011);
      if (kit.part === 1 || id === 3)
        ring(
          w,
          kit.part === 1 ? gold : trim,
          side + sign * 0.009,
          0,
          0,
          0.219,
          0.0035,
        );
      if (detail) ring(w, rubber, sign * half * 0.946, 0, 0, 0.269, 0.0025);
      if (sign === 1 && (rear || id === 0)) continue;
      let radius = rear ? 0.117 : 0.155,
        offset = sign * (rear ? 0.096 : 0.061);
      ring(w, alloy, offset, 0, 0, radius - 0.016, 0.016).scale.z = 0.18;
      ring(w, steel, offset, 0, 0, radius - 0.039, 0.01);
      for (let n = 0; n < 6; n++) {
        let a = (n * PI) / 3;
        rod(
          w,
          steel,
          [offset, 0, 0],
          [
            offset,
            Math.cos(a) * (radius - 0.03),
            Math.sin(a) * (radius - 0.03),
          ],
          0.011,
        );
        if (detail)
          for (let j = 0; j < 6; j++) {
            let t = a + (j * PI) / 18;
            oval(
              w,
              black,
              offset + sign * 0.003,
              Math.cos(t) * (radius - 0.014),
              Math.sin(t) * (radius - 0.014),
              0.0016,
              0.003,
              0.003,
            );
          }
      }
    }
    for (let k = 0; k < 5 + (id % 3); k++) {
      let a = (k * 2 * PI) / (5 + (id % 3)),
        vertex = [0, 0.13 * Math.cos(a), 0.13 * Math.sin(a)];
      rod(w, rim, [0, 0, 0], vertex, 0.021, 0.014);
      for (let h of [-1, 1])
        rod(
          w,
          rim,
          vertex,
          [0, 0.212 * Math.cos(a + h * 0.21), 0.212 * Math.sin(a + h * 0.21)],
          0.014,
          0.01,
        );
    }
    rod(w, alloy, [-0.115, 0, 0], [0.115, 0, 0], 0.029);
    batch(w);
  }
  for (let s of [-1, 1]) {
    const x = s * 0.116;
    rod(body, alloy, [x, 0.3, wheelbase], [x, 0.444, 0.115], 0.035, 0.067, 6);
    rod(body, steel, [x, 0.319, wheelbase], [x, 0.442, 0.117], 0.014, 0.039, 6);
    rod(body, alloy, [x, 0.306, -wheelbase], [x, 0.75, -0.53], 0.019);
    rod(body, gold, [x, 0.55, -wheelbase + 0.095], [x, 0.961, -0.428], 0.028);
    rod(
      body,
      black,
      [x, 0.31, -wheelbase],
      [x, 0.415, -wheelbase + 0.036],
      0.033,
    );
    oval(body, gold, s * 0.075, 0.342, -wheelbase + 0.133, 0.023, 0.065, 0.032);
    hose(
      body,
      black,
      0.008,
      [x, 0.38, -wheelbase + 0.15],
      [x * 1.3, 0.53, -0.61],
      [x, 0.766, -0.439],
      [s * 0.265, handle, -0.396],
    );
    const frame = id === 4 ? trim : steel;
    rod(
      body,
      frame,
      [s * 0.155, 0.45, 0.15],
      [s * 0.128, 0.836, -0.398],
      0.041,
      0.055,
      6,
    );
    rod(body, frame, [s * 0.155, 0.452, 0.15], [s * 0.125, 0.78, 0.548], 0.025);
    rod(
      body,
      frame,
      [s * 0.125, 0.78, 0.548],
      [s * 0.138, 0.68, -0.096],
      0.018,
    );
    if (id === 4)
      for (let j = 0; j < 3; j++)
        rod(
          body,
          trim,
          [s * 0.18, 0.48 + j * 0.082, 0.115 - j * 0.17],
          [s * 0.18, 0.66, 0.13 - j * 0.13],
          0.015,
        );
    rod(body, alloy, [s * 0.167, 0.407, 0.11], [s * 0.171, 0.49, 0.257], 0.016);
    rod(
      body,
      steel,
      [s * 0.16, 0.414, 0.175],
      [s * 0.275, 0.414, 0.175],
      0.014,
    );
    oval(body, black, s * 0.159, 0.412, 0, 0.047, 0.119, 0.13);
    ring(body, steel, s * 0.2, 0.412, 0, 0.078, 0.008);
    rod(
      body,
      black,
      [s * 0.07, 0.918, -0.46],
      [s * 0.25, handle, -0.354],
      0.016,
    );
    rod(
      body,
      rubber,
      [s * 0.224, handle, -0.37],
      [s * 0.343, handle, -0.343],
      0.021,
    );
    rod(
      body,
      alloy,
      [s * 0.216, handle, -0.408],
      [s * 0.343, handle - 0.01, -0.411],
      0.006,
    );
    if (kit.part === 7)
      oval(body, trim, s * 0.189, 0.477, 0.238, 0.015, 0.064, 0.053);
  }
  rod(
    body,
    steel,
    [-0.103, 0.306, -wheelbase],
    [0.103, 0.306, -wheelbase],
    0.018,
  );
  rod(
    body,
    steel,
    [-0.107, 0.306, wheelbase],
    [0.107, 0.306, wheelbase],
    0.019,
  );
  ring(body, steel, -0.115, 0.306, wheelbase, 0.102, 0.008);
  for (let h of [-1, 1])
    rod(
      body,
      black,
      [-0.115, 0.306 + 0.1 * h, wheelbase],
      [-0.115, 0.423 + h * 0.045, 0.08],
      0.007,
    );
  box(body, steel, 0, 0.492, -0.06, 0.302, 0.35, 0.39);
  for (let i = 0; i < 9; i++)
    box(body, alloy, 0, 0.468 + i * 0.022, -0.19, 0.33, 0.009, 0.182);
  for (let j = 0; j < b.cyl; j++) {
    let x = (j - (b.cyl - 1) / 2) * 0.058;
    hose(
      body,
      alloy,
      0.024,
      [x, 0.534, -0.28],
      [x, 0.38, -0.399],
      [x, 0.21, -0.28],
      [x, 0.18, 0.049],
      [0.14, 0.24, 0.21],
    );
  }
  for (let s of [-1, 1]) {
    rod(
      body,
      black,
      [s * 0.108, 0.48, 0.152],
      [s * 0.097, 0.743, 0.435],
      0.051,
    );
    rod(
      body,
      steel,
      [s * 0.11, 0.465, 0.136],
      [s * 0.132, 0.747, 0.281],
      0.025,
    );
    for (let i = 0; i < 7; i++)
      ring(
        body,
        gold,
        s * 0.125,
        0.536 + i * 0.021,
        0.195 + i * 0.012,
        0.031,
        0.006,
      ).rotation.set(1.1, 0, 0);
  }
  const can = (y, z) => {
    rod(body, steel, [0.19, y, 0.12], [0.215, y + 0.108, z], 0.038, 0.064);
    rod(
      body,
      alloy,
      [0.193, y + 0.012, 0.17],
      [0.214, y + 0.1, z - 0.031],
      0.046,
      0.066,
    );
    rod(
      body,
      black,
      [0.215, y + 0.105, z],
      [0.217, y + 0.11, z + 0.012],
      0.047,
    );
  };
  can(id === 3 ? 0.405 : 0.249, id === 5 ? 0.42 : 0.565);
  if (id === 2) {
    rod(body, steel, [-0.134, 0.2, -0.056], [-0.22, 0.32, 0.396], 0.026, 0.064);
    rod(
      body,
      alloy,
      [-0.143, 0.211, -0.032],
      [-0.22, 0.31, 0.374],
      0.03,
      0.054,
    );
    rod(body, black, [-0.22, 0.32, 0.39], [-0.225, 0.325, 0.402], 0.042);
    for (let j = 0; j < 4; j++)
      rod(
        body,
        gold,
        [-0.158 - j * 0.014, 0.235 + j * 0.019, 0.054 + j * 0.07],
        [-0.16 - j * 0.014, 0.237 + j * 0.019, 0.058 + j * 0.07],
        0.041 + j * 0.004,
      );
  }
  if (id === 4) can(0.406, 0.633);
  shell(
    body,
    paint,
    [
      [-0.956, 0.51, 0.529, 0.015],
      [-0.838, 0.594, 0.647, 0.072],
      [-wheelbase, 0.617, 0.661, 0.084],
      [-0.52, 0.52, 0.591, 0.088],
      [-0.463, 0.436, 0.49, 0.072],
    ],
    0.9,
  );
  // Pressed tank, sculpted seat, tail cowl and central ram-air inlet.
  shell(
    body,
    paint,
    [
      [-0.421, 0.67, 0.84, 0.047],
      [-0.307, 0.602, 0.971, 0.189],
      [-0.095, 0.674, 1.025, 0.215],
      [0.066, 0.656, 0.918, 0.166],
      [0.146, 0.754, 0.807, 0.1],
    ],
    0.81,
  );
  oval(body, steel, 0, 1.022, -0.132, 0.063, 0.007, 0.063);
  shell(body, seat, [
    [0.024, 0.765, 0.808, 0.069],
    [0.14, 0.758, 0.808, 0.154],
    [0.317, 0.774, 0.826, 0.164],
    [0.48, 0.821, 0.907, 0.131],
    [0.59, 0.89, 0.91, 0.045],
  ]);
  const tail = short ? 0.794 : exposed ? 0.839 : 0.902;
  shell(body, paint, [
    [0.165, 0.714, 0.764, 0.037],
    [0.362, 0.718, 0.811, 0.153],
    [0.541, 0.774, 0.939, 0.169],
    [tail - 0.1, 0.876, 0.979, 0.131],
    [tail, 0.933, 0.961, 0.017],
  ]);
  shell(body, black, [
    [0.32, 0.699, 0.732, 0.061],
    [0.54, 0.743, 0.807, 0.158],
    [tail - 0.044, 0.879, 0.944, 0.111],
    [tail, 0.926, 0.951, 0.024],
  ]);
  oval(body, lamp, 0, 0.903, tail - 0.026, 0.119, 0.019, 0.034);
  if (kit.part === 2) oval(body, trim, 0, 1.016, -0.05, 0.061, 0.015, 0.126);
  if (!exposed) {
    shell(body, paint, [
      [-0.924, 0.789, 0.813, 0.097],
      [-0.815, 0.729, 0.89, 0.198],
      [-0.609, 0.674, 0.95, 0.26],
      [-0.454, 0.596, 0.939, 0.253],
      [-0.285, 0.52, 0.854, 0.213],
      [-0.134, 0.603, 0.755, 0.153],
    ]);
    shell(
      body,
      screen,
      [
        [-0.824, 0.873, 0.899, 0.094],
        [-0.731, 0.853, 0.974, 0.154],
        [-0.554, 0.892, 1.069, 0.167],
        [-0.431, 0.943, 1.093, 0.153],
        [-0.413, 1.083, 1.092, 0.141],
      ],
      0.86,
    );
    oval(body, black, 0, 0.801, -0.918, 0.107, 0.034, 0.012);
    shell(body, paint, [
      [-0.429, 0.364, 0.717, 0.181],
      [-0.359, 0.206, 0.777, 0.243],
      [-0.205, 0.153, 0.756, 0.247],
      [-0.059, 0.156, 0.593, 0.182],
      [0.137, 0.17, 0.205, 0.134],
    ]);
    for (let s of [-1, 1]) {
      stripe(body, trim, s, [
        [0.205, 0.846, -0.818],
        [0.205, 0.832, -0.818],
        [0.267, 0.788, -0.6],
        [0.267, 0.75, -0.6],
        [0.259, 0.726, -0.425],
        [0.259, 0.674, -0.425],
        [0.258, 0.72, -0.24],
        [0.258, 0.676, -0.24],
        [0.221, 0.75, -0.07],
        [0.221, 0.739, -0.07],
      ]);
      stripe(body, paint, s, [
        [0.246, 0.66, -0.396],
        [0.227, 0.334, -0.396],
        [0.256, 0.698, -0.306],
        [0.245, 0.209, -0.306],
        [0.253, 0.647, -0.176],
        [0.228, 0.163, -0.176],
        [0.214, 0.522, -0.092],
        [0.208, 0.166, -0.092],
        [0.195, 0.273, 0.038],
        [0.182, 0.172, 0.038],
      ]);
      stripe(body, black, s, [
        [0.257, 0.622, -0.353],
        [0.257, 0.612, -0.353],
        [0.263, 0.643, -0.298],
        [0.263, 0.408, -0.298],
        [0.259, 0.657, -0.211],
        [0.259, 0.574, -0.211],
        [0.247, 0.663, -0.138],
        [0.247, 0.644, -0.138],
      ]);
      stripe(body, black, s, [
        [0.245, 0.251, -0.326],
        [0.245, 0.221, -0.326],
        [0.254, 0.244, -0.214],
        [0.253, 0.157, -0.214],
        [0.218, 0.23, -0.074],
        [0.217, 0.158, -0.074],
        [0.19, 0.205, 0.15],
        [0.184, 0.164, 0.15],
      ]);
      stripe(body, trim, s, [
        [0.252, 0.265, -0.306],
        [0.252, 0.253, -0.306],
        [0.253, 0.275, -0.214],
        [0.253, 0.245, -0.214],
        [0.222, 0.235, -0.074],
        [0.221, 0.224, -0.074],
        [0.192, 0.212, 0.08],
        [0.191, 0.208, 0.08],
      ]);
      for (let n = 0; n < 3; n++)
        rod(
          body,
          steel,
          [s * 0.265, 0.477 + n * 0.051, -0.299],
          [s * 0.265, 0.514 + n * 0.039, -0.258],
          0.005,
        );
      for (let [x, y, z] of [
        [0.267, 0.73, -0.55],
        [0.259, 0.654, -0.349],
        [0.256, 0.295, -0.26],
        [0.216, 0.232, -0.07],
      ])
        oval(body, alloy, s * x, y, z, 0.005, 0.007, 0.007);
      for (let j = 0; j < 6; j++) {
        let a = (j * PI) / 3;
        oval(
          body,
          alloy,
          s * 0.208,
          0.412 + 0.061 * Math.sin(a),
          0.061 * Math.cos(a),
          0.006,
          0.007,
          0.007,
        );
      }
      rod(
        body,
        alloy,
        [s * 0.169, 0.499, 0.09],
        [s * 0.185, 0.43, 0.169],
        0.011,
      );
      rod(
        body,
        steel,
        [s * 0.201, 0.406, 0.208],
        [s * 0.191, 0.52, 0.273],
        0.013,
      );
    }
  } else {
    shell(body, paint, [
      [-0.733, 0.689, 0.732, 0.067],
      [-0.633, 0.664, 0.863, 0.177],
      [-0.484, 0.678, 0.927, 0.17],
      [-0.419, 0.78, 0.89, 0.107],
    ]);
    box(body, screen, 0, 0.77, -0.707, 0.225, 0.092, 0.062);
    shell(body, trim, [
      [-0.387, 0.25, 0.364, 0.125],
      [-0.237, 0.14, 0.298, 0.209],
      [0.121, 0.183, 0.207, 0.153],
    ]);
    for (let s of [-1, 1])
      oval(body, trim, s * 0.187, 0.719, -0.27, 0.042, 0.11, 0.15);
  }
  for (let s of [-1, 1])
    stripe(body, trim, s, [
      [0.164, 0.76, 0.362],
      [0.164, 0.747, 0.362],
      [0.177, 0.841, 0.542],
      [0.177, 0.799, 0.542],
      [0.138, 0.946, tail - 0.1],
      [0.138, 0.909, tail - 0.1],
      [0.059, 0.953, tail - 0.019],
      [0.059, 0.944, tail - 0.019],
    ]);
  batch(body);
  let torso,
    helmet,
    arms = [];
  if (withRider) {
    const suit = metal(
      kit.part === 8 ? 0x265fc9 : kit.suit || 0x19242e,
      0.08,
      0.54,
    );
    torso = group(lean, 0, 0.895, 0.24);
    oval(torso, suit, 0, 0.02, 0.014, 0.171, 0.125, 0.194);
    oval(torso, suit, 0, 0.206, -0.209, 0.197, 0.148, 0.325).rotation.x = 0.66;
    oval(torso, black, 0, 0.299, -0.14, 0.12, 0.058, 0.212).rotation.x = 0.68;
    for (let i = 0; i < 3; i++)
      rod(
        torso,
        i === 0 ? trim : alloy,
        [-0.075, 0.297 + i * 0.033, -0.047 - i * 0.042],
        [0.075, 0.297 + i * 0.033, -0.047 - i * 0.042],
        0.008,
      );
    for (let i = 0; i < 4; i++)
      oval(
        torso,
        black,
        0,
        0.079 + i * 0.014,
        0.134 - i * 0.009,
        0.092,
        0.01,
        0.021,
      );
    for (let s of [-1, 1]) {
      oval(torso, paint, 0.136 * s, 0.297, -0.328, 0.103, 0.106, 0.127);
      hose(
        torso,
        trim,
        0.015,
        [s * 0.158, 0.09, 0.04],
        [s * 0.181, 0.23, -0.074],
        [s * 0.205, 0.324, -0.237],
        [s * 0.157, 0.389, -0.32],
      );
      const knee = [s * 0.281, 0.617, -0.107],
        hip = [s * 0.091, 0.9, 0.231],
        ankle = [s * 0.222, 0.475, 0.23];
      rod(lean, suit, hip, knee, 0.11, 0.082);
      oval(lean, black, ...knee, 0.09, 0.092, 0.093);
      oval(lean, paint, s * 0.35, 0.62, -0.101, 0.03, 0.068, 0.067);
      rod(lean, suit, knee, ankle, 0.082, 0.055);
      const boot = kit.part === 5 ? solid(0xf6f4eb) : black;
      oval(lean, boot, s * 0.227, 0.454, 0.152, 0.069, 0.052, 0.132);
      rod(lean, boot, ankle, [s * 0.246, 0.544, 0.079], 0.064, 0.077);
      const hand = [s * 0.275, handle + 0.019, -0.35];
      oval(
        lean,
        kit.part === 4 ? solid(0xea2626) : black,
        ...hand,
        0.057,
        0.042,
        0.056,
      );
      const elbow = [s * 0.303, 1.004, -0.146];
      rod(lean, suit, elbow, hand, 0.069, 0.046);
      oval(lean, trim, ...elbow, 0.074, 0.069, 0.073);
      arms.push(
        rod(lean, suit, elbow, [s * 0.181, 1.203, -0.085], 0.067, 0.09),
      );
    }
    helmet = group(torso, 0, 0.449, -0.46);
    oval(helmet, paint, 0, 0, 0, 0.143, 0.159, 0.176);
    oval(helmet, screen, 0, 0.002, -0.049, 0.147, 0.085, 0.153);
    oval(helmet, black, 0, -0.085, -0.061, 0.139, 0.065, 0.133);
    oval(helmet, trim, 0, 0.123, 0.014, 0.039, 0.04, 0.117);
    oval(helmet, black, 0, -0.098, 0.065, 0.102, 0.083, 0.094);
    for (let s of [-1, 1]) {
      hose(
        helmet,
        trim,
        0.009,
        [s * 0.024, 0.143, -0.058],
        [s * 0.096, 0.092, 0.055],
        [s * 0.068, 0.003, 0.153],
        [s * 0.01, -0.038, 0.174],
      );
      oval(helmet, black, s * 0.14, 0, 0.009, 0.009, 0.03, 0.03);
    }
    oval(helmet, black, 0, -0.077, 0.125, 0.084, 0.018, 0.035);
    batch(torso);
    batch(helmet);
  }
  batch(lean);
  return {
    root,
    lean,
    body,
    wheels,
    torso,
    arms,
    lamp,
    update(p, roll) {
      lean.rotation.z = -p.lean;
      body.position.y = -p.fork * 0.54;
      body.rotation.x = -p.fork * 0.68;
      for (let w of wheels) w.rotation.x = -roll;
      lamp.color.set(p.brake ? 0xff7452 : 0xed1514);
      if (torso) {
        torso.rotation.x = p.tuck ? 0.21 : exposed ? -0.21 : -0.045;
        torso.position.x = p.lean * 0.068;
        torso.position.y = 0.895 - p.fork * 0.5;
      }
    },
  };
}
