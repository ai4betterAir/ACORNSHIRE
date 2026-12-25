import { grade, surface } from "./motion.js";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { dyes, exitDistance } from "./model";
const gold = "#ffb42a",
  wood = "#98542a",
  tan = "#dd9755",
  white = "#fff2cd",
  brown = "#613117",
  grass = "#76ad24",
  coral = "#ed4421";
let renderer;
function init() {
  if (renderer) return;
  renderer = new T.WebGLRenderer({
    canvas: document.getElementById("world"),
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
}
const scene = new T.Scene();
let camera,
  hero,
  mode,
  frustum,
  props,
  peerModels = new Map();
let width = 0,
  height = 0;
export function resize() {
  width = innerWidth;
  height = innerHeight;
  if (!renderer) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75, 1800 / width));
  renderer.setSize(width, height, false);
  if (!camera) return;
  const a = width / height;
  if (camera.isPerspectiveCamera) {
    camera.aspect = a;
    camera.fov = a < 0.9 ? 72 : 56;
  } else {
    frustum = mode === "studio" ? Math.max(15, 17.5 / a) : 10;
    camera.left = (-frustum * a) / 2;
    camera.right = -camera.left;
    camera.top = frustum / 2;
    camera.bottom = -camera.top;
  }
  camera.updateProjectionMatrix();
}
const group = (parent, x = 0, y = 0, z = 0) => {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
};
function mesh(p, geo, col, x, y, z) {
  const m = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({
      color: col,
      roughness: 0.68,
      metalness: col === gold ? 0.32 : 0.02,
      side: T.DoubleSide,
    }),
  );
  m.position.set(x, y, z);
  p.add(m);
  return m;
}
function box(p, c, x, y, z, w, h, d, r = 0) {
  return mesh(
    p,
    r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
    c,
    x,
    y,
    z,
  );
}
function oval(p, c, x, y, z, w, h = w, d = w) {
  const m = mesh(p, new T.SphereGeometry(1, 18, 12), c, x, y, z);
  m.scale.set(w, h, d);
  return m;
}
const cyl = (p, c, x, y, z, r, b, h, s = 18) =>
  mesh(p, new T.CylinderGeometry(r, b, h, s), c, x, y, z);
const hoop = (p, c, x, y, z, r, t) =>
  mesh(p, new T.TorusGeometry(r, t, 9, 40), c, x, y, z);
// Small-scale material variations on baked parts, in model space.
function finishSurface(mat) {
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying vec3 localPoint;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n localPoint=position;",
      );
    shader.fragmentShader =
      "varying vec3 localPoint;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
      #include <color_fragment>
      vec3 q=fract(floor(localPoint*195.)*vec3(.1031,.1030,.0973));
      q+=dot(q,q.yxz+33.33);
      float grain=fract((q.x+q.y)*q.z);
      float glow=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),3.);
      diffuseColor.rgb*=.94+.12*grain;
      diffuseColor.rgb+=.04*glow;
    `,
      );
  };
}
function randomFor(seed) {
  let n = seed;
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return n / 4294967296;
  };
}
const materials = new Map();
function paint(id, size, draw) {
  if (materials.has(id)) return materials.get(id);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  draw(canvas.getContext("2d"), size, randomFor(8235));
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  materials.set(id, map);
  return map;
}
function halo() {
  return paint("glow", 128, (c, n) => {
    const a = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [v, o] of [
      [0, 1],
      [0.22, 0.81],
      [0.55, 0.28],
      [1, 0],
    ])
      a.addColorStop(v, "rgba(255,255,255," + o + ")");
    c.fillStyle = a;
    c.fillRect(0, 0, n, n);
  });
}
function glow(p, x, y, z, size, color, opacity) {
  const m = new T.Sprite(
    new T.SpriteMaterial({
      map: halo(),
      color,
      transparent: true,
      opacity,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
  p.add(m);
  m.position.set(x, y, z);
  m.scale.setScalar(size);
  return m;
}
function shadow(p, y, size) {
  const s = mesh(p, new T.CircleGeometry(size, 32), brown, 0, y, 0);
  s.rotation.x = -Math.PI / 2;
  s.material.transparent = true;
  s.material.map = halo();
  s.scale.set(1.95, 1.32, 1);
  s.material.opacity = 0.76;
  s.material.depthWrite = false;
  return s;
}
function dispose(g) {
  g.traverse((o) => {
    o.geometry?.dispose();
    o.material?.dispose();
  });
  g.removeFromParent();
}
// Bake rigid parts into a single draw call while leaving animated joints free.
function bake(g) {
  const list = [],
    kill = [];
  g.updateWorldMatrix(true, true);
  const inverse = g.matrixWorld.clone().invert();
  g.traverse((m) => {
    if (!m.isMesh || m.material.transparent) return;
    let geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, m.matrixWorld));
    geo.deleteAttribute("uv");
    const a = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < a.length; i += 3) m.material.color.toArray(a, i);
    geo.setAttribute("color", new T.BufferAttribute(a, 3));
    list.push(geo);
    kill.push(m);
  });
  if (!list.length) return;
  const all = mergeGeometries(list);
  kill.forEach(dispose);
  list.forEach((a) => a.dispose());
  const m = mesh(g, all, "white", 0, 0, 0);
  m.material.vertexColors = true;
  m.material.roughness = 0.47;
  finishSurface(m.material);
  return m;
}
// Curved ribs and raised hems share one surface, so the seams follow the billow.
const tau = 2 * Math.PI;
const sides = [-1, 1];
const V = (x, y, z) => new T.Vector3(x, y, z);
function line(g, c, points, r, steps = 8) {
  const path = new T.CatmullRomCurve3(points);
  return mesh(g, new T.TubeGeometry(path, steps, r, 6, false), c, 0, 0, 0);
}
function bar(g, c, a, b, r) {
  const mid = a.clone().lerp(b, 0.5);
  const m = cyl(g, c, mid.x, mid.y, mid.z, r, r, a.distanceTo(b), 8);
  m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}
function fabric(g, c, fn, nu, nv) {
  const pos = [],
    idx = [];
  for (let i = 0; i <= nu; i++)
    for (let j = 0; j <= nv; j++) {
      const k = pos.length / 3,
        n = k + nv + 1;
      pos.push(...fn(i / nu, j / nv).toArray());
      if (i < nu && j < nv) idx.push(k, n, n + 1, k, n + 1, k + 1);
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return mesh(g, geo, c, 0, 0, 0);
}
function kite(p, tint) {
  const wing = group(p);
  const colour = new T.Color(tint);
  const highlight = colour.clone().lerp(new T.Color("#ffd089"), 0.12);
  const border = colour.clone().multiplyScalar(0.53);
  for (const s of sides) {
    const point = (u, v) => {
      const rib = Math.sin(Math.PI * 5 * u) ** 2;
      return V(
        s * 2.87 * u,
        3.14 -
          0.54 * u * u +
          0.22 * Math.sin(Math.PI * v) * (1 - u * 0.77) +
          0.065 * rib * Math.sin(Math.PI * v) -
          0.23 * v,
        -1.48 + 2.28 * u + v * (2.21 - 1.86 * u - 0.135 * rib),
      );
    };
    for (let i = 0; i < 5; i++) {
      const panel = (u, v) => point((i + u) / 5, v);
      fabric(
        wing,
        [highlight, colour, white, colour, highlight][i],
        (u, v) => panel(u, v * 0.9),
        6,
        8,
      );
      fabric(wing, white, (u, v) => panel(u, 0.9 + v * 0.025), 6, 1);
      fabric(wing, border, (u, v) => panel(u, 0.925 + v * 0.075), 6, 2);
      const stitch = Array.from({ length: 9 }, (_, j) => panel(0, j / 8));
      line(wing, i === 0 ? gold : tan, stitch, i === 0 ? 0.027 : 0.012);
      line(
        wing,
        gold,
        Array.from({ length: 7 }, (_, j) => panel(j / 6, 1)),
        0.017,
      );
    }
    line(wing, brown, [point(0, 0), point(0.55, 0), point(1, 0)], 0.05, 14);
    line(
      wing,
      gold,
      [point(0, 0), point(0.55, 0), point(1, 0)].map((v) =>
        v.add(V(0, 0.029, 0)),
      ),
      0.035,
      14,
    );
    bar(wing, wood, point(1, 0), point(1, 1), 0.045);
    const grip = V(s * 0.55, 2.08, -0.17);
    bar(wing, brown, grip, point(0.23, 0.6), 0.035);
    bar(wing, tan, grip, point(0.8, 0.18), 0.014);
    bar(wing, white, grip, point(0.93, 0.91), 0.009);
    bar(wing, gold, grip, point(0.47, 0.04), 0.018);
    for (const i of [0.2, 0.4, 0.6, 0.8, 1]) {
      const v = point(i, 1);
      oval(wing, gold, v.x, v.y, v.z, 0.033);
    }
    const tip = point(1, 1);
    for (const j of [0, 1]) {
      fabric(
        wing,
        j === 0 ? gold : tint,
        (u, v) =>
          tip
            .clone()
            .add(
              V(
                s * (0.09 * u + v * 0.09 + 0.085 * Math.sin(6 * u + j)),
                0.04 - 0.13 * u - 0.15 * j * u + 0.055 * Math.sin(9 * u),
                u * (0.87 - j * 0.25),
              ),
            ),
        12,
        1,
      );
    }
  }
  bar(wing, brown, V(-0.85, 2.08, -0.17), V(0.85, 2.08, -0.17), 0.052);
  for (const s of sides)
    bar(wing, gold, V(s * 0.75, 2.08, -0.17), V(s * 0.83, 2.08, -0.17), 0.065);
  bake(wing);
  return wing;
}
function courier(parent, look, fly = false) {
  const [hat, scarf, coat, bag, sail] = look.map((i) => dyes[i]);
  const root = group(parent),
    body = group(root),
    legs = [],
    arms = [];
  for (const side of [-1, 1]) {
    const l = group(root, 0.212 * side, 0.77, 0);
    legs.push(l);
    oval(l, coat, 0, -0.2, 0, 0.213, 0.335, 0.225);
    cyl(l, wood, 0, -0.505, 0, 0.16, 0.17, 0.36);
    cyl(l, brown, 0, -0.39, 0, 0.2, 0.194, 0.095);
    cyl(l, gold, 0, -0.404, 0, 0.205, 0.205, 0.028);
    box(l, wood, 0, -0.62, -0.06, 0.36, 0.24, 0.52, 0.075);
    box(l, brown, 0, -0.73, -0.06, 0.38, 0.08, 0.54, 0.035);

    const arm = group(root, 0.414 * side, 1.33, 0);
    arms.push(arm);
    arm.rotation.z = side * (fly ? 2.92 : 0.23);
    if (fly) arm.rotation.x = -0.295;
    oval(arm, white, 0, -0.22, 0, 0.155, 0.345, 0.162);
    cyl(arm, wood, 0, -0.482, 0, 0.143, 0.127, 0.119);
    cyl(arm, gold, 0, -0.44, 0, 0.15, 0.15, 0.033);
    oval(arm, brown, 0, -0.605, 0, 0.132, 0.17, 0.128);
    oval(arm, brown, -0.091 * side, -0.58, -0.056, 0.073, 0.1, 0.075);
    bake(arm);
  }
  cyl(body, coat, 0, 0.963, 0, 0.365, 0.535, 0.94, 28);
  cyl(body, "#784120", 0, 0.493, 0, 0.536, 0.536, 0.018, 32);
  for (let i = 0; i < 26; i++) {
    const a = (i * Math.PI) / 13;
    box(
      body,
      gold,
      0.53 * Math.sin(a),
      0.525,
      0.53 * Math.cos(a),
      0.063,
      0.013,
      0.016,
    ).rotation.y = a;
  }
  for (const l of legs) {
    for (let i = 0; i < 5; i++)
      box(l, "#3e241b", 0, -0.777, 0.125 - i * 0.095, 0.3, 0.025, 0.055, 0.01);
    for (let y of [-0.44, -0.584]) {
      cyl(l, "#5d2911", 0, y, 0, 0.189, 0.19, 0.044);
      box(l, gold, 0, y, 0.189, 0.081, 0.047, 0.018);
    }
    bake(l);
  }
  cyl(body, gold, 0, 0.563, 0, 0.525, 0.53, 0.017, 28);
  cyl(body, brown, 0, 1.016, 0, 0.454, 0.457, 0.13);
  box(body, gold, 0, 1.02, -0.454, 0.16, 0.13, 0.057, 0.022);
  // Opaque dome, single unbroken visor and brass fittings on every side.
  oval(body, hat, 0, 1.937, 0, 0.56, 0.562, 0.544);
  oval(body, "#0c3140", 0, 1.89, -0.263, 0.488, 0.315, 0.342);
  hoop(body, gold, 0, 1.93, 0, 0.548, 0.027).rotation.y = Math.PI / 2;
  cyl(body, brown, 0, 1.643, 0, 0.49, 0.45, 0.04, 38);
  cyl(body, gold, 0, 1.682, 0, 0.519, 0.496, 0.061, 38);
  for (const s of [-1, 1]) {
    oval(body, gold, 0.545 * s, 1.91, 0, 0.086, 0.192, 0.192);
    oval(body, hat, 0.595 * s, 1.91, 0, 0.055, 0.145, 0.145);
    for (const y of [1.76, 2.075]) oval(body, gold, 0.299 * s, y, 0.438, 0.026);
    box(body, wood, s * 0.286, 1.223, 0.012, 0.107, 0.535, 0.697, 0.048);
  }
  const leather = look[3] === 0 ? tan : bag;
  box(body, leather, 0, 1.115, 0.477, 0.835, 0.73, 0.387, 0.112);
  box(body, brown, 0, 1.05, 0.674, 0.74, 0.384, 0.13, 0.06);
  box(body, leather, 0, 1.12, 0.745, 0.75, 0.212, 0.105, 0.048);
  box(body, coral, 0, 1.393, 0.651, 0.602, 0.291, 0.223, 0.04);
  box(body, white, 0, 1.399, 0.769, 0.038, 0.294, 0.022);
  box(body, white, 0, 1.405, 0.77, 0.602, 0.038, 0.024);
  for (const s of [-1, 1]) {
    box(body, wood, 0.227 * s, 1.02, 0.805, 0.085, 0.314, 0.03, 0.013);
    box(body, gold, 0.227 * s, 1.053, 0.826, 0.11, 0.107, 0.03, 0.017);
  }
  for (const x of [-1, 1]) {
    oval(body, gold, x * 0.19, 1.092, 0.847, 0.024);
    oval(body, leather, x * 0.392, 1.055, 0.55, 0.11, 0.151, 0.112);
    hoop(body, tan, x * 0.405, 1.105, 0.672, 0.095, 0.025);
    hoop(body, white, x * 0.064, 1.534, 0.761, 0.067, 0.012).scale.y = 0.6;
  }
  for (let i = 0; i < 3; i++)
    cyl(body, scarf, 0, 1.495 + 0.061 * i, 0, 0.43, 0.46, 0.102, 32);
  // Stitched pack flap, journal, rolled canvas and brass clasp.
  for (const s of sides) {
    for (let i = 0; i < 7; i++)
      box(
        body,
        "#ffdf91",
        s * (0.051 + i * 0.043),
        1.189,
        0.799,
        0.026,
        0.009,
        0.008,
      );
    for (let i = 0; i < 3; i++) {
      const a = s * (0.2 + 0.12 * i);
      line(
        body,
        "#7c4a2e",
        [
          V(a * 0.13, 2.486, 0.055),
          V(a * 0.76, 2.315, 0.35),
          V(a, 1.961, Math.sqrt(0.544 ** 2 - a * a)),
          V(a * 0.86, 1.72, Math.sqrt(0.505 ** 2 - (a * 0.86) ** 2)),
        ],
        0.006,
        14,
      );
    }
    box(body, "#612f16", s * 0.226, 0.993, 0.825, 0.068, 0.146, 0.014, 0.006);
    box(body, gold, s * 0.226, 1.057, 0.838, 0.027, 0.068, 0.014);
    for (let i = 0; i < 4; i++)
      box(body, white, s * 0.226, 0.926 + 0.023 * i, 0.84, 0.015, 0.008, 0.007);
  }
  cyl(body, "#e6b96f", -0.46, 1.22, 0.515, 0.068, 0.068, 0.55, 14).rotation.z =
    0.15;
  for (let y of [1.04, 1.365])
    cyl(
      body,
      brown,
      -0.46 + (1.22 - y) * 0.15,
      y,
      0.516,
      0.075,
      0.075,
      0.046,
      14,
    );
  for (let i = 0; i < 3; i++)
    cyl(
      body,
      [brown, wood, gold][i],
      0,
      1.76 + 0.025 * i,
      0,
      0.546,
      0.546,
      0.028,
      38,
    );
  bake(body);
  const ribbon = group(root, -0.28, 1.57, 0.33);
  for (let i = 0; i < 2; i++) {
    const edge = (u, v) =>
      V(
        -1.24 * u + 0.18 * u * v,
        0.04 + (0.16 - i * 0.205) * u + Math.sin(u * 6 + i) * 0.077 - v * 0.132,
        0.32 * u + Math.sin(5 * u) * 0.08 + 0.09 * i,
      );
    fabric(ribbon, scarf, edge, 18, 4);
    for (let j of [0, 1])
      line(
        ribbon,
        tan,
        Array.from({ length: 14 }, (_, k) => edge(k / 13, j)),
        0.009,
        16,
      );
  }
  bake(ribbon);
  const wing = fly ? kite(root, sail) : null;
  return { root, legs, arms, ribbon, wing };
}
function piece(p, type) {
  const g = group(p);
  if (type === 0 || type === 1) {
    for (const x of [-0.4, 0.4])
      for (const z of [-0.39, 0.39])
        cyl(g, wood, x, 0.081, z, 0.073, 0.084, 0.214, 8);
    for (let i = 0; i < 5; i++)
      box(
        g,
        i % 2 ? tan : "#c77d42",
        0,
        0.19,
        -0.4 + i * 0.2,
        0.96,
        0.13,
        0.185,
      );
    for (const x of [-0.437, 0.437]) box(g, gold, x, 0.21, 0, 0.068, 0.144, 1);
    for (const x of [-0.433, 0.433])
      for (const z of [-0.37, 0.37]) oval(g, brown, x, 0.29, z, 0.028);
    for (let j = 0; j < 5; j++) {
      for (let i = 0; i < 3; i++)
        box(
          g,
          j % 2 ? "#b87844" : "#9c5422",
          Math.cos(j * 7 + i) * 0.125,
          0.258,
          -0.456 + j * 0.2 + i * 0.046,
          0.22 + (i % 3) * 0.092,
          0.005,
          0.009,
        );
    }
    if (type === 1) {
      for (let j = 0; j < 3; j++)
        for (const side of sides) {
          box(
            g,
            white,
            side * 0.114,
            0.27,
            -0.205 + 0.244 * j,
            0.29,
            0.014,
            0.063,
          ).rotation.y = -side * 0.48;
        }
      g.rotation.x = 0.42;
      g.position.y = 0.17;
    }
  } else if (type === 2) {
    cyl(g, "#016771", 0, 0.142, 0, 0.485, 0.485, 0.25);
    hoop(g, gold, 0, 0.27, 0, 0.454, 0.055).rotation.x = Math.PI / 2;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const blade = mesh(
        g,
        new T.SphereGeometry(1, 10, 6),
        "#3df1fb",
        Math.sin(a) * 0.248,
        0.29,
        Math.cos(a) * 0.248,
      );
      blade.scale.set(0.066, 0.04, 0.151);
      blade.rotation.y = a + 0.216;
    }
    cyl(g, "#8c5621", 0, 0.122, 0, 0.496, 0.496, 0.054);
    cyl(g, gold, 0, 0.31, 0, 0.135, 0.12, 0.12);
  } else if (type === 3) {
    cyl(g, wood, 0.416, 0.66, 0, 0.06, 0.061, 1.32);
    box(g, wood, 0.172, 1.31, 0, 0.68, 0.105, 0.137);
    cyl(g, gold, 0, 1.21, 0, 0.05, 0.05, 0.172);
    hoop(g, gold, 0, 0.78, 0, 0.41, 0.07);
    hoop(g, "#fff386", 0, 0.78, 0.052, 0.382, 0.016);
    for (const y of [0.19, 1.22, 1.36])
      cyl(g, gold, 0.416, y, 0, 0.074, 0.074, 0.052, 8);
    for (const s of sides)
      box(g, "#36e6f1", s * 0.407, 0.78, 0.058, 0.073, 0.073, 0.04).rotation.z =
        0.785;
  } else if (type === 4) {
    cyl(g, wood, 0, 0.58, 0, 0.043, 0.04, 1.16);
    fabric(
      g,
      coral,
      (u, v) =>
        V(u * 0.56, 1.11 - 0.35 * v - 0.05 * u, 0.056 * Math.sin(u * 7)),
      9,
      2,
    );
    oval(g, gold, 0, 1.19, 0, 0.068);
    cyl(g, gold, 0, 0.07, 0, 0.084, 0.14, 0.14);
    box(g, white, 0.25, 0.91, 0.064, 0.112, 0.112, 0.02).rotation.z = 0.785;
  } else {
    for (let x of [-0.46, 0.46]) cyl(g, wood, x, 0.56, 0, 0.071, 0.072, 1.12);
    for (const x of sides)
      for (const y of [0.13, 1.04, 1.32])
        cyl(g, gold, x * 0.46, y, 0, 0.092, 0.092, 0.067);
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 8; i++)
        box(
          g,
          (i + j) % 2 ? white : coral,
          -0.46 + 0.132 * i,
          1.092 + j * 0.133,
          0,
          0.132,
          0.133,
          0.17,
        );
  }
  return g;
}
export function viewPeer(p) {
  const narrow = innerWidth / innerHeight < 0.9;
  let x = p.x;

  if (narrow && p.guide && p.id === 1) x = 0.265;
  if (narrow && p.guide && p.id === 2) x = 0.733;
  return {
    ...p,
    x,
    foot: 0.85 - 0.34 * p.z,
    size: (1.8 - 1.31 * p.z) * (narrow ? 0.61 : 0.9),
  };
}
// Draw turf once, preserving a flat twelve-cell surface for accurate picking.
function lawn(base) {
  const map = paint("turf", 1024, (c, n, rnd) => {
    const pitch = n / 12;
    const light = c.createLinearGradient(0, 0, n, n);
    light.addColorStop(0, "#8eb835");
    light.addColorStop(0.44, "#8bb431");
    light.addColorStop(1, "#51922b");
    c.fillStyle = light;
    c.fillRect(0, 0, n, n);
    for (let i = 0; i < 480; i++) {
      const x = n * rnd(),
        y = n * rnd(),
        r = 55 + 75 * rnd(),
        g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, i % 2 ? "#cee15536" : "#21561c24");
      g.addColorStop(1, "#78972600");
      c.fillStyle = g;
      c.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    for (let i = 0; i < 62000; i++) {
      c.fillStyle = ["#193d2960", "#b3dd4266", "#ecf45984", "#31771780"][i % 4];
      c.fillRect(rnd() * n, rnd() * n, 1 + rnd() * 2, rnd() * 8);
    }
    for (let i = 0; i < 12; i++) {
      for (let j = 0; j < 12; j++) {
        const x = i * pitch,
          y = j * pitch;
        if ((i + j) % 2 === 0) {
          c.fillStyle = "#fff3871a";
          c.fillRect(x, y, pitch, pitch);
        }
        c.lineWidth = 2;
        c.strokeStyle = "#ecffb78c";
        c.strokeRect(x + 1, y + 1, pitch - 2, pitch - 2);
        c.fillStyle = "#fff7b0";
        c.fillRect(x - 3, y - 3, 6, 6);
      }
    }
    for (let i = 0; i < 4; i++) {
      const edge = c.createLinearGradient(0, 0, 0, 38);
      edge.addColorStop(0, "#21451488");
      edge.addColorStop(1, "#30481000");
      c.fillStyle = edge;
      c.fillRect(0, 0, n, 38);
      c.translate(n, 0);
      c.rotate(Math.PI / 2);
    }
  });
  const surface = mesh(scene, new T.PlaneGeometry(12, 12), "#efffd6", 0, 0, 0);
  surface.rotation.x = -Math.PI / 2;
  surface.material.map = map;
  const rnd = randomFor(78);
  for (let i = 0; i < 4; i++) {
    const side = group(base);
    side.rotation.y = (i * Math.PI) / 2;
    for (let j = 0; j < 30; j++) {
      const x = (j - 14.5) * 0.41;
      const r = 0.23 + 0.28 * rnd();
      const stone = mesh(
        side,
        new T.DodecahedronGeometry(r, 0),
        ["#545358", "#706254", "#987551", "#5a6e50"][j % 4],
        x,
        -0.83,
        6.25,
      );
      stone.scale.y = 1.5 + rnd() * 1.85;
      stone.rotation.y = rnd() * 4;
      for (let k = 0; k < 5; k++) {
        const b = mesh(
          side,
          new T.IcosahedronGeometry(0.09 + rnd() * 0.11, 0),
          ["#477d16", "#29783e", "#82a424", "#8fb62c"][k % 4],
          x + rnd() * 0.3,
          0.49,
          6.26 + rnd() * 0.15,
        );
        b.scale.y = 0.45 + rnd();
      }
      if (j % 3 === 0) {
        for (let k = 0; k < 6; k++) {
          const v = mesh(
            side,
            new T.IcosahedronGeometry(0.1 - k * 0.009, 0),
            k % 2 ? "#65a822" : "#46791d",
            x + Math.sin(k * 3) * 0.094,
            0.34 - 0.144 * k,
            6.53,
          );
          v.scale.y = 1.44;
        }
      }
    }
    for (let j = 0; j < 4; j++) {
      const post = group(side, (j - 1.5) * 3.8, 0.47, 6.19);
      cyl(post, brown, 0, 0.28, 0, 0.076, 0.093, 0.61, 9);
      for (const y of [0.12, 0.42, 0.56])
        cyl(post, gold, 0, y, 0, 0.093, 0.093, 0.047, 10);
      oval(post, "#ffcf56", 0, 0.64, 0, 0.096);
      if (j !== 3)
        line(
          post,
          "#9f6935",
          [V(0, 0.46, 0), V(1.9, 0.16, 0), V(3.8, 0.46, 0)],
          0.022,
          10,
        );
    }
  }
  bake(base);
}
function studio(course, sel) {
  const base = group(scene, 0, -0.5, 0);
  box(base, "#897969", 0, -0.6, 0, 12.4, 1.5, 12.4, 0.52);
  box(base, grass, 0, 0.2, 0, 12.45, 0.57, 12.45, 0.29);
  for (let edge = 0; edge < 4; edge++) {
    const row = group(base);
    row.rotation.y = (edge * Math.PI) / 2;
    for (let i = 0; i < 21; i++) {
      const x = (i - 10) * 0.587;
      const rock = mesh(
        row,
        new T.DodecahedronGeometry(0.69 + (i % 4) * 0.093),
        ["#886043", "#ac815e", "#8c7054"][i % 3],
        x,
        -0.91,
        5.97,
      );
      rock.scale.y = 0.88 + (i % 3) * 0.32;
      rock.rotation.z = i;
      mesh(
        row,
        new T.IcosahedronGeometry(0.319, 1),
        i % 2 ? "#69971b" : "#84bd22",
        x,
        0.251,
        6.052,
      );
      for (let j = 0; j < 3; j++) {
        const pos = x + 0.117 * j;
        mesh(
          row,
          new T.IcosahedronGeometry(0.06 + 0.027 * (i % 3), 0),
          "#5e982a",
          pos,
          0.529,
          6.054,
        );
        if ((i + edge) % 3 === 1)
          mesh(
            row,
            new T.IcosahedronGeometry(0.065, 0),
            ["#fff1c1", "#ff87c5", "#ffac01"][j],
            pos,
            0.639,
            6.064,
          );
      }
    }
  }
  lawn(base);
  scene.fog = null;
  updatePlot(course, sel);
}
export function updatePlot(course, sel) {
  if (props) dispose(props);
  props = group(scene);
  course.forEach(([x, z, t, r], i) => {
    const g = group(props, x - 5.5, 0, z - 5.5);
    shadow(g, 0.016, 0.48);
    const shade = shadow(g, 0.013, 0.34);
    shade.position.x = 0.28;
    shade.position.z = -0.16;
    piece(g, t);
    g.rotation.y = (r * Math.PI) / 2;
    if (i === sel) box(g, "#07eafa", 0, 0.035, 0, 1, 0.06, 1);
  });
  bake(props);
}
export function cell(e) {
  const ray = new T.Raycaster();
  ray.setFromCamera(
    new T.Vector2((e.clientX / width) * 2 - 1, 1 - (e.clientY / height) * 2),
    camera,
  );
  const v = ray.ray.intersectPlane(
    new T.Plane(new T.Vector3(0, 1, 0), 0),
    new T.Vector3(),
  );
  if (v && Math.max(Math.abs(v.x), Math.abs(v.z)) < 6)
    return [Math.floor(v.x + 6), Math.floor(v.z + 6)];
}
let balloons = [],
  drifts = [],
  sparkles,
  beacon,
  backdrop;
function balloon(p, tint, x, y, z, r) {
  const b = group(p, x, y, z);
  b.scale.setScalar(r);
  const shape = (u, v) => {
    const a = u * tau,
      w =
        Math.sin(0.18 + v * 2.93) *
        (0.65 + 0.64 * v) *
        (1 + 0.019 * Math.cos(16 * a));
    return V(w * Math.sin(a), v * 2.27 - 1, w * Math.cos(a));
  };
  for (let i = 0; i < 16; i++) {
    fabric(b, i % 2 ? white : tint, (u, v) => shape((i + u) / 16, v), 3, 14);
    if (i % 2)
      bar(
        b,
        wood,
        shape(i / 16, 0.2),
        V(
          0.13 * Math.sin((i * tau) / 16),
          -1.57,
          0.13 * Math.cos((i * tau) / 16),
        ),
        0.012,
      );
  }
  cyl(b, tan, 0, -1.61, 0, 0.17, 0.145, 0.21, 10);
  for (const y of [-1.7, -1.53, -1.02, 1.27])
    cyl(b, brown, 0, y, 0, 0.169, 0.17, 0.05);
  bake(b);
  balloons.push([b, y]);
}
function clouds() {
  const puff = paint("mist", 256, (c, n, rnd) => {
    for (let j = 0; j < 300; j++) {
      let x = 20 + rnd() * 216,
        y = 125 + (rnd() - 0.5) * (80 - Math.abs(x - 128) * 0.53);
      const radius = 5 + rnd() * 26,
        gr = c.createRadialGradient(x, y, 0, x, y, radius);
      gr.addColorStop(0, "rgba(255,255,252,.3)");
      gr.addColorStop(1, "rgba(230,251,255,0)");
      c.fillStyle = gr;
      c.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
    }
  });
  for (let i = 0; i < 24; i++) {
    const c = new T.Sprite(
      new T.SpriteMaterial({
        map: puff,
        opacity: 0.63,
        transparent: true,
        depthWrite: false,
        fog: false,
      }),
    );
    c.position.set(
      (i % 2 ? 1 : -1) * (8 + ((i * 11) % 22)),
      -5 - (i % 5),
      -i * 8 + 4,
    );
    c.scale.set(13 + (i % 6) * 2.8, 6 + (i % 3), 1);
    scene.add(c);
    drifts.push([c, c.position.x]);
  }
}
function tower(d) {
  const g = group(scene, 0, -3, -d - 20);
  cyl(g, "#713e20", 0, -1, 0, 7, 6.5, 1.5, 32);
  cyl(g, tan, 0, -0.17, 0, 7.1, 7.1, 0.34, 32);
  for (let i = 0; i < 20; i++) {
    const a = (tau * i) / 20;
    cyl(g, brown, 6.9 * Math.sin(a), -2.6, 6.9 * Math.cos(a), 0.24, 0.28, 7);
    cyl(g, gold, 6.9 * Math.sin(a), 0.65, 6.9 * Math.cos(a), 0.26, 0.26, 0.16);
  }
  for (let i = 0; i < 5; i++)
    cyl(
      g,
      i % 2 ? coral : white,
      0,
      1.24 + i * 2.46,
      0,
      3.13 - i * 0.32,
      3.46 - i * 0.32,
      2.47,
      32,
    );
  for (let y of [4, 7, 10]) {
    const z = 3.46 - y * 0.13;
    oval(g, "#0f5062", 0, y, z, 0.36, 0.53, 0.12);
    hoop(g, gold, 0, y, z + 0.06, 0.38, 0.06).scale.y = 1.42;
  }
  for (const y of [12.3, 14.6]) cyl(g, "#124453", 0, y, 0, 2.5, 2.23, 0.35, 28);
  cyl(g, "#ffdb58", 0, 13.5, 0, 1.58, 1.58, 2.2);
  for (let i = 0; i < 16; i++) {
    const a = (i * tau) / 16;
    cyl(
      g,
      "#074352",
      2.35 * Math.sin(a),
      12.94,
      2.35 * Math.cos(a),
      0.05,
      0.05,
      0.93,
      6,
    );
    if (i % 2 === 0)
      cyl(
        g,
        "#0b4552",
        1.65 * Math.sin(a),
        13.45,
        1.65 * Math.cos(a),
        0.1,
        0.12,
        2.2,
        8,
      );
  }
  hoop(g, "#124453", 0, 13.41, 0, 2.35, 0.072).rotation.x = Math.PI / 2;
  cyl(g, coral, 0, 15.39, 0, 0.29, 2.48, 1.5, 32);
  oval(g, gold, 0, 16.23, 0, 0.26);
  bake(g);
  beacon = glow(g, 0, 13.54, 2.24, 9, "#ffda72", 0.83);
}
// The rail posts and cables give a close reference for speed on launch.
function pontoon(z, launch) {
  const pier = group(scene, 0, launch ? -1.2 : -2.75, z);
  const rand = randomFor(319);
  const boards = launch ? 12 : 24;
  for (let i = 0; i < boards; i++) {
    const t = i * 0.61;
    box(
      pier,
      ["#a9663c", "#bb7545", "#d88e59", "#c6804a"][i % 4],
      0,
      0,
      t,
      8.24,
      0.24,
      0.595,
    );
    for (const x of [-3.43, -2.93, 2.93, 3.43])
      cyl(pier, brown, x, 0.127, t, 0.042, 0.042, 0.019, 7);
    for (let j = 0; j < 10; j++) {
      const x = 6 * rand() - 3;
      box(
        pier,
        j % 2 ? "#a55d32" : "#e5935a",
        x,
        0.128,
        t + rand() * 0.5 - 0.25,
        0.15 + rand() * 1.37,
        0.005,
        0.013,
      );
    }
  }
  for (const s of sides) {
    box(
      pier,
      brown,
      3.65 * s,
      -0.36,
      (boards - 1) * 0.305,
      0.47,
      0.55,
      boards * 0.62,
    );
    box(
      pier,
      gold,
      3.73 * s,
      0.13,
      (boards - 1) * 0.305,
      0.09,
      0.02,
      boards * 0.61,
    );
    for (let i = 0; i < boards; i += 6) {
      const post = group(pier, 3.93 * s, 0, i * 0.61);
      cyl(post, wood, 0, -0.24, 0, 0.201, 0.262, 3.55, 12);
      for (let j = 0; j < 5; j++)
        cyl(
          post,
          j === 4 ? gold : "#ffdc91",
          0,
          1 + j * 0.091,
          0,
          0.226,
          0.226,
          0.08,
          14,
        );
      cyl(post, brown, 0, 1.56, 0, 0.196, 0.257, 0.18, 12);
      if (i + 6 < boards)
        line(
          post,
          "#efc478",
          [V(0, 1.22, 0), V(0, 0.69, 1.83), V(0, 1.22, 3.66)],
          0.066,
          12,
        );
      if (i === 0 || (!launch && i === 18)) {
        cyl(post, brown, 0, 2.7, 0, 0.054, 0.078, 2.25, 10);
        oval(post, gold, 0, 3.87, 0, 0.13);
        fabric(
          post,
          s > 0 ? "#008185" : coral,
          (u, v) =>
            V(
              s * u * 1.61,
              3.62 - v * 0.86 * (1 - u) - 0.15 * u,
              0.16 * Math.sin(7 * u),
            ),
          10,
          1,
        );
        fabric(
          post,
          white,
          (u, v) =>
            V(
              s * (0.21 + 0.13 * u),
              3.62 -
                v * 0.86 * (1 - (0.21 + 0.13 * u) / 1.61) -
                (0.15 * (0.21 + 0.13 * u)) / 1.61,
              0.16 * Math.sin((7 * (0.21 + 0.13 * u)) / 1.61) + 0.014,
            ),
          4,
          1,
        );
      }
    }
  }
  bake(pier);
  if (launch) shadow(pier, 0.146, 1.18).position.z = 1.55;
}
function race(f, look) {
  pontoon(-1.75, true);
  pontoon(-exitDistance(f.mode) - 14, false);
  const dusk = f.mode === 1;
  scene.fog = new T.FogExp2(dusk ? "#f6d1a4" : "#9adaff", 0.0078);
  balloons = [];
  drifts = [];
  clouds();
  for (let i = 0; i < 6; i++)
    balloon(
      scene,
      [coral, "#007c88", "#f6a112", "#b52630"][(i + f.mode) % 4],
      (i % 2 ? 1 : -1) * (18 + ((i * 17 + f.mode * 11) % 13)),
      [7, 12, 8, 5, 14, 8][i],
      -22 - 25 * i,
      1.89 + ((i * 11) % 6) * 0.25,
    );
  tower(exitDistance(f.mode));
  hero = courier(scene, look, true);
  backdrop = document.querySelector("#backdrop");
  const rnd = randomFor(32);
  const points = new T.BufferGeometry(),
    dots = [];
  for (let i = 0; i < 420; i++)
    dots.push((rnd() - 0.5) * 47, -3 + rnd() * 12, -rnd() * 170);
  points.setAttribute("position", new T.Float32BufferAttribute(dots, 3));
  sparkles = new T.Points(
    points,
    new T.PointsMaterial({
      color: "#fffad3",
      map: halo(),
      size: 0.14,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  scene.add(sparkles);
  f.route.forEach((o) => {
    const m = group(scene, o.x, 0, -o.d);
    if (f.mode === 2) {
      const chest = group(m, 0, 1.34, 0);
      box(chest, "#602707", 0, -0.2, 0, 2.18, 1.26, 1.36, 0.09);
      for (let i = 0; i < 4; i++)
        box(
          chest,
          i % 2 ? tan : wood,
          0,
          -0.61 + i * 0.27,
          0,
          2.16,
          0.255,
          1.42,
          0.024,
        );
      cyl(chest, "#884421", 0, 0.34, 0, 0.67, 0.67, 2.13, 24).rotation.z =
        Math.PI / 2;
      for (const side of sides) {
        const x = 0.85 * side;
        box(chest, gold, x, -0.19, 0, 0.18, 1.3, 1.49, 0.033);
        cyl(chest, gold, x, 0.35, 0, 0.72, 0.72, 0.18, 24).rotation.z =
          Math.PI / 2;
        for (const y of [-0.55, -0.05, 0.34])
          oval(chest, white, x, y, 0.751, 0.053);
      }
      for (const y of [-0.74, 0.315])
        box(chest, gold, 0, y, 0, 2.22, 0.11, 1.47, 0.03);
      box(chest, gold, 0, 0.25, 0.756, 0.58, 0.55, 0.11, 0.06);
      oval(chest, brown, 0, 0.3, 0.816, 0.083);
      box(chest, brown, 0, 0.21, 0.823, 0.093, 0.16, 0.013);
      hoop(chest, gold, 0, -1.04, 0, 1.21, 0.044).rotation.x = Math.PI / 2;
      glow(m, 0, 1.6, -0.9, 5, "#ffe88b", 0.56);
      glow(m, -0.7, 2.35, 0.71, 1.54, white, 0.95);
    } else if (o.type === 3) {
      const g = group(m, 0, 1.6, 0);
      hoop(g, "#a75107", 0, 0, 0, 2.4, 0.211);
      hoop(g, "#ffb109", 0, 0, 0.052, 2.4, 0.182);
      hoop(g, "#fff5a5", 0, 0, 0.177, 2.32, 0.065);
      hoop(g, "#ffdf55", 0, 0, 0.118, 2.55, 0.04);
      for (let i = 0; i < 12; i++) {
        const a = (tau * i) / 12,
          x = 2.4 * Math.sin(a),
          y = 2.4 * Math.cos(a);
        const cap = group(g, x, y, 0.17);
        cap.rotation.z = -a;
        box(cap, gold, 0, 0, 0, 0.18, 0.49, 0.18, 0.045);
        if (i % 3 === 0) {
          box(cap, "#0a8991", 0, 0, 0.1, 0.28, 0.28, 0.13, 0.02).rotation.z =
            Math.PI / 4;
          box(cap, white, 0, 0, 0.18, 0.12, 0.12, 0.04).rotation.z =
            Math.PI / 4;
        }
      }
      glow(m, -1.72, 3.28, 0.32, 1.85, "#fff9af", 1);
      glow(m, 1.74, -0.09, 0.35, 1.03, "#ffe27d", 1);
    } else {
      const prop = piece(m, o.type);
      prop.scale.setScalar(4);
      prop.position.y = -1.5;
      prop.rotation.y = (o.rot * Math.PI) / 2;
    }
    bake(m);
    o.model = m;
    if (o.type === 3) {
      const pulse = new T.Mesh(
        new T.TorusGeometry(f.mode === 2 ? 1.4 : 2.36, 0.052, 5, 48),
        new T.MeshBasicMaterial({
          color: "#fff397",
          transparent: true,
          depthWrite: false,
        }),
      );
      pulse.position.set(o.x, 1.6, -o.d);
      scene.add(pulse);
      pulse.visible = false;
      o.pulse = pulse;
    }
  });
}
function flightPose(f, time, narrow) {
  const g = hero.root,
    v = f.velocity / 8;
  const bob = 0.049 * Math.sin(time * 2.4);
  const bank = -0.32 * v + 0.02 * Math.sin(time * 1.8);
  g.position.set(f.x, 0.06 + f.y + bob, -f.d);
  g.rotation.set(-0.32, -v * 0.24, bank, "YXZ");
  hero.wing.rotation.x = 0.37 + 0.022 * Math.sin(time * 3.5);
  // Keep the control frame attached to the pilot as the canopy pitches.
  const pitch = hero.wing.rotation.x;
  hero.wing.position.set(
    0,
    1.965 - (2.08 * Math.cos(pitch) + 0.17 * Math.sin(pitch)),
    -0.18 - 2.08 * Math.sin(pitch) + 0.17 * Math.cos(pitch),
  );
  hero.legs.forEach((l, i) => {
    l.rotation.x = -0.67 + 0.09 * Math.sin(4 * time + i * Math.PI);
    l.rotation.z = (i ? 1 : -1) * 0.1;
  });
  hero.ribbon.rotation.z = 0.13 * Math.sin(time * 8);
  hero.ribbon.rotation.y = 0.64 + Math.sin(5 * time) * 0.12;
  for (const o of f.route) {
    const distance = o.d - f.d;
    // Let the hit flare take over from the gate as the camera flies through it.
    o.model.visible = !o.hit && distance > -3 && distance < 130;
    if (o.pulse) {
      const t = -distance / 5;
      o.pulse.visible = !!o.hit && t >= 0 && t < 1;
      if (o.pulse.visible) {
        o.pulse.scale.setScalar(1 + 0.85 * t);
        o.pulse.material.opacity = 1 - t;
      }
    }
    if (f.mode === 2 && o.model.visible) {
      o.model.position.y = Math.sin(o.d + time * 2.5) * 0.16;
      o.model.rotation.y = 0.32 * Math.sin(time * 0.85 + o.d);
    }
  }
  for (const [b, y] of balloons)
    b.position.y = y + 0.55 * Math.sin(time * 0.46 + b.position.x);
  for (const [c, x] of drifts) {
    c.position.x = x + Math.sin(time * 0.37 + x);
    c.material.opacity =
      0.49 * Math.max(0, 1 - Math.abs(c.position.z + f.d + 16) / 46);
  }
  beacon.material.opacity = 0.74 + 0.23 * Math.sin(time * 4);
  sparkles.position.y = 0.4 * Math.cos(time);
  const dz = narrow ? Math.max(9.55, 4.89 / (width / height)) : 7.98;
  camera.position.set(
    f.x * 0.93,
    5.36 + f.y * 0.73 + (dz - 7.98) * 0.26,
    dz - f.d,
  );
  camera.lookAt(f.x * 0.82 + v * 0.98, 0.03 + f.y * 0.7, -f.d - 15);
  camera.rotateZ(time ? bank * 0.095 : 0);
  if (time)
    backdrop.style.transform =
      "translate3d(" +
      -0.2 * f.x +
      "%," +
      (0.63 * f.y - 0.96) +
      "%,0) scale(1.065)";
  else backdrop.style.transform = "none";
}
export function setup(name, state) {
  mode = name;
  if (!renderer && name === "start") return;
  try {
    init();
  } catch {
    document.getElementById("game").innerHTML =
      "<dialog open><h2>3D graphics unavailable</h2><p>Spoolwing needs WebGL 2. Open the game in a recent browser with hardware acceleration enabled.</p></dialog>";
    throw Error("WebGL 2 unavailable");
  }
  while (scene.children.length) dispose(scene.children[0]);
  if (backdrop) backdrop.style.removeProperty("transform");
  backdrop = null;
  balloons = [];
  drifts = [];
  sparkles = null;
  beacon = null;
  hero = null;
  props = null;
  peerModels.clear();
  scene.fog = null;
  const warm = mode === "flight" && state.f.mode === 1;
  const sun = new T.DirectionalLight(
    warm ? "#ffdaac" : "#fff3d4",
    warm ? 2.56 : 2.12,
  );
  sun.position.set(-6, 8, 2);
  const rim = new T.DirectionalLight("#fff1c4", 2.15);
  rim.position.set(3, 5, -6);
  scene.add(new T.HemisphereLight("#fffaff", "#ffe4be", 1.06), sun, rim);
  camera =
    mode === "flight"
      ? new T.PerspectiveCamera(56, 1, 0.1, 280)
      : new T.OrthographicCamera(-5, 5, 5, -5, 0.1, 150);
  resize();
  if (mode === "studio") {
    studio(state.course, state.sel);
  } else if (mode === "flight") race(state.f, state.look);
  else if (["harbour", "courier", "island"].includes(mode)) {
    hero = courier(scene, state.look);
    shadow(hero.root, 0, 0.49);
    if (mode === "courier" && state.item === 4)
      kite(hero.root, dyes[state.look[4]]);
  }
  renderer.clear();
}
export function draw(s, time) {
  const aspect = width / height,
    narrow = aspect < 0.9;
  if (mode === "flight") {
    flightPose(s.f, time, narrow);
  } else if (mode === "studio") {
    camera.position.set(7, 13, 17);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    camera.translateY(-frustum * (narrow ? 0.033 : 0.057));
  } else if (hero) {
    camera.position.set(0, 2, 20);
    camera.lookAt(0, 0, 0);
    const move = mode === "harbour",
      ward = mode === "courier",
      jump = move ? s.jump : 0;
    let scale = ward
      ? narrow
        ? 1.37
        : 2.55
      : move
        ? (1.79 - 1.31 * s.p.z) * (narrow ? 0.61 : 0.965)
        : narrow
          ? 0.77
          : 1.12;
    if (ward && s.item === 4)
      scale = Math.min(scale, aspect * (narrow ? 1.7 : 0.92));
    const x = ward ? (narrow ? 0.5 : 0.255) : move ? s.p.x : 0.505;
    const y = ward
      ? narrow
        ? 0.442
        : 0.82
      : move
        ? 0.85 - 0.34 * s.p.z
        : 0.813;
    function pose(m, x, y, scale, angle, walk, jump) {
      m.root.position.set((x - 0.5) * 10 * aspect, (0.5 - y) * 10 + jump, 0);
      m.root.scale.setScalar(scale);
      m.root.rotation.y = angle;
      m.legs.forEach(
        (l, i) =>
          (l.rotation.x = walk
            ? Math.sin(time * 11 + i * Math.PI) * 0.55
            : jump
              ? -0.6
              : 0),
      );
      m.arms.forEach(
        (arm, i) =>
          (arm.rotation.x = walk
            ? -Math.sin(time * 11 + i * Math.PI) * 0.39
            : 0),
      );
      m.ribbon.rotation.z = 0.067 * Math.sin(time * 4);
    }
    pose(
      hero,
      x,
      y,
      scale,
      ward ? s.angle : move ? s.heading : 0,
      s.walk,
      jump,
    );
    if (move) {
      for (const [id, other] of peerModels)
        if (!s.peers.some((p) => p.id === id)) {
          dispose(other.root);
          peerModels.delete(id);
        }
      for (const other of s.peers) {
        if (peerModels.get(other.id)?.palette !== other.look.join(",")) {
          if (peerModels.has(other.id)) dispose(peerModels.get(other.id).root);
          peerModels.set(other.id, {
            ...courier(scene, other.look),
            palette: other.look.join(","),
          });
        }
        const view = viewPeer(other);
        pose(
          peerModels.get(other.id),
          view.x,
          view.foot,
          view.size,
          0,
          false,
          other.jump || 0,
        );
      }
    }
  } else return;
  renderer.render(scene, camera);
}

// Beacon Run campaign. Distances use the same units as the courier models.
let craft, wheels, waterSurface, wake, roadShadow, localGates, guide;
const sea = "#038288",
  iron = "#163842";
export const turnAt = (d, short) =>
  short
    ? 4.2 * Math.sin(d * 0.058) + 1.18 * Math.sin(d * 0.115)
    : 3.25 * Math.sin(d * 0.035);
function pathStrip(g, color, f, a, b, y, from, to, n = 30) {
  fabric(
    g,
    color,
    (u, v) => {
      const d = from + u * (to - from);
      return V(turnAt(d, f.fast) + a + (b - a) * v, y + grade(d, f), -d);
    },
    n,
    1,
  );
}
function bridge(g, f) {
  const short = f.fast,
    end = f.finish + 12,
    track = group(g);
  for (let i = 0; i < Math.ceil((end + 12) / 0.82); i++) {
    const a = i * 0.82 - 12,
      x = turnAt(a, short),
      base = grade(a, f);
    pathStrip(
      track,
      short
        ? ["#708593", "#718f9c", "#7b96a1"][i % 3]
        : ["#b47646", "#ce9152", "#d9a166", "#bf8759"][i % 4],
      f,
      -5,
      5,
      0,
      a,
      a + 0.795,
      1,
    );
    if (i % 3 !== 0)
      for (const s of sides)
        pathStrip(
          track,
          white,
          f,
          1.45 * s - 0.045,
          1.45 * s + 0.045,
          0.024,
          a,
          a + 0.82,
          1,
        );
    for (const s of sides) {
      if (i % 7 === 0) {
        cyl(
          track,
          short ? iron : brown,
          x + s * 4.83,
          base + 0.07,
          -a,
          0.12,
          0.145,
          2.04,
          8,
        );
        cyl(track, gold, x + s * 4.83, base + 1.08, -a, 0.14, 0.14, 0.168, 10);
        if (i % 21 === 0) {
          cyl(track, wood, x + s * 4.83, base + 1.9, -a, 0.05, 0.05, 1.82, 8);
          fabric(
            track,
            s === -1 ? coral : sea,
            (u, v) =>
              V(
                x + s * (4.83 + 1.3 * u),
                base + 2.76 - 0.75 * (1 - u) * v,
                -a + 0.16 * Math.sin(6 * u),
              ),
            7,
            1,
          );
        }
      }
    }
  }
  for (const s of sides) {
    pathStrip(track, gold, f, 4.46 * s, 4.62 * s, 0.025, -12, end, 130);
    for (let h of [0.42, 0.9])
      line(
        track,
        h === 0.9 ? white : tan,
        Array.from({ length: 65 }, (_, j) => {
          const d = -12 + (j * (end + 12)) / 64;
          return V(turnAt(d, short) + 4.83 * s, h + grade(d, f), -d);
        }),
        0.05,
        115,
      );
  }
  bake(track);
}
function buggy(parent, c) {
  const chassis = group(parent);
  wheels = [];
  box(chassis, iron, 0, 0.48, 0, 1.88, 0.42, 2.67, 0.15);
  box(chassis, c, 0, 0.77, 0.02, 1.96, 0.37, 2.8, 0.12);
  box(chassis, gold, 0, 0.92, 0.02, 2, 0.072, 2.8, 0.03);
  box(chassis, wood, 0, 1.02, 0.78, 1.66, 0.32, 0.31, 0.075);
  for (let i = 0; i < 5; i++)
    box(chassis, i % 2 ? tan : wood, 0, 0.98, -1.14 + i * 0.5, 1.8, 0.08, 0.48);
  for (let s of sides) {
    box(chassis, coral, 0.708 * s, 0.715, 1.414, 0.32, 0.155, 0.082, 0.036);
    box(chassis, tan, 0.85 * s, 1.075, 0.06, 0.174, 0.211, 2.49, 0.07);
    for (let z of [-0.86, 0.86]) {
      const w = group(parent, s * 1.028, 0.474, z);
      wheels.push(w);
      for (const [color, r, len] of [
        [iron, 0.462, 0.316],
        [tan, 0.34, 0.342],
        [gold, 0.142, 0.408],
      ]) {
        cyl(w, color, 0, 0, 0, r, r, len, 20).rotation.z = Math.PI / 2;
      }
      for (let a = 0; a < 6; a++)
        box(w, white, 0.177 * s, 0, 0, 0.024, 0.61, 0.046).rotation.x =
          (a * Math.PI) / 6;
      bake(w);
    }
  }
  box(chassis, white, 0, 0.721, 1.43, 0.54, 0.218, 0.041, 0.013);
  box(chassis, sea, 0, 0.721, 1.465, 0.133, 0.133, 0.041).rotation.z = 0.785;
  bake(chassis);
  roadShadow = shadow(scene, 0.018, 1.08);
}
function skiff(parent, c, makeWake = true) {
  const hull = group(parent);
  for (const s of sides) {
    const pos = (u, v) =>
      V(
        s * (1.27 - 0.42 * u) * (1 - 0.976 * Math.pow(v, 3)),
        0.92 - u * 1.27 + 0.53 * v * v,
        1.87 - 4.58 * v,
      );
    fabric(hull, c, pos, 4, 28);
    for (const [t, color, r] of [
      [0.02, tan, 0.097],
      [0.15, white, 0.052],
      [0.287, gold, 0.037],
    ]) {
      line(
        hull,
        color,
        Array.from({ length: 24 }, (_, i) => pos(t, i / 23)),
        r,
        32,
      );
    }
    for (let i = 0; i < 3; i++)
      oval(hull, white, s * 1.19, 0.48, 1.52 - 0.76 * i, 0.15, 0.26, 0.16);
  }
  box(hull, c, 0, 0.47, 1.83, 2.36, 0.815, 0.138, 0.064);
  box(hull, tan, 0, 0.9, 1.86, 2.65, 0.13, 0.19, 0.055);
  for (let i = 0; i < 12; i++)
    box(
      hull,
      i % 2 ? tan : wood,
      0,
      0.53,
      1.62 - 0.314 * i,
      2.17 - 0.92 * (i / 11) ** 3,
      0.12,
      0.303,
    );
  box(hull, iron, 0, 0.481, 2.054, 0.632, 0.884, 0.49, 0.088);
  for (let i = 0; i < 3; i++)
    box(hull, gold, 0, 0.542 + i * 0.099, 2.315, 0.423, 0.044, 0.038);
  for (const x of [-0.787, 0.787]) {
    hoop(hull, coral, x, 0.532, 1.964, 0.286, 0.083);
    for (let k = -1; k <= 1; k += 2)
      box(hull, white, x, 0.531 + k * 0.286, 1.964, 0.115, 0.171, 0.169);
  }
  bake(hull);
  if (!makeWake) return;
  wake = group(scene);
  for (let i = 0; i < 46; i++) {
    const b = mesh(wake, new T.CircleGeometry(1, 9), "#ccffff", 0, 0, 0);
    b.rotation.x = -Math.PI / 2;
    b.material.transparent = true;
    b.material.depthWrite = false;
  }
}
function ocean(g, f) {
  waterSurface = new T.Mesh(
    new T.PlaneGeometry(96, 260, 96, 320),
    new T.ShaderMaterial({
      uniforms: { t: { value: 0 }, warm: { value: f.level === 2 ? 1 : 0 } },
      transparent: true,
      depthWrite: false,
      vertexShader:
        "uniform float t;varying vec3 pos;void main(){vec4 w=modelMatrix*vec4(position,1.); w.y+=.115*sin(w.z*.89+w.x*.49+2.06*t)+.075*sin(w.x*1.33-w.z*.55+t*1.73); pos=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
      fragmentShader: `uniform float t;uniform float warm;varying vec3 pos;
      void main(){
      vec2 p=pos.xz;
      float d=length(cameraPosition-pos);
      float a=sin(p.y*3.4+sin(p.x*1.9+t)+1.4*t)+.53*sin(p.x*3.8+p.y*5.-t*1.5)+.24*sin(12.*p.y+t+cos(5.*p.x+2.*t));
      float b=sin(1.4*p.x+.75*p.y+.7*t);
      float shine=.15*max(0.,pos.y*4.)+smoothstep(1.23,1.83,a)*(.56+.41*b);
      vec3 base=mix(vec3(.018,.37,.52),vec3(.03,.76,.76),.43+.23*a+.13*b);
      base=mix(base,vec3(.13,.31,.39),warm*.62);
      float fade=pos.y<-.4?1.-smoothstep(6.,17.,length(p)):1.-smoothstep(11.,49.,d);
      gl_FragColor=vec4(base+vec3(.67,.78,.68)*shine,.92*fade);
      }`,
    }),
  );
  waterSurface.rotation.x = -Math.PI / 2;
  waterSurface.position.z = -86;
  g.add(waterSurface);
  if (f.kind === "fly") {
    waterSurface.position.y = -0.69;
    waterSurface.scale.y = 0.18;
    waterSurface.position.z = 6;
    return;
  }
  const markers = group(g);
  for (let d = 4; d < f.finish + 3; d += 9)
    for (const s of sides) {
      const x = turnAt(d, f.fast) + 5.18 * s;
      cyl(markers, s === -1 ? coral : sea, x, 0.37, -d, 0.163, 0.43, 0.813, 10);
      cyl(markers, white, x, 0.45, -d, 0.255, 0.292, 0.168, 10);
      oval(markers, gold, x, 0.864, -d, 0.15);
    }
  bake(markers);
}
function spoolGate(o, f) {
  const g = group(
    scene,
    turnAt(o.d, f.fast) + o.lane * 2.92,
    grade(o.d, f) + (o.high ? 3.76 : 1.68),
    -o.d,
  );
  const frame = group(g);
  const rim = o.slow ? "#ff5317" : o.high ? "#23ffff" : gold;
  hoop(frame, "#723711", 0, 0, 0, 1.48, 0.115);
  hoop(frame, rim, 0, 0, 0.044, 1.48, 0.106);
  hoop(frame, white, 0, 0, 0.12, 1.442, 0.034);
  for (const s of sides) {
    box(frame, iron, s * 1.49, 0, 0, 0.25, 0.25, 0.25, 0.025).rotation.z = 0.78;
    box(frame, rim, s * 1.49, 0, 0.132, 0.14, 0.14, 0.022).rotation.z = 0.78;
  }
  if (o.slow) {
    for (const side of sides)
      box(frame, white, side * 0.16, 1, 0.16, 0.17, 0.47, 0.1);
  }
  if (o.high) {
    for (let s of sides)
      box(
        frame,
        white,
        0.155 * s,
        0.938,
        0.14,
        0.445,
        0.106,
        0.091,
      ).rotation.z = -s * 0.641;
  }
  bake(frame);
  const reel = group(g);
  cyl(reel, sea, 0, 0, 0, 0.262, 0.262, 0.505);
  for (let j = -2; j <= 2; j++)
    cyl(reel, "#ffc321", 0, j * 0.078, 0, 0.295, 0.295, 0.062);
  for (let s of sides) cyl(reel, brown, 0, 0.257 * s, 0, 0.385, 0.385, 0.078);
  bake(reel);
  glow(g, 0, 0, -0.3, 1.86, "#ffd85a", 0.76);
  return { g, reel };
}
// The same fittings are mounted in the workshop and on the moving vehicle.
function outfit(parent, kind, rig, c) {
  if (!rig) return;
  const kit = group(parent),
    accent = rig === 1 ? sea : "#79397d";
  for (const s of sides) {
    if (kind === "boat") {
      if (rig === 1) {
        for (const z of [-0.7, 1.1])
          bar(kit, gold, V(0.91 * s, 0.72, z), V(1.66 * s, 0.3, z), 0.061);
        oval(kit, c, 1.66 * s, 0.21, 0.16, 0.21, 0.23, 1.72);
        for (const z of [-0.7, 1.1])
          cyl(kit, white, 1.66 * s, 0.21, z, 0.216, 0.216, 0.145).rotation.x =
            Math.PI / 2;
      } else {
        box(
          kit,
          accent,
          0.89 * s,
          0.84,
          1.83,
          0.12,
          1.06,
          0.64,
          0.055,
        ).rotation.z = -s * 0.29;
        box(kit, gold, 1.03 * s, 1.32, 1.83, 0.14, 0.092, 0.64);
      }
    } else if (kind === "drive") {
      if (rig === 2) {
        for (const z of [-0.86, 0.86]) {
          hoop(kit, gold, 1.222 * s, 0.475, z, 0.321, 0.048).rotation.y =
            Math.PI / 2;
          box(kit, accent, 1.01 * s, 0.995, z, 0.55, 0.105, 0.91, 0.04);
        }
        box(kit, iron, 0.64 * s, 1.22, 1.19, 0.058, 0.52, 0.071);
      } else {
        box(kit, accent, 1.01 * s, 0.91, 0.04, 0.29, 0.24, 2.69, 0.052);
        box(kit, gold, 1.01 * s, 0.91, 1.38, 0.31, 0.14, 0.04);
      }
    } else {
      fabric(
        kit,
        accent,
        (u, v) =>
          V(
            s * (2.8 + u * (rig === 2 ? 0.71 : 0.26) * (1 - 0.13 * v)),
            2.53 + u * (rig === 2 ? 0.21 : 0.66) - 0.19 * v,
            0.74 + v * 0.44 + u * 0.37,
          ),
        5,
        4,
      );
      bar(
        kit,
        gold,
        V(s * 2.8, 2.53, 0.74),
        V(s * (rig === 2 ? 3.51 : 3.06), rig === 2 ? 2.74 : 3.19, 1.11),
        0.034,
      );
    }
  }
  if (kind === "drive" && rig === 2)
    box(kit, c, 0, 1.48, 1.19, 1.96, 0.125, 0.33, 0.043);
  bake(kit);
}
function pinTool(root, tool) {
  const pin = group(root, 0, 1.09, 0.91);
  oval(pin, iron, 0, 0, 0, 0.158, 0.158, 0.033);
  hoop(pin, gold, 0, 0, 0.025, 0.157, 0.022);
  if (tool) {
    oval(pin, white, 0, 0, 0.03, 0.131, 0.131, 0.017);
    bar(pin, iron, V(0, 0, 0.061), V(0.067, -0.018, 0.061), 0.014);
    bar(pin, iron, V(0, 0, 0.061), V(0, 0.093, 0.061), 0.014);
  } else
    line(
      pin,
      gold,
      [
        V(-0.027, 0.098, 0.05),
        V(0.037, 0.037, 0.05),
        V(0.052, -0.064, 0.05),
        V(-0.043, -0.071, 0.05),
        V(-0.075, -0.029, 0.05),
      ],
      0.02,
      12,
    );
  bake(pin);
}
export function kitPicture(look, preview, rig, tool) {
  setup("trip", {});
  const kind = ["drive", "boat", "fly"][preview],
    fly = preview === 2,
    c = dyes[look[4]];
  camera = new T.PerspectiveCamera(34, 1.68, 0.1, 60);
  const body = courier(scene, look, fly),
    vehicle = group(scene);
  pinTool(body.root, tool);
  if (!preview) buggy(vehicle, c);
  if (preview === 1) skiff(vehicle, c);
  outfit(fly ? body.wing : vehicle, kind, rig, c);
  body.root.position.y = [0.96, 0.56, 0][preview];
  if (!fly) body.arms.forEach((a) => (a.rotation.x = 1.04));
  if (fly) body.legs.forEach((l) => (l.rotation.x = -0.5));
  camera.position.set(fly ? 3.1 : 5.4, fly ? 4.8 : 4.33, fly ? 7.76 : 5.24);
  camera.lookAt(0, 1.53, 0);
  renderer.setPixelRatio(1);
  renderer.setSize(630, 375, false);
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL();
}
function shoreline(f) {
  const rand = randomFor(f.level * 111 + (f.fast ? 6 : 19));
  const isles = group(scene);
  const alpine = f.level === 2;
  for (let i = 0; i < 11; i++) {
    const d = 12 + i * 16 + rand() * 7,
      sign = i % 2 === 0 ? -1 : 1;
    const x = turnAt(d, f.fast) + sign * (10 + rand() * 6),
      z = -d;
    const y =
      f.kind === "fly"
        ? -6 - rand() * 4
        : f.kind === "boat"
          ? 0.08
          : grade(d, f) - 2.2;
    const r = 2.35 + rand() * 1.75;

    // Irregular ledges taper below the ridge, leaving a clear navigable channel.
    const layers = alpine
      ? ["#393941", "#544d45", "#756551", "#968152"]
      : ["#75452f", "#935838", "#c58147", "#ebbc71"];
    for (let k = 0; k < 4; k++) {
      fabric(
        isles,
        layers[k],
        (u, v) => {
          const a = u * tau,
            h = (k + v) / 4;
          const ridges =
            0.93 +
            0.09 * Math.sin(a * 3 + i) +
            0.054 * Math.cos(a * 7) +
            0.074 * Math.sin(a * 12 + i);
          const radius =
            r * ridges * (0.31 + 0.73 * Math.sin(1.91 * h) + 0.036 * v);
          return V(
            x + radius * Math.cos(a),
            y - 4.3 + 5.37 * h + 0.14 * Math.sin(a * 5 + i),
            z + radius * Math.sin(a),
          );
        },
        34,
        2,
      );
    }
    cyl(
      isles,
      alpine ? "#819343" : "#74ae42",
      x,
      y + 1.07,
      z,
      r * 0.91,
      r * 0.95,
      0.33,
      22,
    );
    oval(
      isles,
      alpine ? "#96a545" : "#62ad3f",
      x,
      y + 1.15,
      z,
      r * 0.92,
      0.35,
      r * 0.91,
    );
    for (let j = 0; j < 18; j++) {
      const a = (tau * j) / 18;
      const b = mesh(
        isles,
        new T.IcosahedronGeometry(1, 0),
        ["#40733a", "#6f9b28", "#eeb640", "#589645"][j % 4],
        x + Math.cos(a) * r * 0.73,
        y + 1.04,
        z + Math.sin(a) * r * 0.7,
      );
      b.scale.set(0.22, 0.18 + (j % 5) * 0.078, 0.26);
    }
    if (f.kind === "boat") {
      for (let j = 0; j < 18; j++) {
        const a = (j * tau) / 18;
        const foam = mesh(
          isles,
          new T.IcosahedronGeometry(1, 0),
          "#a7efdb",
          x + Math.cos(a) * r,
          y + 0.055,
          z + Math.sin(a) * r * 0.93,
        );
        foam.scale.set(0.24, 0.086, 0.55);
        foam.rotation.y = -a;
      }
    }
    if (alpine) {
      for (let j = 0; j < 4; j++) {
        const tx = x + rand() * 3 - 1.5,
          tz = z + rand() * 2 - 1,
          h = 2 + rand() * 4;
        cyl(isles, brown, tx, y + 1.45, tz, 0.12, 0.22, 1.9, 7);
        for (let k = 0; k < 6; k++) {
          const radius = h * (0.253 - 0.027 * k);
          fabric(
            isles,
            ["#163f34", "#195741", "#28684c", "#397a4b", "#368655", "#6d9955"][
              k
            ],
            (u, v) => {
              const a = tau * u + k * 0.8;
              const length = radius * v * (0.86 + 0.14 * Math.cos(9 * a));
              return V(
                tx + Math.cos(a) * length,
                y +
                  1.84 +
                  h * (0.39 + k * 0.13 - 0.4 * v) +
                  0.09 * Math.cos(9 * a) * v,
                tz + Math.sin(a) * length,
              );
            },
            18,
            2,
          );
        }
      }
    } else {
      const top = V(x + 0.75 * sign, y + 5.5, z);
      line(isles, wood, [V(x, y + 0.6, z), V(x, y + 3.7, z), top], 0.19, 9);
      for (let j = 0; j < 9; j++) {
        const angle = (j * tau) / 9,
          len = 2.4 + rand();
        fabric(
          isles,
          j % 2 ? "#259447" : "#76be32",
          (u, v) => {
            const off =
              (v - 0.5) *
              Math.sin(u * Math.PI) *
              (1.12 + 0.16 * Math.cos(u * 15 * Math.PI));
            return V(
              top.x + Math.cos(angle) * u * len + Math.sin(angle) * off,
              top.y +
                Math.sin(u * 3.8) * 0.84 -
                u * 0.18 +
                Math.sin(v * Math.PI) * 0.18,
              z + Math.sin(angle) * u * len - Math.cos(angle) * off,
            );
          },
          21,
          2,
        );
      }
    }
  }
  bake(isles);
}
export function loadLeg(f) {
  setup("trip", {});
  camera = new T.PerspectiveCamera(56, 1, 0.1, 260);
  resize();
  scene.fog = new T.FogExp2(f.level === 2 ? "#ffe8be" : "#abe9ff", 0.0095);
  hero = courier(scene, f.look, f.kind === "fly");
  pinTool(hero.root, f.tool);
  const c = dyes[f.look[4]];
  craft = group(scene);
  roadShadow = null;
  wake = null;
  waterSurface = null;
  if (f.kind === "boat") {
    ocean(scene, f);
    skiff(craft, c);
  }
  if (f.kind === "drive") {
    bridge(scene, f);
    buggy(craft, c);
  }
  if (f.kind === "fly") {
    clouds();
    if (!f.level) {
      pontoon(-2, true);
      buggy(craft, c);
    } else {
      ocean(scene, f);
      skiff(craft, c);
      outfit(craft, "boat", f.rig, c);
    }
  }
  if (f.level > 0) shoreline(f);
  if (f.level > 0 && f.kind === "fly") {
    // Gold fabric streamers track the last few metres of each wing tip.
    f.tails = sides.map((side) => {
      const geo = new T.PlaneGeometry(1, 1, 1, 13);
      const tail = mesh(scene, geo, "#ffbb24", 0, 0, 0);
      tail.frustumCulled = false;
      tail.material.transparent = true;
      tail.material.opacity = 0.9;
      return { tail, side, history: [] };
    });
  }
  outfit(f.kind === "fly" ? hero.wing : craft, f.kind, f.rig, c);
  for (let i = 0; i < 4; i++)
    balloon(
      scene,
      [coral, sea, gold, coral][i],
      (i % 2 ? 1 : -1) * (13 + 3 * i),
      7 + i * 1.61,
      -32 - 26 * i,
      1.92 + i * 0.15,
    );
  tower(f.finish);
  localGates = f.goals.map((o) => spoolGate(o, f));
  const end = group(
    scene,
    turnAt(f.finish, f.fast),
    grade(f.finish, f),
    -f.finish,
  );
  for (let s of sides) cyl(end, brown, 5 * s, 3, 0, 0.1, 0.154, 7.22, 9);
  for (let i = 0; i < 16; i++)
    for (let j = 0; j < 2; j++)
      box(
        end,
        (i + j) % 2 ? coral : white,
        -4.6875 + i * 0.625,
        6.09 + j * 0.36,
        0,
        0.625,
        0.36,
        0.12,
      );
  bake(end);
  guide = document.querySelector("#backdrop");
}
export function renderLeg(f, t) {
  const boat = f.kind === "boat",
    fly = f.kind === "fly",
    k = turnAt(f.d, f.fast),
    x = k + f.x;
  const bearing = Math.atan(
    (turnAt(f.d + 1, f.fast) - turnAt(f.d - 1, f.fast)) * 0.5,
  );
  const steer = 10 * Math.tanh(f.slide / 10);
  const height = grade(f.d, f);
  const slope = Math.atan(0.5 * (grade(f.d + 1, f) - grade(f.d - 1, f)));
  const yaw = -bearing - steer * 0.032;
  const dock = fly;
  const spread = dock ? T.MathUtils.smoothstep(f.launch, 0.09, 0.66) : 1;
  const lift = dock ? T.MathUtils.smoothstep(f.launch, 0.49, 1) : 1;
  const sway = dock ? 0.51 * Math.sin(lift * Math.PI) : 0;
  craft.position.set(x, boat ? surface(x, -f.d, t) : height + f.y, -f.d);
  const trim = 0.42 * (surface(x, -f.d - 1, t) - surface(x, -f.d + 1, t));
  const roll = 0.35 * (surface(x + 1, -f.d, t) - surface(x - 1, -f.d, t));
  craft.rotation.set(
    boat ? trim + 0.007 * f.speed : 0,
    yaw,
    boat ? (roll - steer * 0.024) * (f.rig === 1 ? 0.65 : 1) : 0,
    "YXZ",
  );
  const player = hero.root;
  if (fly) {
    if (dock) {
      craft.rotation.set(0, 0, 0);
      if (f.level === 0) {
        craft.position.set(0, -1.078, 0);
        roadShadow.position.set(0, -1.063, 0);
        roadShadow.material.opacity = 0.65;
        roadShadow.visible = craft.visible = f.d < 12;
      } else {
        waterSurface.material.uniforms.t.value = t;
        waterSurface.position.y = -0.69 - 2.2 * lift - f.d * 0.34;
        waterSurface.visible = f.d < 34;
        craft.visible = f.d < 12;
        craft.position.set(0, waterSurface.position.y + surface(0, 0, t), 0);
        craft.rotation.z = 0.028 * Math.sin(t * 2.48);
        craft.rotation.x = 0.04 * Math.cos(2 * t);
      }
      hero.wing.visible = f.launch > 0.075;
      hero.wing.scale.set(0.085 + 0.915 * spread, 1, 0.27 + 0.73 * spread);
      player.scale.setScalar(0.93 + 0.07 * lift);
      hero.arms.forEach((arm, i) => {
        arm.rotation.x = 1.04 - 1.335 * spread;
        arm.rotation.z = (i === 0 ? -1 : 1) * (0.23 + 2.69 * spread);
      });
    }
    player.position.set(
      x,
      f.y -
        0.105 +
        0.155 * lift +
        sway +
        (f.level ? surface(0, 0, t) * (1 - lift) : 0) +
        Math.sin(t * 2.8) * 0.04 * lift,
      -f.d,
    );
    player.rotation.set(
      -0.32 * lift + 0.017 * f.vy,
      yaw * lift,
      -steer * 0.043 + f.drift * 0.14,
      "YXZ",
    );
    hero.wing.rotation.x = 0.38 * spread;
    hero.wing.position.set(0, 0.08 * spread, 0.44 - 1.23 * spread);
    hero.legs.forEach((l) => (l.rotation.x = -0.69 * lift));
    if (f.tails) {
      hero.wing.updateWorldMatrix(true, false);
      for (const { tail, side, history } of f.tails) {
        tail.visible = f.d > 0.25;
        if (!tail.visible) continue;
        const tip = V(side * 2.84, 2.38, 1.04).applyMatrix4(
          hero.wing.matrixWorld,
        );
        if (!history.length || history[0].distanceTo(tip) > 0.17)
          history.unshift(tip);
        if (history.length > 14) history.pop();
        const pos = tail.geometry.attributes.position;
        for (let j = 0; j < 14; j++) {
          const pt = j ? history[Math.min(j, history.length - 1)] : tip;
          const width = 0.066 * (1 - j / 14);
          const y = pt.y + 0.011 * j * Math.sin(8 * t - 0.51 * j) - 0.01 * j;
          for (let i = 0; i < 2; i++)
            pos.setXYZ(j * 2 + i, pt.x + (i ? width : -width), y, pt.z);
        }
        pos.needsUpdate = true;
        tail.geometry.computeVertexNormals();
      }
    }
    for (const [cloud, x] of drifts) {
      cloud.material.opacity = 0.34;
      cloud.position.x = x + 0.4 * Math.sin(t * 0.36 + x);
    }
  } else {
    if (!boat) {
      const bounce =
        Math.sin(f.d * (f.fast ? 5.5 : 7.66)) * 0.013 * (1 - Math.min(1, f.y));
      craft.rotation.x = slope + f.vy * 0.014;
      craft.rotation.z = -steer * 0.008;
      craft.children[0].position.y = bounce;
      for (const w of wheels)
        if (w.position.z < 0) w.rotation.y = -steer * 0.022;
    }
    player.scale.setScalar(0.93);
    player.position.copy(craft.position);
    player.position.y += boat ? 0.58 : 0.94;
    player.rotation.copy(craft.rotation);
    if (!boat) {
      player.position.y += craft.children[0].position.y;
      player.rotation.z -= steer * 0.012;
      player.rotation.x -= (0.08 * f.speed) / 10;
    }
    hero.arms.forEach((l) => (l.rotation.x = 1.04));
    if (boat) {
      waterSurface.material.uniforms.t.value = t;
      // Leave each crest behind at the previous stern position as the skiff turns.
      if (!f.track) f.track = [];
      const history = f.track;
      if (!history.length || f.d - history[0].d > 0.19)
        history.unshift({ x, d: f.d });
      while (history.length > 2 && history.at(-1).d < f.d - 10) history.pop();
      wake.children.forEach((w, i) => {
        const v = (i / 46 + f.d * 0.118) % 1;
        const back = v * 7.5 + 1.13;
        const old =
          history.find((q) => q.d <= f.d - back + 1) || history.at(-1);
        const wx =
          old.x +
          (i % 2 ? 1 : -1) *
            (0.69 + 1.74 * v + 0.19 * Math.sin(i * 11 + v * 19));
        const wz = -f.d + back;
        w.position.set(wx, surface(wx, wz, t) + 0.07, wz);
        w.scale.set(0.14 + v * 0.28, 0.49 + 0.55 * v, 1);
        w.material.opacity =
          0.95 * (1 - v) * Math.min(1, f.speed / 8) * Math.min(1, f.d / back);
      });
    } else {
      roadShadow.position.set(x, height + 0.029, -f.d);
      roadShadow.rotation.x = -Math.PI / 2 + slope;
      roadShadow.material.opacity = 0.7 - 0.19 * f.y;
      wheels.forEach((w) => (w.rotation.x = -f.d / 0.47));
    }
  }
  hero.ribbon.rotation.z = 0.15 * Math.sin(t * 8) + f.drift * 0.36;
  for (let [b, y] of balloons)
    b.position.y = y + 0.49 * Math.sin(t * 0.56 + b.position.x);
  localGates.forEach(({ g, reel }, i) => {
    const o = f.goals[i],
      d = o.d - f.d;
    g.visible = i >= f.at && d > 0 && d < 90;
    reel.rotation.set(0.35, t * 2.35, 0.46);
  });
  const portrait = width / height < 0.9;
  const dz =
    (portrait ? Math.max(9.75, ((fly ? 4.85 : 3.9) * height) / width) : 8.4) +
    (boat ? 1.1 : 0);
  const h = fly ? 5.66 : boat ? 4.8 : 5.65;
  camera.position.set(
    k + 0.8 * f.x - 2.9 * bearing * lift + 2.95 * (1 - lift),
    h + height + 0.65 * f.y + 0.22 * (dz - 8.4) - 1.93 * (1 - lift),
    dz - f.d - 1.05 * (1 - lift),
  );
  camera.lookAt(
    turnAt(f.d + 10, f.fast) * lift + 0.59 * f.x,
    (boat ? -0.64 : 0.59) +
      0.6 * f.y +
      0.55 * (1 - lift) +
      0.65 * height +
      0.35 * grade(f.d + 12, f),
    -f.d - 14 * lift,
  );
  camera.rotateZ(-0.0027 * steer);
  guide.style.transform = "scale(1.055) translateX(" + -0.14 * x + "%)";
  renderer.render(scene, camera);
}

// Shared original courier and vehicle meshes for the connected valley.
export {fabric, courier, skiff, group, box, cyl, oval, hoop, bake, shadow, glow, bar, V};
