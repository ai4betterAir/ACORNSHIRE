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
  ground,
  mode,
  frustum,
  props,
  sky,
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
    camera.fov = a < 0.85 ? 72 : 56;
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
function shadow(p, y, size) {
  const s = mesh(p, new T.CircleGeometry(size, 32), brown, 0, y, 0);
  s.rotation.x = -Math.PI / 2;
  s.material.transparent = true;
  s.material.opacity = 0.26;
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
}
function kite(p, tint) {
  const g = group(p, 0, 2.62, -0.03);
  for (const side of [-1, 1]) {
    const edge = [
      [0, 0, -1.38],
      [side * 0.85, -0.1, -0.73],
      [side * 1.67, -0.21, -0.08],
      [side * 2.6, -0.38, 0.72],
    ];
    for (let i = 0; i < 3; i++) {
      const geo = new T.BufferGeometry();
      geo.setAttribute(
        "position",
        new T.Float32BufferAttribute(
          [...edge[i], ...edge[i + 1], 0, -0.04, 0.5],
          3,
        ),
      );
      geo.computeVertexNormals();
      mesh(g, geo, i === 1 ? white : tint, 0, 0, 0);
      const strip = box(
        g,
        gold,
        side * (i + 0.5) * 0.86,
        -0.04 - 0.125 * i,
        -1.06 + 0.7 * i,
        1.17,
        0.065,
        0.08,
      );
      strip.rotation.y = -side * 0.68;
      strip.rotation.z = -side * 0.13;
    }
    box(g, gold, side * 0.45, -0.32, 0, 0.055, 0.75, 0.055).rotation.z =
      side * 0.38;
  }
  box(g, brown, 0, -0.66, 0, 1.3, 0.08, 0.08);
  box(g, gold, 0, 0, -0.45, 0.08, 0.08, 1.96);
  bake(g);
  return g;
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
    bake(l);
    const arm = group(root, 0.414 * side, 1.33, 0);
    arms.push(arm);
    arm.rotation.z = side * (fly ? 3.08 : 0.23);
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
    for (let y of [-0.44, -0.584]) {
      cyl(l, "#5d2911", 0, y, 0, 0.189, 0.19, 0.044);
      box(l, gold, 0, y, 0.189, 0.081, 0.047, 0.018);
    }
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
  bake(body);
  const ribbon = group(root, -0.28, 1.57, 0.33);
  for (let i = 0; i < 2; i++) {
    const curve = new T.CatmullRomCurve3([
      new T.Vector3(0, 0, 0),
      new T.Vector3(-0.42, 0.085, 0.25),
      new T.Vector3(-0.85, -0.08 + 0.2 * i, 0.4),
      new T.Vector3(-1.19, -0.18 + 0.22 * i, 0.57),
    ]);
    const cloth = mesh(
      ribbon,
      new T.TubeGeometry(curve, 18, 0.077, 8, false),
      scarf,
      0,
      0,
      0,
    );
    cloth.scale.y = 1.29;
  }
  bake(ribbon);
  if (fly) kite(root, sail);
  return { root, legs, arms, ribbon };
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
    if (type === 1) {
      g.rotation.x = 0.42;
      g.position.y = 0.17;
    }
  } else if (type === 2) {
    cyl(g, "#016771", 0, 0.142, 0, 0.485, 0.485, 0.25);
    hoop(g, gold, 0, 0.27, 0, 0.454, 0.055).rotation.x = Math.PI / 2;
    for (let i = 0; i < 4; i++)
      box(g, "#37d9ed", 0, 0.29, 0, 0.12, 0.052, 0.773).rotation.y = i * 0.785;
    cyl(g, gold, 0, 0.31, 0, 0.135, 0.12, 0.12);
  } else if (type === 3) {
    cyl(g, wood, 0.416, 0.66, 0, 0.06, 0.061, 1.32);
    box(g, wood, 0.172, 1.31, 0, 0.68, 0.105, 0.137);
    cyl(g, gold, 0, 1.21, 0, 0.05, 0.05, 0.172);
    hoop(g, gold, 0, 0.78, 0, 0.41, 0.07);
  } else if (type === 4) {
    cyl(g, wood, 0, 0.58, 0, 0.043, 0.04, 1.16);
    box(g, coral, 0.25, 0.93, 0, 0.515, 0.331, 0.031);
  } else {
    for (let x of [-0.46, 0.46]) cyl(g, wood, x, 0.56, 0, 0.071, 0.072, 1.12);
    for (let i = 0; i < 8; i++)
      box(
        g,
        i % 2 ? white : coral,
        -0.46 + 0.132 * i,
        1.16,
        0,
        0.132,
        0.265,
        0.17,
      );
  }
  return g;
}
function island(p, r, seed, home = false) {
  const g = group(p);
  cyl(g, "#728596", 0, -r * 0.43, 0, r, 0.29 * r, 0.83 * r, 10);
  cyl(g, grass, 0, 0, 0, r, r * 1.025, r * 0.13, 12);
  for (let i = 0; i < 6; i++) {
    const x = Math.sin(i * 4 + seed) * r * 0.74,
      z = Math.cos(i * 4 + seed) * r * 0.74;
    cyl(g, wood, x, r * 0.17, z, 0.03 * r, 0.042 * r, r * 0.29, 6);
    mesh(g, new T.DodecahedronGeometry(r * 0.184), "#60ab29", x, r * 0.36, z);
  }
  if (home) {
    for (let i = 0; i < 5; i++)
      cyl(
        g,
        i % 2 ? coral : white,
        0,
        r * (0.2 + i * 0.31),
        0,
        r * (0.24 - i * 0.027),
        r * (0.267 - i * 0.027),
        r * 0.314,
      );
    cyl(g, "#0c4756", 0, 1.77 * r, 0, 0.19 * r, 0.19 * r, 0.28 * r);
    cyl(g, gold, 0, 1.77 * r, 0, 0.195 * r, 0.195 * r, 0.2 * r);
    cyl(g, coral, 0, 2 * r, 0, 0, r * 0.291, 0.23 * r);
  }
  bake(g);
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
function landscape() {
  sky = group(scene);
  for (let i = 0; i < 30; i++) {
    const c = group(
      sky,
      (i % 2 ? 1 : -1) * (11 + ((i * 8) % 31)),
      -7 - (i % 5) * 1.7,
      8 - ((i * 17) % 201),
    );
    for (let j = -2; j <= 2; j++)
      mesh(
        c,
        new T.IcosahedronGeometry(3 + ((i + j * 2 + 5) % 4), 1),
        "#fffefa",
        j * 3,
        Math.cos(j) * 1.5,
        0,
      );
  }
  bake(sky);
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
        -0.61,
        5.97,
      );
      rock.scale.y = 1 + (i % 3) * 0.45;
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
  for (let i = 0; i < 144; i++)
    box(
      base,
      ["#83b729", "#82bb29", "#91c434", "#80b928"][
        (i * 11 + Math.floor(i / 12)) % 4
      ],
      (i % 12) - 5.5,
      0.489,
      Math.floor(i / 12) - 5.5,
      0.987,
      0.018,
      0.987,
    );
  bake(base);
  ground = new T.GridHelper(12, 12, "#fff9ce", "#fff9ce");
  scene.add(ground);
  scene.fog = null;
  updatePlot(course, sel);
}
export function updatePlot(course, sel) {
  if (props) dispose(props);
  props = group(scene);
  course.forEach(([x, z, t, r], i) => {
    const g = group(props, x - 5.5, 0, z - 5.5);
    shadow(g, 0.016, 0.52);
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
function race(f, look) {
  scene.fog = new T.FogExp2("#b7edff", 0.014);
  landscape();
  for (let i = 0; i < 10; i++)
    island(scene, 3 + (i % 4), i).position.set(
      (i % 2 ? 1 : -1) * (17 + (i % 3) * 4),
      -3 + (i % 5),
      4 - i * 18,
    );
  island(scene, 8, 1, true).position.set(0, -4, -exitDistance(f.mode) - 14);
  hero = courier(scene, look, true);
  f.route.forEach((o) => {
    const m = group(scene, o.x, 0, -o.d);
    if (o.type === 3 && f.mode !== 2) {
      hoop(m, gold, 0, 1.6, 0, 2.38, 0.18);
      hoop(m, white, 0, 1.6, 0, 2.28, 0.06);
      for (let i = 0; i < 8; i++)
        oval(
          m,
          white,
          2.38 * Math.sin(0.785 * i),
          1.6 + 2.38 * Math.cos(0.785 * i),
          0,
          0.196,
        );
    } else if (f.mode === 2) {
      box(m, wood, 0, 1.15, 0, 2.15, 1.6, 1.3, 0.15);
      for (let x of [-0.8, 0.8]) box(m, gold, x, 1.15, 0, 0.175, 1.7, 1.39);
      box(m, gold, 0, 1.3, 0.68, 0.51, 0.47, 0.1);
    } else {
      const prop = piece(m, o.type);
      prop.scale.setScalar(4);
      prop.position.y = -1.5;
      prop.rotation.y = (o.rot * Math.PI) / 2;
    }
    bake(m);
    o.model = m;
  });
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
  hero = null;
  props = null;
  peerModels.clear();
  scene.fog = null;
  const sun = new T.DirectionalLight("#fff3d4", 2.12);
  sun.position.set(6, 8, 3);
  const rim = new T.DirectionalLight("#fff1c4", 2.15);
  rim.position.set(-6, 4, -6);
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
    const f = s.f;
    const g = hero.root;
    g.position.set(f.x, 0.05 + f.y, -f.d);
    g.rotation.z = -f.velocity * 0.044;
    g.rotation.x = -0.2;
    hero.legs.forEach((l) => (l.rotation.x = -1.1));
    hero.ribbon.rotation.z = 0.12 * Math.sin(time * 7);
    f.route.forEach((o) => {
      o.model.visible = !o.hit && o.d > f.d - 3;
    });
    camera.position.set(
      f.x * 0.89,
      4.25 + f.y * 0.6,
      8.5 - f.d + (narrow ? 3 : 0),
    );
    camera.lookAt(f.x * 0.74, 1 + f.y * 0.65, -f.d - 11);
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
