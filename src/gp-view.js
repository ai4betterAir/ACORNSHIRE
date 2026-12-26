import { treeAtlas, solarPhase, sunlight } from "./gp-radiance.js";
import { aggregate } from "./gp-paving.js";
import { cabinStudio } from "./gp-cabin.js";
import { paddock, tunnelLight } from "./gp-circuits.js";
import { pitBox, service } from "./gp-service.js";
import { rubber } from "./gp-trails.js";
import { brakingBoards } from "./gp-streets.js";
import { reflectionPass } from "./gp-mirror.js";
import { climate, weatherFX } from "./gp-weather.js";
import { interior, frameCamera, speedPass } from "./gp-camera.js";
import { preferences } from "./gp-drive.js";
import { canopyMap, driverShadows, weathered } from "./gp-surface.js";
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
import { landmarks, banks, uphill, shore, stations } from "./gp-landmarks.js";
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
export function grade(d) {
  return sample(d).t.y;
}
export function bend(d) {
  const a = sample(d - 4).t,
    b = sample(d + 4).t;
  return (a.x * b.z - a.z * b.x) / 8;
}
function terrain(scene, assets, renderer, id, sky, light, route) {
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
    kerbs = [
      weathered(0xe0d7c8, assets.track),
      weathered(0xcb3021, assets.track),
    ],
    metal = weathered(0xbfc2c5, assets.track, true),
    reflector = new T.MeshBasicMaterial({
      color: id === 3 ? 0xffce8a : 0xff4624,
      side: T.DoubleSide,
    });
  const road = asphalt(assets.track, renderer, id, sky);
  assets.aggregate = road.userData.aggregate = aggregate(id);
  const roadUV = [],
    pathOffset = [];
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
    // Smooth across the apex and the lap seam using the same curvature as steering.
    const line = (m) =>
      3.5 * Math.tanh(23 * (bend(m - 12) + bend(m) + bend(m + 12)));
    const u = line(d),
      v = line(d + 2);
    pathOffset.push(u, u, v, u, v, v);
    for (const s of [-1, 1]) {
      const e = d + 2,
        land = s === uphill(id);
      if (s * (bend(d - 8) + bend(d) + bend(d + 8)) > 0.012) {
        const curb = kerbs[d % 4 ? 1 : 0];
        strip(curb, d, e, s * 6.22, s * 6.78, 0.012, 0.103);
        strip(curb, d, e, s * 6.78, s * 7, 0.103, 0.018);
      }
      if (d % 4 === 0 && Math.abs(bend(d)) > 0.011) {
        strip(white, d, d + 0.46, s * 5.72, s * 6.01, 0.012);
      }
      // Dark seal and intermittent drainage grates between track and shoulder.
      strip(mat(0x454443), d, e, s * 7, s * 7.36, 0, -0.02);
      if (d % 24 === 0) {
        strip(dark, d, d + 1, s * 7.04, s * 7.32, 0.006);
        for (let j = 0; j < 10; j++)
          strip(
            metal,
            d + j * 0.1,
            d + j * 0.1 + 0.029,
            s * 7.045,
            s * 7.31,
            0.012,
          );
      }
      if (!land || shore(d, id, route) < 0.93) {
        // Underside of the viaduct, supported on tapered concrete piers.
        strip(mat(0xa49d89), d, e, s * 8.12, s * 8.12, -0.06, -0.85);
        strip(mat(0x645f56), d, e, s * 8.12, s * 7.7, -0.85, -1.3);
        strip(mat(0x898477), d, e, s * 7.7, s * 7.7, -1.3, -1.82);
        if (d % 20 === 0) {
          const p = point(d, s * 6.3, -1.28);
          rod(root, mat(0x837f74), V(p.x, -5, p.z), p, 1.08, 8, 1.43);
          box(root, mat(0x898477), ...p.toArray(), 3.28, 1.42, 2.9);
        }
      }
      if (!land && (id === 3 || id === 2)) {
        strip(mat(0x918e86), d, e, s * 7.31, s * 7.52, 0, 0.62);
        strip(mat(0xa39e94), d, e, s * 7.52, s * 7.52, 0.62, 0.79);
        strip(metal, d, e, s * 7.52, s * 7.9, 0.79, 0.8);
      }
      if (id !== 3 || land) {
        // A folded W-beam. Alternating normals catch the sunlight through bends.
        for (const [x, h, y, k] of [
          [7.52, 0.28, 7.41, 0.37],
          [7.41, 0.37, 7.41, 0.44],
          [7.41, 0.44, 7.53, 0.52],
          [7.53, 0.52, 7.41, 0.6],
          [7.41, 0.6, 7.41, 0.67],
          [7.41, 0.67, 7.52, 0.77],
          [7.52, 0.77, 7.66, 0.77],
        ])
          strip(metal, d, e, s * x, s * y, h, k);
        if (d % 4 === 0)
          box(
            root,
            mat(0x525356),
            ...point(d, s * 7.62, 0.34).toArray(),
            0.16,
            0.91,
            0.16,
          );
      }
      if (d % 8 === 0)
        strip(reflector, d, d + 0.21, s * 7.38, s * 7.38, 0.605, 0.68);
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
      const normals = g.attributes.normal;
      for (let i = 0; i < normals.count; i++) {
        const n = sample(roadUV[2 * i + 1]).up;
        normals.setXYZ(i, n.x, n.y, n.z);
      }
      g.setAttribute("apex", new T.Float32BufferAttribute(pathOffset, 1));
      g.setAttribute("uv", new T.Float32BufferAttribute(roadUV, 2));
      part(scene, g, m).receiveShadow = true;
    } else part(root, g, m);
  }
  const water = ocean(scene, id, sky);
  road.userData.clock = water;
  banks(scene, assets, point, id, route);
  const trees = landscaping(scene, assets, point, id, route);
  sky.userData.along = assets.roadside = treeAtlas(id, assets, trees, lap);
  assets.canopy = road.userData.canopy = canopyMap(id, trees, point, light);
  landmarks(scene, root, id, point, mat, assets, route);
  if (route.scene === "bay") raceDetails(root, point, mat);
  for (const d of route.scene === "bay" ? stations : []) {
    const base = point(d, 34, -7);
    const g = new T.SphereGeometry(1, 36, 16);
    g.scale(17, base.y + 16.6, 15);
    const island = part(
      scene,
      g,
      new T.MeshLambertMaterial({ map: assets.granite }),
      base.x,
      -7,
      base.z,
    );
    island.receiveShadow = true;
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(i, uv.getX(i) * 6, uv.getY(i) * 3);
    const h = base.y + 8.6,
      x = base.x,
      z = base.z;
    lightStation(root, mat, x, h, z);
    for (let i = 0; i < 5; i++)
      rod(
        root,
        white,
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
      v = point(d, -s * 8.24, 1.42),
      panel = new T.Group();
    panel.position.copy(v);
    panel.quaternion.copy(sample(d).q);
    box(panel, id === 2 ? gold : white, 0, 0, 0, 1.53, 1.03, 0.11);
    for (const x of [-0.32, 0.32])
      for (const y of [-1, 1])
        box(panel, dark, x, y * 0.201, 0.072, 0.65, 0.23, 0.032).rotation.z =
          -s * y * 0.76;
    box(panel, dark, 0, -0.94, 0, 0.15, 1, 0.16);
    panel.updateMatrix();
    for (const child of [...panel.children]) {
      child.applyMatrix4(panel.matrix);
      root.add(child);
    }
  }
  brakingBoards(root, scene, lap, point, bend, mat);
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
    if (mesh.isMesh && !mesh.isInstancedMesh) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
    if (mesh.material?.isMeshBasicMaterial && !mesh.material.map)
      mesh.layers.enable(2);
  });
  gate.traverse((mesh) => {
    if (mesh.isMesh) mesh.castShadow = true;
  });
  return {
    machines: root.userData.machines ?? [],
    water,
    road,
    shadows: road.userData.shadows,
    beams: road.userData.beams,
    tints: road.userData.tints,
  };
}
// A photo orbit can cross a competing car. Clip that car only while its
// body intersects the sight line, including across a lap boundary.
export function blocksView(eye, subject, other, index) {
  const inverse = other.quaternion.clone().invert();
  const local = (p) => p.clone().sub(other.position).applyQuaternion(inverse);
  const a = local(eye),
    b = local(subject.clone().add(V(0, 0.71, 0)));
  const bounds = new T.Box3(
    V(-1.19, -0.08, -2.57),
    V(1.19, [4, 7, 10].includes(index) ? 1.96 : 1.53, 2.57),
  );
  if (bounds.containsPoint(a)) return true;
  const hit = new T.Ray(a, b.clone().sub(a).normalize()).intersectBox(
    bounds,
    V(),
  );
  return !!hit && hit.distanceToSquared(a) < b.distanceToSquared(a);
}
export async function circuit(
  canvas,
  routeIndex = 0,
  laps = 2,
  previous = null,
  options = preferences(null),
) {
  const route = circuits[routeIndex],
    id = route.biome ?? routeIndex;
  const assets = await loadCoast(id, route);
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
  configure(routeIndex, laps);
  const dome = atmosphere(scene, assets, id);
  scene.fog = new T.FogExp2(
    [0xb7d6e2, 0x95aabe, 0xe1a37b, 0x19294f][id],
    [0.00275, 0.00235, 0.00295, 0.00235][id],
  );
  const sun = new T.DirectionalLight(
    [0xffe2b1, 0xeef9ff, 0xffbe80, 0x9bbfff][id],
    id === 3 ? 1.22 : 3.38,
  );
  sun.position.set(id === 0 ? -168 : 495, id === 2 ? 211 : 301, -176);
  sun.target.position.set(180, 0, -4);
  scene.add(
    sun,
    sun.target,
    new T.HemisphereLight(
      id === 3 ? 0x899afc : 0xe5f4ff,
      id === 3 ? 0x553863 : 0xcbb6a0,
      1.22,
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
    left: -375,
    right: 375,
    bottom: -320,
    top: 320,
    near: 5,
    far: 900,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 0.061;
  sun.shadow.bias = -0.00022;
  sun.shadow.radius = 1.5;
  const light = sun.position.clone().sub(sun.target.position);
  const { machines, road, water, beams, tints, shadows } = terrain(
    scene,
    assets,
    renderer,
    id,
    dome.material.map,
    light,
    route,
  );
  const mirror = reflectionPass(renderer, scene, road, point);
  for (const node of scene.children) if (node.isLight) node.layers.enable(2);
  scene.add(camera);
  const cabin = interior(camera),
    speedFX = speedPass(renderer);
  const apply = climate(scene, sun, dome, id, road),
    effects = weatherFX(scene, id);
  const marks = rubber(scene, point);
  const lane = paddock(scene, point, sample, route);
  const showBay = pitBox(scene, point(-29, 4.64, 0.012), sample(-29).q);
  const solar = light.clone();
  let sunStep = -1;
  let cameras;
  let fleet = [],
    angle = 0;
  function reset(players) {
    marks.reset();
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
    cameras = players.map(() => ({ x: 0, roll: 0, valid: false }));
    fleet = players.map((p) => {
      const car = vehicle(p.car, p.color, dome.material.map, p.kit);
      car.root.traverse((m) => {
        if (m.isMesh && !m.material.transparent) m.layers.enable(2);
      });
      scene.add(car.root);
      return car;
    });
  }
  let machineTime = 0;
  let blinkSeconds = 0;
  let factor = 1,
    slowFrames = 0;
  const ground = scene.getObjectByName("Understorey");
  const grass = scene.getObjectByName("Grass");
  const wildflowers = scene.getObjectByName("Wildflowers");
  let quality;
  function resize() {
    quality = options.quality;
    if (ground) ground.visible = quality !== "Economy" && factor > 0.81;
    if (grass) grass.visible = quality !== "Economy" && factor > 0.81;
    if (wildflowers) wildflowers.visible = quality !== "Economy";
    const target =
      quality === "Economy"
        ? 1024
        : quality === "Balanced"
          ? Math.min(side, 2048)
          : side;
    if (sun.shadow.mapSize.x !== target) {
      sun.shadow.map?.dispose();
      sun.shadow.map = null;
      sun.shadow.mapSize.set(target, target);
      renderer.shadowMap.needsUpdate = true;
    }
    const cap = { High: 2, Auto: 1.7, Economy: 1, Balanced: 1.35 }[quality];
    const limit =
      quality === "High" ? 2304 : quality === "Economy" ? 1050 : 1800;
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        cap,
        limit / innerWidth,
        (limit * 0.74) / innerHeight,
      ) *
        (quality === "Auto"
          ? factor
          : quality === "Balanced"
            ? 0.91
            : quality === "Economy"
              ? 0.79
              : 1),
    );
    renderer.setSize(innerWidth, innerHeight, false);
  }
  resize();
  function draw(players, menu, split, dt = 0, film = null) {
    if (film) {
      if (options.motion) {
        machineTime = film.time;
        for (const run of machines) run(machineTime);
      }
      blinkSeconds = film.time % 0.9;
    }
    if (!menu && dt > 0) marks.update(players, fleet, options.weather);
    if (quality !== options.quality) {
      factor = 1;
      slowFrames = 0;
      resize();
    }

    if (!menu && options.motion && dt > 0) {
      machineTime += dt;
      for (const run of machines) run(machineTime);
    }
    scene.userData.gust.value = machineTime;
    const shade = tunnelLight(route, players[film?.focus ?? 0].d);
    const cycle = options.time === "Day to night" && !options.front;
    const progress = cycle
      ? Math.max(0, Math.min(1, players[0].d / (2 * lap)))
      : options.front?.sun || 0;
    const strength = Math.max(
      0.87 * shade,
      apply(options, machineTime, progress),
    );
    scene.userData.lamps.value = strength;
    lane(!menu && !!players[0].pit);
    showBay(players[0], menu);
    // Bound shadow-map work independently of the video frame rate.

    const steps = quality === "Economy" ? 12 : 48;
    const cyclePosition = solarPhase(options, progress, id);
    const bucket = Math.round(cyclePosition * steps) / steps;
    if (bucket !== sunStep) {
      sunStep = bucket;
      sunlight(light, solar, bucket);
      sun.position.copy(sun.target.position).add(light);
      renderer.shadowMap.needsUpdate = true;
    }
    const skyLight = dome.material.map.userData.atmosphere;
    skyLight.solarDir.value.copy(light).normalize();
    const direct =
      (1 - 0.92 * skyLight.wet.value) *
      (1 - skyLight.veil.value) *
      (1 - T.MathUtils.smoothstep(cyclePosition, 0.51, 0.92));
    skyLight.solarRGB.value.copy(sun.color).multiplyScalar(direct);
    blinkSeconds = (blinkSeconds + dt) % 0.9;
    // Keep the garage crisp. Lower the race buffer only after sustained slow frames.
    if (menu) {
      slowFrames = 0;
      if (factor !== 1) {
        factor = 1;
        resize();
      }
    } else if (quality === "Auto" && dt > 0) {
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
      service(car, p);
      car.root.rotateY(
        menu
          ? angle
          : -p.gear.yaw +
              (options.motion ? p.suspension.yaw : 0) -
              p.dx * 0.019 +
              p.slip * bend(p.d) * 1.1,
      );
      car.locate(p, sample(p.d), lap, tunnelLight(route, p.d));
      car.finish(p, options.weather);
      car.glow(p.brake, p.boost, p.turn, blinkSeconds, strength);
      const state = p.suspension;
      const motion = menu ? 0 : options.motion ? 1 : 0.32;
      car.body.rotation.z = state.roll * motion;
      car.body.rotation.x = state.pitch * motion;
      car.body.position.y = state.heave * motion;
      car.red.color.set(p.brake ? 0xff9e72 : 0xff1021);
      for (const wheel of car.wheels) {
        const corner =
          (wheel.position.z > 0 ? 2 : 0) + (wheel.position.x > 0 ? 1 : 0);
        const bump = state.road[corner];
        const side = corner % 2 ? 1 : -1;
        const compression = state.stroke[corner] - bump;
        wheel.rotation.z =
          side *
          (0.017 +
            0.29 * compression +
            0.055 * p.gear.panels[side < 0 ? 2 : 3]) *
          motion;
        const heat = Math.min(1, Math.max(0, (p.tyres.rotor - 195) / 320));
        wheel.userData.rotor.emissive.setRGB(
          heat * 1.25,
          0.105 * heat * heat,
          0.007 * heat,
        );
        wheel.position.y = wheel.userData.radius + bump;
        wheel.userData.brake.position.y = wheel.position.y;

        wheel.rotation.order = "YXZ";
        wheel.rotation.y =
          wheel.position.z < 0 ? -p.turn * 0.24 + p.gear.yaw * 0.61 : 0;
        wheel.rotation.x =
          (-p.d + (corner > 1 ? p.gear.rearSlipDistance : 0)) /
          wheel.userData.radius;
      }
    });
    renderer.setScissorTest(true);
    for (let pane = 0; pane < (split ? 2 : 1); pane++) {
      const i = film?.focus ?? pane;
      const left = pane * w * (stack ? 0 : 1),
        bottom = stack && i === 0 ? h : 0;
      renderer.setViewport(left, bottom, w, h);
      renderer.setScissor(left, bottom, w, h);
      camera.aspect = a;
      camera.clearViewOffset();
      const p = players[i],
        v = fleet[i].root.position;
      if (film) {
        camera.fov = a < 1 ? 68 : 47;
        const range = film.range * Math.max(1, Math.min(2.25, 0.935 / a));
        const lateral = Math.max(
          -6.71 - p.x,
          Math.min(6.71 - p.x, range * Math.sin(film.yaw)),
        );
        const z = range * Math.cos(film.yaw);
        // Lift the camera when the barrier limits a side shot.
        const clearance = Math.max(
          0,
          Math.min(range, 5.6) - Math.hypot(lateral, z),
        );
        const lift = Math.min(5.45, film.y + clearance);
        camera.position
          .copy(v)
          .add(V(lateral, lift, z).applyQuaternion(sample(p.d).q));
        camera.lookAt(v.clone().add(V(0, 0.74, 0)));
      } else if (menu) {
        const narrow = (W <= 740 || W < H) && H > 525;
        const framing = narrow
          ? Math.max(1.53, 1.26 / a)
          : Math.max(1.02, 2.07 / a);
        // On tall phones, pulling back to fit the car crosses into roadside trees.
        // Widen the vertical lens instead, keeping the eye over the carriageway.
        const dist = Math.min(1.32, framing);
        camera.fov =
          2 *
          T.MathUtils.radToDeg(
            Math.atan((Math.tan(Math.PI / 10) * framing) / dist),
          );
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
      } else if (p.pit?.phase === "service") {
        const wide = a > 1;
        camera.fov = wide ? 48 : 56;
        const orbit = options.motion ? 0.6 * (1 - p.pit.remaining / 5) : 0.3;
        camera.position.copy(v).add(
          V(-5.8, 2.4, 3.95)
            .applyAxisAngle(V(0, 1, 0), orbit)
            .multiplyScalar(wide ? 1.08 : Math.max(1.35, 0.94 / a))
            .applyQuaternion(fleet[i].root.quaternion),
        );
        camera.lookAt(v.clone().add(V(0, wide ? 1.13 : 1.5, 0)));
        cameras[i].valid = false;
      } else {
        frameCamera(camera, p, options, point, bend, cameras[i], dt);
      }
      const inside =
        !film &&
        !menu &&
        p.pit?.phase !== "service" &&
        options.camera === "Cockpit";
      cabin(p, inside, options, machineTime);
      // A trailing car must never obscure the local driver's view.
      players.forEach((other, index) => {
        const gap = p.d - other.d;
        fleet[index].root.visible =
          i === index
            ? !inside
            : film
              ? !blocksView(camera.position, v, fleet[index].root, other.car)
              : gap < -3 || gap > 11 || Math.abs(other.x - p.x) > 2.05;
      });
      driverShadows(players, fleet, shadows, light, point, menu);
      dome.position.copy(camera.position);
      water.value = machineTime;
      if (strength)
        beams.forEach((beam, j) => {
          const car = players[j];
          if (!car || (!fleet[j].root.visible && j !== i) || menu)
            beam.set(0, 0, 0, 0);
          else {
            beam.set(car.x, car.d, strength, car.brake ? 1.7 : 0.36);
            tints[j].copy(fleet[j].lightColor);
          }
        });
      camera.updateProjectionMatrix();
      const seconds = options.motion ? machineTime : 0;
      if (!strength) for (const beam of beams) beam.z = 0;
      effects(players, fleet, options, menu, seconds, strength === 1, p);
      if (inside) {
        const enabled = a > 1.32 && !split && options.quality === "High";
        if (enabled) {
          fleet.forEach(
            (car, k) => (car.root.visible = i !== k && players[k].d < p.d),
          );
          road.userData.mirror.mirrorGain.value = 0;
        }
        cabin.mirror.render(renderer, scene, p, point, enabled);
        if (enabled)
          players.forEach((other, k) => {
            const gap = p.d - other.d;
            fleet[k].root.visible =
              i !== k &&
              (gap < -3 || gap > 11 || Math.abs(other.x - p.x) > 2.05);
          });
      }
      mirror.render(
        camera,
        p,
        options,
        split,
        menu,
        strength > 0.72,
        factor,
        !!film,
      );
      renderer.render(scene, camera);
      if (!film && !menu && !inside)
        speedFX.draw(left, bottom, w, h, p, options);
    }
  }
  return {
    renderer,
    dispose() {
      cabin.mirror.dispose();
      mirror.dispose();
      speedFX.dispose();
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
    clearRubber: () => marks.reset(),
    draw,
    inspect(n) {
      cabinStudio(renderer, fleet[0], n, innerWidth / innerHeight);
    },
    resize,
    turn(r) {
      angle = r;
    },
  };
}
