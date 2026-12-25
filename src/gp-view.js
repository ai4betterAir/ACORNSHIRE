import {
  lightStation,
  loadCoast,
  atmosphere,
  asphalt,
  landscaping,
  raceDetails,
  ocean,
} from "./gp-coast.js";
import * as T from "three";
import { vehicle, V, part, box, batch, rod } from "./gp-cars.js";
import { lap, pads, clamp } from "./gp-model.js";

import { circuits } from "./gp-tour.js";
import { course } from "./gp-model.js";
import { landmarks } from "./gp-landmarks.js";
let samples, mapBounds;
export function configure(id, laps) {
  course(id, laps);
  const path = new T.CatmullRomCurve3(
    circuits[id].points.map((p) => V(...p)),
    true,
  );
  path.arcLengthDivisions = path.points.length * 512;
  const scale = lap / path.getLength();
  const at = (d) =>
    path.getPointAt((((d % lap) + lap) % lap) / lap).multiplyScalar(scale);
  samples = Array.from({ length: lap * 2 }, (_, i) => {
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
  const x = samples.map((p) => p.pos.x),
    z = samples.map((p) => p.pos.z);
  const left = Math.min(...x),
    right = Math.max(...x),
    top = Math.min(...z),
    bottom = Math.max(...z);
  mapBounds = {
    x: (left + right) / 2,
    z: (top + bottom) / 2,
    scale: Math.min(250 / (right - left), 174 / (bottom - top)),
  };
}
configure(0, 2);
export function minimap(p) {
  return [
    150 + (p.x - mapBounds.x) * mapBounds.scale,
    110 + (p.z - mapBounds.z) * mapBounds.scale,
  ];
}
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
function terrain(scene, assets, renderer, id) {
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
    metal = mat(0x88949c);
  const road = asphalt(assets.track, renderer, id);
  const roadUV = [];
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
    roadUV.push(-7, d, 7, d, -7, d + 2, 7, d, 7, d + 2, -7, d + 2);
    if (d % 8 < 4) strip(white, d, d + 2, -0.069, 0.069, 0.018);
    for (const s of [-1, 1]) {
      strip(white, d, d + 2, 6.06 * s, 6.21 * s, 0.019);
      strip(d % 4 ? red : white, d, d + 2, 6.21 * s, 7 * s, 0.018, 0.09);
      strip(
        mat([0x698440, 0x628439, 0xd18a4c, 0x303b54][id]),
        d,
        d + 2,
        s * 7,
        s * 13,
        0.05,
        -0.44,
      );
      strip(mat(0xa49d89), d, d + 2, s * 13, s * 13, -0.44, -1.2);
      strip(mat(0x645f56), d, d + 2, s * 12.87, s * 12.87, -1.2, -1.53);
      strip(mat(0x898477), d, d + 2, s * 12.7, s * 12.7, -1.53, -1.95);
      if (d % 14 === 0) {
        const p = point(d, s * 11.43, -1.2);
        rod(root, mat(0x837f74), V(p.x, -5, p.z), p, 1.07, 10, 1.42);
        rod(
          root,
          mat(0x524e44),
          V(p.x, -4.9, p.z),
          V(p.x, -3.88, p.z),
          1.4,
          10,
        );
      }
      strip(metal, d, d + 2, s * 7.48, s * 7.48, 0.36, 0.72);
      strip(white, d, d + 2, s * 7.44, s * 7.56, 0.73);
      strip(mat(0x4e5961), d, d + 2, s * 7.45, s * 7.45, 0.5, 0.58);
      strip(mat(0xbac6ca), d, d + 2, s * 7.43, s * 7.43, 0.37, 0.41);
      if (d % 12 === 0) strip(red, d, d + 1, s * 7.4, s * 7.4, 0.51, 0.69);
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
    if (m === road) {
      g.setAttribute("uv", new T.Float32BufferAttribute(roadUV, 2));
      part(scene, g, m).receiveShadow = true;
    } else part(root, g, m);
  }
  const water = ocean(scene, id);
  if (id < 2) landscaping(scene, assets, point, id);
  if (id === 0) raceDetails(root, point, mat);
  else landmarks(root, id, point, mat);
  function hill(x, z, w, h, color) {
    const g = new T.SphereGeometry(1, 12, 7);
    g.scale(w, h, w * 0.81);
    part(root, g, mat(color), x, -7, z);
  }
  for (const d of id === 0 ? [51, 602, 1090] : []) {
    const base = point(d, -31, -7);
    hill(base.x, base.z, 16, base.y + 16.6, 0x719b51);
    const h = base.y + 8.6,
      x = base.x,
      z = base.z;
    lightStation(root, mat, x, h, z);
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
  root.traverse((mesh) => {
    if (mesh.isMesh) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
  });
  gate.traverse((mesh) => {
    if (mesh.isMesh) mesh.castShadow = true;
  });
  return { water, beams: road.userData.beams, tints: road.userData.tints };
}
export async function circuit(canvas, id = 0, laps = 2, previous = null) {
  const assets = await loadCoast(id);
  const renderer =
    previous?.renderer ??
    new T.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
    });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(54, 1, 0.12, 850);
  previous?.dispose();
  configure(id, laps);
  const dome = atmosphere(scene, assets, id);
  scene.fog = new T.FogExp2(
    [0xb7d6e2, 0xcde4f5, 0xffc792, 0x19294f][id],
    0.0032,
  );
  const sun = new T.DirectionalLight(
    [0xffe2b1, 0xeef9ff, 0xffbe80, 0x9bbfff][id],
    id === 3 ? 1.22 : 2.7,
  );
  sun.position.set(450, 226, -122);
  sun.target.position.set(180, 0, -4);
  scene.add(
    sun,
    sun.target,
    new T.HemisphereLight(
      id === 3 ? 0x899afc : 0xe5f4ff,
      id === 3 ? 0x553863 : 0xbdad9c,
      1.05,
    ),
  );
  // Soft fill from floodlights above the quay brings back the colour of
  // the upper panels without washing out the city or the road reflections.
  if (id === 3) {
    const fill = new T.DirectionalLight(0xfff9ee, 2.75);
    fill.position.set(-4, 8, -4);
    scene.add(fill);
  }
  const side = Math.min(
    renderer.capabilities.maxTextureSize,
    innerWidth < 750 ? 2048 : 3072,
  );
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  sun.castShadow = true;
  sun.shadow.mapSize.set(side, side);
  Object.assign(sun.shadow.camera, {
    left: -345,
    right: 345,
    bottom: -296,
    top: 296,
    near: 55,
    far: 710,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 0.061;
  sun.shadow.bias = -0.00022;
  sun.shadow.radius = 1.5;
  const { water, beams, tints } = terrain(scene, assets, renderer, id);
  let fleet = [],
    angle = 0;
  function reset(players) {
    for (const car of fleet) {
      scene.remove(car.root);
      car.root.traverse((m) => {
        if (m.isSprite) {
          m.material.dispose();
        }
        if (m.isMesh) {
          m.geometry.dispose();
          if (m.material.map && !m.material.transparent)
            m.material.map.dispose();
          m.material.dispose();
        }
      });
    }
    fleet = players.map((p) => {
      const car = vehicle(p.car, p.color, dome.material.map, p.kit);
      scene.add(car.root);
      return car;
    });
  }
  let blinkSeconds = 0;
  let factor = 1,
    slowFrames = 0;
  function resize() {
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, 1.7, 1800 / innerWidth, 1250 / innerHeight) *
        factor,
    );
    renderer.setSize(innerWidth, innerHeight, false);
  }
  resize();
  function draw(players, menu, split, dt = 0) {
    blinkSeconds = (blinkSeconds + dt) % 0.9;
    // Keep the garage crisp. Lower the race buffer only after sustained slow frames.
    if (menu) {
      slowFrames = 0;
      if (factor !== 1) {
        factor = 1;
        resize();
      }
    } else if (dt > 0) {
      slowFrames = Math.max(0, slowFrames + (dt > 0.043 ? 1 : -2));
      if (slowFrames > 22 && factor > 0.7) {
        slowFrames = 0;
        factor -= 0.16;
        resize();
      }
    }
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
      car.root.rotateY(menu ? angle : -p.dx * 0.019);
      car.glow(p.brake, p.boost, p.turn, blinkSeconds);
      const load = p.v / 65;
      car.body.rotation.z = load * (p.turn * 0.043 - bend(p.d) * 0.69);
      // Suspension compression and pitch respond to speed, braking and kerbs.
      car.body.position.y =
        load *
        (0.005 * Math.sin(p.d * 1.28) +
          (Math.abs(p.x) > 5.37 ? 0.014 * Math.cos(4 * p.d) : 0));
      car.body.rotation.x = (p.brake ? -0.026 : p.boost ? 0.014 : 0.003) * load;
      car.red.color.set(p.brake ? 0xff9170 : 0xff1021);
      for (const wheel of car.wheels) {
        wheel.rotation.order = "YXZ";
        wheel.rotation.y = wheel.position.z < 0 ? -p.turn * 0.18 : 0;
        wheel.rotation.x = -p.d / (wheel.userData.radius || 0.366);
      }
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
          ? Math.max(1.46, 1.15 / a)
          : Math.max(1.02, 2.07 / a);
        camera.position.copy(v).add(
          V(4.32, p.car === 4 ? 1.72 : 1.42, -5.43)
            .applyAxisAngle(
              V(0, 1, 0),
              Math.atan2(-sample(p.d).t.x, -sample(p.d).t.z),
            )
            .multiplyScalar(dist * (p.car === 4 ? 1.09 : 1)),
        );
        camera.lookAt(
          v.clone().add(V(0, p.car === 4 ? 0.94 : p.car === 5 ? 0.6 : 0.72, 0)),
        );
        camera.setViewOffset(
          w,
          h,
          narrow ? w * 0.018 : -w * 0.165,
          narrow ? h * (H < 660 ? 0.242 : H > 960 ? 0.18 : 0.199) : 0,
          w,
          h,
        );
      } else {
        camera.fov = clamp(Math.max(48, 64 / a) + p.v * 0.14, 48, 84);
        camera.position.copy(point(p.d - 8.7, p.x * 0.91, 2.93));
        camera.lookAt(point(p.d + 7.5, p.x * 0.8, 0.13));
      }
      // A passing ghost must never obscure the local driver's view.
      players.forEach((other, index) => {
        const gap = p.d - other.d;
        fleet[index].root.visible =
          i === index || gap < -3 || gap > 11 || Math.abs(other.x - p.x) > 2.05;
      });
      dome.position.copy(camera.position);
      water.value = performance.now() / 1000;
      if (id === 3)
        beams.forEach((beam, j) => {
          const car = players[j];
          if (!car || !fleet[j].root.visible || menu) beam.set(0, 0, 0, 0);
          else {
            beam.set(car.x, car.d, 1, car.brake ? 1.7 : 0.36);
            tints[j].copy(fleet[j].lightColor);
          }
        });
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }
  }
  return {
    renderer,
    dispose() {
      reset([]);
      scene.traverse((m) => {
        m.geometry?.dispose();
        m.material?.map?.dispose();
        m.material?.dispose();
        if (m.isInstancedMesh) m.dispose();
      });
      sun.shadow.dispose();
      scene.environment.dispose();
      Object.values(assets).forEach((tex) => tex.dispose());
      renderer.renderLists.dispose();
    },
    reset,
    draw,
    resize,
    turn(r) {
      angle = r;
    },
  };
}
