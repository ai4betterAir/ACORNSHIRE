import * as T from "three";
import { vehicle, V, part, box, batch, rod } from "./gp-cars.js";
import { lap, pads, clamp } from "./gp-model.js";

const path = new T.CatmullRomCurve3(
  [
    [0, 0, 0],
    [0, 0, -95],
    [45, 3, -166],
    [153, 8, -169],
    [208, 10, -84],
    [302, 5, -59],
    [360, 2, 18],
    [307, 0, 95],
    [207, 1, 99],
    [114, 4, 163],
    [14, 2, 114],
  ].map((p) => V(...p)),
  true,
);
path.arcLengthDivisions = 2500;
const scale = lap / path.getLength();
const at = (d) =>
  path.getPointAt((((d % lap) + lap) % lap) / lap).multiplyScalar(scale);
const samples = Array.from({ length: lap * 2 }, (_, i) => {
  const d = i * 0.5,
    t = at(d + 0.3)
      .sub(at(d - 0.3))
      .normalize(),
    right = V(-t.z, 0, t.x).normalize();
  return {
    pos: at(d),
    t,
    right,
    up: right.clone().cross(t),
    q: new T.Quaternion().setFromRotationMatrix(
      new T.Matrix4().makeBasis(
        right,
        right.clone().cross(t),
        t.clone().negate(),
      ),
    ),
  };
});
function sample(d) {
  return samples[
    ((Math.floor(d * 2) % samples.length) + samples.length) % samples.length
  ];
}
export function point(d, x = 0, h = 0) {
  const a = sample(d);
  return a.pos
    .clone()
    .lerp(sample(d + 0.5).pos, d * 2 - Math.floor(d * 2))
    .addScaledVector(a.right, x)
    .addScaledVector(a.up, h);
}
export function bend(d) {
  const a = sample(d - 4).t,
    b = sample(d + 4).t;
  return (a.x * b.z - a.z * b.x) / 8;
}
function sky() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const g = c.getContext("2d"),
    grad = g.createLinearGradient(0, 0, 0, 512);
  for (const [f, color] of [
    [0, "#0559bd"],
    [0.29, "#339fed"],
    [0.445, "#94ddff"],
    [0.5, "#fff4ce"],
    [0.508, "#83b0ce"],
    [0.57, "#47566a"],
    [1, "#192434"],
  ])
    grad.addColorStop(f, color);
  g.fillStyle = grad;
  g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 26; i++) {
    const x = (347 * i) % 1024,
      y = 162 + Math.sin(i * 129) * 44;
    for (let j = 0; j < 9; j++) {
      g.beginPath();
      g.fillStyle = "rgba(255,253,244,.36)";
      g.ellipse(
        x + j * 7,
        y + Math.sin(j * i) * 5,
        9 + (j % 4) * 5,
        3 + Math.abs(Math.cos(j * 1.3)) * 9,
        0,
        0,
        7,
      );
      g.fill();
    }
  }
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.mapping = T.EquirectangularReflectionMapping;
  return tex;
}
function terrain(scene) {
  const root = new T.Group();
  scene.add(root);
  const cache = new Map(),
    mat = (c) => {
      if (!cache.has(c))
        cache.set(
          c,
          new T.MeshLambertMaterial({ color: c, side: T.DoubleSide }),
        );
      return cache.get(c);
    };
  const white = mat(0xfffcf1),
    red = mat(0xf03a28),
    dark = mat(0x132641),
    gold = mat(0xffbe19),
    metal = mat(0x849bad);
  const road = new T.MeshLambertMaterial({
    color: 0x505866,
    side: T.DoubleSide,
  });
  road.onBeforeCompile = (s) => {
    s.vertexShader =
      "varying vec3 p;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\np=position;",
      );
    s.fragmentShader =
      "varying vec3 p;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
   vec3 q=fract(floor(p*22.)*vec3(.1031,.1030,.0973));
   q+=dot(q,q.yzx+33.33);
   diffuseColor.rgb*=.86+.29*fract((q.x+q.y)*q.z);
   `,
      );
  };
  // All ribbons share distance samples with physics and the minimap.
  const strips = new Map();
  function strip(m, d, e, x, y, h = 0, k = h) {
    if (!strips.has(m)) strips.set(m, []);
    const arr = strips.get(m),
      a = point(d, x, h),
      b = point(d, y, k),
      c = point(e, x, h),
      f = point(e, y, k);
    for (const v of [a, b, c, b, f, c]) arr.push(v.x, v.y, v.z);
  }
  for (let d = 0; d < lap; d += 2) {
    strip(road, d, d + 2, -7, 7);
    if (d % 8 < 4) strip(white, d, d + 2, -0.069, 0.069, 0.018);
    for (const s of [-1, 1]) {
      strip(white, d, d + 2, 6.06 * s, 6.21 * s, 0.019);
      strip(d % 4 ? red : white, d, d + 2, 6.21 * s, 7 * s, 0.018, 0.09);
      strip(mat(0x87b444), d, d + 2, s * 7, s * 13, 0.05, -0.44);
      strip(mat(0xb3926c), d, d + 2, s * 13, s * 16, -0.44, -9);
      strip(metal, d, d + 2, s * 7.48, s * 7.48, 0.36, 0.72);
      strip(white, d, d + 2, s * 7.44, s * 7.56, 0.73);
      if (d % 6 === 0) {
        const v = point(d, s * 7.5, 0.4);
        box(root, d % 18 ? dark : gold, ...v.toArray(), 0.12, 1.06, 0.12);
      }
    }
  }
  for (let i = -10; i < 10; i++)
    for (let j = 0; j < 3; j++)
      strip(
        (i + j) % 2 ? white : dark,
        3 + j * 0.6,
        3 + (j + 1) * 0.6,
        i * 0.6,
        (i + 1) * 0.6,
        0.033,
      );
  for (const [d, x] of pads) {
    strip(gold, d - 5, d + 1, x - 1.8, x + 1.8, 0.05);
    for (let j = 0; j < 3; j++)
      for (const s of [-1, 1]) {
        const a = point(d - 4 + j * 1.64, x + s * 1.51, 0.091),
          b = point(d - 3 + j * 1.64, x, 0.091);
        rod(root, white, a, b, 0.159, 5);
      }
  }
  for (const [m, arr] of strips) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(arr, 3));
    g.computeVertexNormals();
    part(root, g, m);
  }
  const sea = new T.MeshBasicMaterial({ color: 0x04adc6 });
  sea.onBeforeCompile = (s) => {
    s.vertexShader =
      "varying vec2 water;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nwater=position.xz;",
      );
    s.fragmentShader =
      "varying vec2 water;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
  float wave=sin(water.x*.57+sin(water.y*.81))*sin(water.y*3.8+water.x*.27);
  diffuseColor.rgb+=vec3(.025*wave+smoothstep(.965,1.,wave)*.38);`,
      );
  };
  box(root, sea, 130, -6.3, 0, 1550, 0.14, 1550);
  function hill(x, z, w, h, color) {
    const g = new T.SphereGeometry(1, 12, 7);
    g.scale(w, h, w * 0.81);
    part(root, g, mat(color), x, -7, z);
  }
  for (let i = 0; i < 38; i++) {
    const a = i * 0.165;
    hill(
      155 + Math.cos(a) * 455,
      Math.sin(a) * 405,
      34 + 22 * (i % 3),
      14 + 10 * (i % 4),
      i % 2 ? 0x468771 : 0x317b7d,
    );
  }
  for (let i = 0; i < 18; i++) {
    const a = i * 0.35;
    hill(
      147 + Math.cos(a) * 69,
      Math.sin(a) * 45,
      37,
      16 + 19 * (i % 3),
      [0x709c45, 0x4b8545, 0x3b7751][i % 3],
    );
  }
  function palm(base, n) {
    const tip = base.clone().add(V(Math.sin(n) * 1.2, 5.6 + (n % 4), 0.36));
    rod(root, mat(0x94623d), base, tip, 0.245, 8, 0.12);
    for (let j = 0; j < 10; j++) {
      const a = j * 2.4 + n,
        r = V(Math.cos(a), 0, Math.sin(a)),
        side = V(-r.z, 0, r.x);
      const mid = tip
          .clone()
          .addScaledVector(r, 1.63)
          .add(V(0, 1.26 - j * 0.098, 0)),
        end = tip
          .clone()
          .addScaledVector(r, 3 + (j % 3) * 0.39)
          .add(V(0, 0.76 - j * 0.245, 0));
      const b = mid.clone().addScaledVector(side, 0.59),
        c = mid.clone().addScaledVector(side, -0.59);
      mid.y += 0.28;
      const geo = new T.BufferGeometry().setFromPoints([
        tip,
        b,
        mid,
        tip,
        mid,
        c,
        b,
        end,
        mid,
        mid,
        end,
        c,
      ]);
      geo.computeVertexNormals();
      part(root, geo, mat([0x467e29, 0x7bac2d, 0x16804d][j % 3]));
    }
  }
  for (let d = 16; d < lap; d += 22) {
    palm(point(d, d % 3 ? 10.9 : -11, -0.7), d);
    if (d % 4 === 0) palm(point(d + 8, -10.8, -0.7), d + 1);
  }
  for (const d of [51, 602, 1090]) {
    const base = point(d, -31, -7);
    hill(base.x, base.z, 16, base.y + 16.6, 0x719b51);
    const h = base.y + 8.6,
      x = base.x,
      z = base.z;
    for (let i = 0; i < 5; i++)
      rod(
        root,
        i % 2 ? red : white,
        V(x, h + i * 3.4, z),
        V(x, h + (i + 1) * 3.4, z),
        3.6 - i * 0.35,
        20,
        3.25 - i * 0.35,
      );
    for (const [y, r, c, l, t] of [
      [17, 2.96, dark, 0.67, 2.96],
      [17.65, 1.97, gold, 2.54, 1.97],
      [20.2, 2.8, red, 2.29, 0],
    ])
      rod(root, c, V(x, h + y, z), V(x, h + y + l, z), r, 20, t);
  }
  for (let d = 0; d < lap; d += 20) {
    const k = bend(d);
    if (Math.abs(k) < 0.008) continue;
    const s = Math.sign(k),
      v = point(d, -s * 7.94, 1.66),
      panel = new T.Group();
    panel.position.copy(v);
    panel.quaternion.copy(sample(d).q);
    box(panel, dark, 0, 0, 0, 2.9, 1.24, 0.16);
    for (const x of [-0.86, 0, 0.86])
      for (const y of [-1, 1])
        box(panel, gold, x, y * 0.207, 0.107, 0.62, 0.199, 0.041).rotation.z =
          -s * y * 0.76;
    box(panel, dark, 0, -0.94, 0, 0.15, 1, 0.16);
    panel.updateMatrix();
    for (const child of [...panel.children]) {
      child.applyMatrix4(panel.matrix);
      root.add(child);
    }
  }
  const banner = document.createElement("canvas");
  banner.width = 1024;
  banner.height = 128;
  const ctx = banner.getContext("2d");
  ctx.fillStyle = "#102140";
  ctx.fillRect(0, 0, 1024, 128);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.font = "italic 900 94px Arial";
  ctx.fillText("COASTLINE", 432, 98);
  ctx.fillStyle = "#ffcd34";
  ctx.fillText("GP", 795, 98);
  for (const x of [0, 896])
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++)
        if ((i + j) % 2) ctx.fillRect(x + i * 32, j * 32, 32, 32);
  const texture = new T.CanvasTexture(banner);
  texture.colorSpace = T.SRGBColorSpace;
  const gate = new T.Group();
  scene.add(gate);
  gate.position.copy(point(9));
  gate.quaternion.copy(sample(9).q);
  for (const s of [-1, 1]) {
    box(gate, dark, s * 7, 3.1, 0, 0.6, 6.2, 0.69);
    box(gate, gold, s * 7, 2.4, 0, 0.72, 3.8, 0.74);
  }
  box(gate, dark, 0, 6, 0, 15.1, 1.96, 0.63);
  part(
    gate,
    new T.PlaneGeometry(15, 1.87),
    new T.MeshBasicMaterial({ map: texture }),
    0,
    6,
    0.33,
  );
  batch(root);
}
export function circuit(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(54, 1, 0.12, 850);
  scene.background = scene.environment = sky();
  scene.environmentIntensity = 1.25;
  scene.fog = new T.FogExp2(0xbadeec, 0.0037);
  const sun = new T.DirectionalLight(0xffecd2, 2.23);
  sun.position.set(-42, 55, -23);
  scene.add(sun, new T.HemisphereLight(0xdff6ff, 0xe8c4a8, 1.15));
  terrain(scene);
  let fleet = [];
  function reset(players) {
    for (const car of fleet) {
      scene.remove(car.root);
      car.root.traverse((m) => {
        if (m.isMesh) {
          m.geometry.dispose();
          m.material.dispose();
        }
      });
    }
    fleet = players.map((p) => {
      const car = vehicle(p.car, p.color);
      scene.add(car.root);
      return car;
    });
  }
  function resize() {
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, 1.6, 1550 / innerWidth, 1200 / innerHeight),
    );
    renderer.setSize(innerWidth, innerHeight, false);
  }
  resize();
  function draw(players, menu, split) {
    const W = innerWidth,
      H = innerHeight,
      stack = split && W / H < 1.38;
    const w = split && !stack ? W / 2 : W,
      h = stack ? H / 2 : H,
      a = w / h;
    players.forEach((p, i) => {
      const car = fleet[i];
      car.root.position.copy(point(p.d, p.x, 0.035));
      car.root.quaternion.copy(sample(p.d).q);
      car.root.rotateY(-p.dx * 0.019);
      car.body.rotation.z = p.turn * 0.044;
      car.body.rotation.x = p.brake ? 0.024 : -0.006;
      car.red.color.set(p.brake ? 0xff9170 : 0xff1021);
      for (const wheel of car.wheels) wheel.rotation.x = -p.d / 0.366;
    });
    renderer.setScissorTest(true);
    for (let i = 0; i < (split ? 2 : 1); i++) {
      const left = i * w * (stack ? 0 : 1),
        bottom = stack && i === 0 ? h : 0;
      renderer.setViewport(left, bottom, w, h);
      renderer.setScissor(left, bottom, w, h);
      camera.aspect = a;
      camera.clearViewOffset();
      const p = players[i],
        v = fleet[i].root.position;
      if (menu) {
        const narrow = (W <= 740 || W < H) && H > 525;
        camera.fov = 36;
        const dist = narrow
          ? Math.max(1.47, 1.11 / a)
          : Math.max(0.91, 2.06 / a);
        camera.position.copy(v).add(V(4.18, 1.71, -5.63).multiplyScalar(dist));
        camera.lookAt(v.clone().add(V(0, 0.66, 0)));
        camera.setViewOffset(
          w,
          h,
          narrow ? w * 0.026 : -w * 0.165,
          narrow ? h * (H < 660 ? 0.242 : H > 960 ? 0.18 : 0.199) : 0,
          w,
          h,
        );
      } else {
        camera.fov = clamp(Math.max(48, 64 / a) + p.v * 0.14, 48, 84);
        camera.position.copy(point(p.d - 8.95, p.x * 0.86, 3.56));
        camera.lookAt(point(p.d + 7, p.x * 0.64, 0.43));
      }
      // A passing ghost must never obscure the local driver's view.
      players.forEach((other, index) => {
        const gap = p.d - other.d;
        fleet[index].root.visible =
          i === index || gap < -3 || gap > 11 || Math.abs(other.x - p.x) > 2.05;
      });
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }
  }
  return { reset, draw, resize };
}
