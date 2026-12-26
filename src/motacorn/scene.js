import { landscapeDetails } from "./surroundings.js";
import { optics, distantBike } from "./optics.js";
import * as T from "three";
import {
  V,
  PI,
  mesh,
  group,
  metal,
  solid,
  box,
  rod,
  motorcycle,
  batch,
} from "./bike.js";
import { bikes } from "./model.js";
export function dispose(scene) {
  scene.userData.release?.();
  const set = new Set([scene.environment]);
  scene.traverse((o) => {
    if (o.isInstancedMesh) o.dispose();
    if (o.isLight) o.shadow?.dispose();
    if (o.material) {
      set.add(o.material.map);
      set.add(o.material);
      set.add(o.geometry);
    }
  });
  set.forEach((t) => t?.dispose());
}
function canvas(w, h, draw) {
  let el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  draw(el.getContext("2d"));
  const tex = new T.CanvasTexture(el);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}
function light(s, power = 1) {
  s.add(new T.HemisphereLight(0xfbffff, 0xb1a299, 1.24 * power));
  const key = new T.DirectionalLight(0xfff1d9, 2.23 * power);
  key.position.set(-5, 9, -3);
  s.add(key);
  const rim = new T.DirectionalLight(0xc7ecff, 1.35 * power);
  rim.position.set(4, 3, 5);
  s.add(rim);
  return key;
}
function shadow(parent) {
  let map = canvas(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 3, 64, 64, 64);
    g.addColorStop(0, "rgba(0,0,0,.96)");
    g.addColorStop(0.53, "rgba(0,0,0,.65)");
    g.addColorStop(1, "transparent");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const m = new T.MeshBasicMaterial({
    map,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
  });
  for (let z of [0, -0.71, 0.71])
    mesh(
      parent,
      new T.PlaneGeometry(z ? 0.29 : 1.14, z ? 0.44 : 2.52),
      m,
      0,
      0.018,
      z,
    ).rotation.x = -PI / 2;
}
export function studio() {
  let s = new T.Scene();
  s.environment = canvas(1024, 512, (c) => {
    c.fillStyle = "#1e2e37";
    c.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 7; i++) {
      c.fillStyle = i % 2 ? "#e8ffff" : "#a9c1c5";
      c.fillRect(i * 155, 40, 114, 93);
      c.fillRect(i * 155, 166, 101, 8);
      c.fillStyle = "#ffffff";
      c.fillRect(i * 155, 210, 30, 42);
    }
    c.fillStyle = "#686865";
    c.fillRect(0, 265, 1024, 247);
  });
  s.environment.mapping = T.EquirectangularReflectionMapping;
  s.environmentIntensity = 1.65;
  light(s);
  let base = group(s);
  shadow(group(s));
  const g = mesh(s, new T.RingGeometry(1.15, 1.156, 120), solid(0x528381));
  g.rotation.x = -PI / 2;
  for (let i = 0; i < 72; i++) {
    const a = (i * PI) / 36;
    let tick = box(
      base,
      g.material,
      1.12 * Math.sin(a),
      0.001,
      1.12 * Math.cos(a),
      0.006,
      0.002,
      i % 6 ? 0.017 : 0.05,
    );
    tick.rotation.y = a;
  }
  batch(base);
  let bike;
  return {
    s,
    set(id, kit, rider = false, impact = null) {
      if (bike) {
        s.remove(bike.root);
        dispose(bike.root);
      }
      bike = motorcycle(id, kit, rider);
      bike.update({ lean: 0, fork: 0, posture: 0, impact }, 0);
      s.add(bike.root);
    },
    view(cam, angle, zoom = 1, tilt = 0.202) {
      cam.fov = 30;
      cam.updateProjectionMatrix();
      let r = Math.max(bike.torso ? 3.76 : 2.96, 5.18 / cam.aspect) / zoom;
      cam.position.set(
        r * Math.sin(angle),
        0.59 + r * tilt,
        -r * Math.cos(angle),
      );
      cam.lookAt(0, bike.torso ? 0.797 : 0.56, 0);
    },
  };
}
function textMat(str, bg = "#082c34", color = "#f6ffff") {
  return new T.MeshBasicMaterial({
    map: canvas(512, 96, (c) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, 512, 96);
      c.fillStyle = color;
      c.font = "italic 900 56px sans-serif";
      c.textAlign = "center";
      c.fillText(str, 256, 68, 480);
    }),
    side: T.DoubleSide,
  });
}
export async function landscape(g, kit) {
  const scene = new T.Scene(),
    t = g.track,
    route = t.id,
    id = route % 4,
    L = t.length,
    w = t.width / 2,
    night = g.config.time === "Night",
    dusk = g.config.time === "Dusk";
  const keys = [
    t.sky,
    "track",
    "stone",
    "ground",
    ["palm", "fir", "yucca", "plane"][id],
    ["bush", "plane", "juniper", "bush"][id],
    ["villa", "lodge", "workshop", "warehouse"][id],
  ];
  let loader = new T.TextureLoader();
  const loaded = await Promise.allSettled(
    keys.map(async (name) => {
      let tex = await loader.loadAsync("art/gp-" + name + ".webp");
      tex.colorSpace = T.SRGBColorSpace;
      tex.wrapS = tex.wrapT = T.RepeatWrapping;
      tex.anisotropy = 4;
      return tex;
    }),
  );
  if (loaded.some((a) => a.status === "rejected")) {
    for (let a of loaded) a.value?.dispose();
    throw Error("Missing circuit artwork");
  }
  const [sky, road, stone, grass, tree, bush, building] = loaded.map(
    (a) => a.value,
  );
  const factor = g.config.quality === "Low" ? 0.5 : 1;
  const panorama = canvas(3072 * factor, 1536 * factor, (c) => {
    c.scale(factor, factor);
    const grad = c.createLinearGradient(0, 300, 0, 1000);
    grad.addColorStop(0, night ? "#030615" : dusk ? "#473553" : "#207cc8");
    grad.addColorStop(0.71, night ? "#233252" : dusk ? "#ffa056" : "#8acbe3");
    grad.addColorStop(1, "#283540");
    c.fillStyle = grad;
    c.fillRect(0, 0, 3072, 1536);
    const h = route >= 4 ? 402 : 545,
      y =
        768 -
        h *
          (route >= 4
            ? (route >= 8
                ? [0.774, 0.88, 0.845, 0.779]
                : [0.847, 0.89, 0.88, 0.812])[id]
            : [0.625, 0.7, 0.705, 0.64][id]);
    for (let i = 0; i < 2; i++) {
      c.save();
      if (i) {
        c.translate(3072, 0);
        c.scale(-1, 1);
      }
      if (night && id !== 3) c.filter = "brightness(35%) saturate(80%)";
      if (dusk && id !== 2) c.filter = "sepia(46%) brightness(89%)";
      if (route === 10)
        c.drawImage(sky.image, 0, 630, sky.image.width, 269, 0, y, 1536, h);
      else if (route >= 4)
        c.drawImage(
          sky.image,
          0,
          [2, 316, 630, 943][id],
          sky.image.width,
          306,
          0,
          y,
          1536,
          h,
        );
      else c.drawImage(sky.image, 0, y, 1536, h);
      c.restore();
    }
    const blend = c.createLinearGradient(0, y, 0, y + 89);
    blend.addColorStop(0, night ? "#030615" : dusk ? "#473553" : "#207cc8");
    blend.addColorStop(1, "transparent");
    c.fillStyle = blend;
    c.fillRect(0, y, 3072, 89);
  });
  sky.dispose();
  let dome = mesh(
    scene,
    new T.SphereGeometry(700, 64, 32),
    new T.MeshBasicMaterial({
      side: T.BackSide,
      map: panorama,
      fog: false,
      depthWrite: false,
    }),
  );
  dome.renderOrder = -2;
  scene.environment = canvas(512, 256, (c) => {
    c.drawImage(panorama.image, 0, 0, 512, 256);
    c.fillStyle = "#494846";
    c.fillRect(0, 132, 512, 124);
    c.fillStyle = "white";
    c.fillRect(0, 124, 512, 2);
  });
  scene.environment.mapping = T.EquirectangularReflectionMapping;
  scene.environmentIntensity = night ? 1.38 : 1;
  const keyLight = light(scene, night ? 0.62 : dusk ? 0.82 : 1);
  const quality = g.config.quality || "Balanced",
    realShadow = quality === "High" && !g.config.twin;
  if (realShadow) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, {
      left: -13,
      right: 13,
      top: 13,
      bottom: -13,
      near: 0.5,
      far: 72,
    });
    keyLight.shadow.camera.updateProjectionMatrix();
    keyLight.shadow.bias = -0.00043;
    keyLight.shadow.normalBias = 0.019;
    scene.add(keyLight.target);
  }
  const scenery = group(scene);
  const asphalt = metal(0xffffff, 0.03, 0.84);
  asphalt.map = road;
  const ground = new T.MeshBasicMaterial({
    color: [0x8d9976, 0x5d873d, 0xdf955d, 0x484850][id],
    side: T.DoubleSide,
    map: grass,
  });
  const wall = metal(id === 3 ? 0x6d6371 : 0xc1c8cd, 0.12, 0.65);
  wall.map = stone;
  function band(a, b, h, k, m, sx = 1, sz = 7, skip = 0) {
    let positions = [],
      uv = [],
      idx = [];
    for (let d = 0; d <= L; d += 2) {
      let { p, x, y } = t.sample(d);
      for (let [dx, dy, u] of [
        [a, h, 0],
        [b, k, sx],
      ]) {
        positions.push(
          ...p.clone().addScaledVector(x, dx).addScaledVector(y, dy).toArray(),
        );
        uv.push(u, d / sz);
      }
      if (d && (!skip || Math.floor((d - 1) / 4) % 2 === skip - 1))
        idx.push(d - 2, d - 1, d, d - 1, d + 1, d);
    }
    let geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return mesh(scene, geo, m);
  }
  const surface = band(-w, w, 0, 0, asphalt, 2, 6);
  surface.receiveShadow = realShadow;
  let white = metal(0xfffbef, 0),
    red = metal(0xe2482a, 0.1),
    iron = metal(0x4a5055),
    cyan = solid(0x47fae0),
    warm = solid(0xffdf98),
    amber = metal(0xe88432),
    facade = metal(0xffffff, 0.09);
  facade.map = building;
  if (night) {
    facade.emissiveMap = building;
    facade.emissive.setHex(0xbfb3a8);
  }
  for (let s of [-1, 1]) {
    band(s * (w - 0.31), s * (w - 0.18), 0.012, 0.012, white);
    band(s * w, s * (w + 0.52), 0, 0.055, red, 1, 2, 1);
    band(s * w, s * (w + 0.52), 0, 0.055, white, 1, 2, 2);
    let coast = route === 4 || (id === 0 && s < 0);
    let verge = coast ? 4 : 19;
    band(s * (w + 0.5), s * (w + verge), 0, -1.38, ground, 3);
    band(
      s * (w + verge),
      s * (w + verge + 12),
      -1.38,
      -24,
      route === 5 ? ground : wall,
      6,
    );
    band(s * (w + 1), s * (w + 1), -0.08, 0.62, wall, 1, 3);
    band(s * (w + 1), s * (w + 1.18), 0.625, 0.625, white);
  }
  const panel = textMat("MOTACORN   //   RACING"),
    brand = textMat("M O T A C O R N", "#061b22", "#70f7e4"),
    trees = [tree, bush].map(
      (map) =>
        new T.MeshBasicMaterial({
          map,
          alphaTest: 0.54,
          side: T.DoubleSide,
          color: night ? 0x57667d : dusk ? 0xe9bd9c : 0xffffff,
        }),
    );
  const rand = (n) => {
    let x = Math.sin(n * 778.54) * 3356.25;
    return x - Math.floor(x);
  };
  function place(d, x, y = 0) {
    let a = t.sample(d);
    return a.p.clone().addScaledVector(a.x, x).addScaledVector(a.y, y);
  }
  function block(d, x, h, a, b, c, m) {
    let o = box(scenery, m, ...place(d, x, h).toArray(), a, b, c);
    o.quaternion.copy(t.sample(d).q);
    return o;
  }
  function sign(d, x, h, a, b, m) {
    const o = mesh(
      scenery,
      new T.PlaneGeometry(a, b),
      m,
      ...place(d, x, h).toArray(),
    );
    o.quaternion.copy(t.sample(d).q);
    return o;
  }
  for (let d = 0; d < L; d += 8)
    for (let s of [-1, 1]) {
      let n = d + 100 * s;
      block(d, (w + 1.02) * s, 0.71, 0.13, 0.15, 0.24, d % 24 ? warm : cyan);
      if (d % 32 === 0) {
        block(d, (w + 1.24) * s, 0.45, 0.16, 0.87, 0.16, iron);
        if (id === 3 || night) {
          block(d, (w + 1.25) * s, 3.15, 0.12, 6.3, 0.12, iron);
          block(d, (w + 0.4) * s, 6.22, 1.94, 0.12, 0.21, iron);
          block(d, w * s, 6.12, 0.89, 0.1, 0.31, warm);
        }
      }
      if (d % 48 === 0) {
        let o = sign(d, s * (w + 0.945), 0.34, 3.12, 0.56, panel);
        o.rotateY((-s * PI) / 2);
      }
      if (t.service && Math.abs(t.service - d) < 44) continue;
      if (
        (route === 11 && (s < 0 || d < 248)) ||
        (route === 10 && d < 560) ||
        (route === 8 && d < 380) ||
        (route === 9 && d < 295)
      )
        continue;
      if (route === 4 && d < 345) continue;
      if (id === 0 && s < 0 && d < L * 0.48) {
        if (d % 16 === 0) sign(d, -w - 3, 0.47, 2.1, 1.57, trees[1]);
        continue;
      }
      if ((id === 3 || d % 112 === 0) && d % 24 === 0) {
        let h = (id === 3 ? 8 : 5) + rand(n) * 5;
        block(d, s * (w + 14), h / 2 - 1, 9, h, 16, facade);
      } else if (d % 24 === 0) {
        const low = rand(n) > 0.58,
          h = low ? 1.45 + rand(n + 4) : 4 + rand(n + 4) * 6,
          x = s * (w + (low ? 2.8 : 5) + rand(n + 9) * 4);
        for (let j = 0; j < 2; j++) {
          let m = sign(d, x, h / 2 - 0.15, h * 0.95, h, trees[+low]);
          m.rotateY((j * PI) / 2 + 0.34);
        }
      }
    }
  for (let [i, z] of t.zones.entries()) {
    const gate = textMat("EXIT  0" + (i + 1), "#06574d");
    for (let s of [-1, 1]) {
      block(z.out, s * (w + 0.6), 1.62, 0.14, 3.26, 0.16, cyan);
      sign(z.out, s * (w - 0.39), 3.06, 2.78, 0.65, gate);
      sign(
        z.entry - 14,
        s * (w + 0.12),
        1.52,
        1.8,
        0.82,
        textMat(t.sample(z.apex).k < 0 ? "<<<" : ">>>", "#db5614"),
      );
    }
  }
  for (let s of [-1, 1]) block(0, s * (w + 0.37), 3, 0.31, 6, 0.31, iron);
  block(0, 0, 5.83, t.width + 1.2, 1.68, 0.38, iron);
  sign(0, 0, 5.83, 8.23, 1.52, brand).translateZ(0.21);
  for (let n = 0; n < 32; n++)
    block(
      (n % 2) * 0.39,
      -w + ((n + 0.5) * t.width) / 32,
      0.017,
      t.width / 32,
      0.02,
      0.39,
      white,
    );
  for (let n of [0, 4, 8, 12])
    block(n, [-0.9, 1.9, -2.3, 0.3][n / 4], 0.014, 1.36, 0.017, 0.13, white);
  if (route === 0) {
    for (let n = 0; n < L; n += 17) {
      let a = sign(n, w + 10, 2.52, 9, 7, trees[1]);
      a.rotateY(-1.15);
    }
    block(63, -w - 4, 3.4, 3, 7, 3, amber);
    block(63, -w - 4, 7.14, 4.6, 1.4, 4.8, facade);
    block(63, -w - 4, 8.1, 5.2, 0.48, 5.4, amber);
    for (let h of [1.6, 4.1, 6.15])
      block(63, -w - 4, h, 3.15, 0.33, 3.15, white);
    block(63, -w - 4, 9.46, 0.085, 3, 0.085, iron);
    block(63, -w - 3.3, 10.4, 1.43, 0.84, 0.085, amber);
  }
  if (route === 1) {
    block(74, 15, 3.6, 11, 7.5, 22, metal(0x699394));
    for (let n = 64; n < 86; n += 3)
      block(n, 9.43, 3.6, 0.21, 7.2, 0.17, white);
    let p = place(t.zones[0].apex, -13);
    rod(
      scenery,
      wall,
      p.toArray(),
      p
        .clone()
        .add(V(0, 7, 0))
        .toArray(),
      4,
    );
  }
  if (route === 2)
    for (let j of [0, 1]) {
      let p = place(413 + j * 13, w + 12);
      rod(
        scenery,
        amber,
        p.toArray(),
        p
          .clone()
          .add(V(0, 19, 0))
          .toArray(),
        4,
        1.25,
      );
    }
  if (route === 3)
    for (let n of [68, 118, 412, 885]) {
      for (let s of [-1, 1]) block(n, s * (w + 1), 2.8, 1.3, 5.6, 3, wall);
      block(n, 0, 6.35, w * 2 + 4, 1.73, 3, wall);
      block(n, 0, 5.44, w * 2, 0.1, 2.76, warm);
    }
  const led = solid(0xffc043),
    ruby = solid(0xff644b),
    navy = metal(0x174757),
    pearl = metal(0xe9dfc6);
  const span = (a, b, r, m) =>
    rod(scenery, m, place(...a).toArray(), place(...b).toArray(), r, r, 8);
  if (t.trap) {
    for (let [i, d] of t.trap.entries())
      for (let s of [-1, 1]) {
        block(d, s * (w + 0.32), 2, 0.15, 4, 0.15, led);
        sign(
          d,
          s * (w - 0.49),
          3.66,
          3.61,
          0.86,
          textMat(i ? "SPEED • END" : "SPEED TRAP", "#ed7a26", "#151d28"),
        );
      }
  }
  if (route === 4) {
    // Water and reeds at the lock gates, on the outer banks.
    const water = metal(0x116877, 0.51, 0.26);
    for (let side of [-1, 1]) {
      for (let d = 4; d < 332; d += 8)
        block(d, side * (w + 5.8), -0.29, 9.27, 0.1, 8.4, water);
      for (let n = 0; n < 28; n++) {
        const d = 307 + n * 1.5;
        span(
          [d, side * (w + 2.4), -0.3],
          [d + 0.67, side * (w + 2 + rand(n)), 0.71 + rand(n + 1)],
          0.054,
          navy,
        );
      }
    }
    // Four concrete sluice towers with steel stays, reflecting panels and a tide gauge.
    for (let s of [-1, 1]) {
      for (let d = 12; d < 346; d += 7)
        block(d, (w + 1.21) * s, 0.88, 0.24, 0.18, 7.15, navy);
      for (let d of [64, 143, 222, 301]) {
        block(d, s * (w + 2.6), 4.5, 2.85, 16, 3.6, pearl);
        block(d, s * (w + 2.6), 12.2, 3.08, 0.81, 4.02, navy);
        block(d, s * (w + 2.6), 12.81, 2.91, 0.28, 3.59, led);
        for (let j of [-1, 1])
          for (let k = 1; k < 5; k++)
            span(
              [d, s * (w + 1.84), 11.4],
              [d + j * k * 9, s * (w + 1.5), 1],
              0.061,
              pearl,
            );
        block(d, s * (w + 5.3), 3, 3.6, 6.5, 4.4, navy);
        block(d, s * (w + 4.9), 6.3, 5, 0.19, 4.7, cyan);
      }
    }
    for (let d of [64, 222]) {
      block(d, 0, 10, 2 * w + 4, 0.7, 1.3, navy);
      block(d, 0, 9.5, 2 * w + 4, 0.19, 0.99, led);
    }
    for (let d of [294, 318, 344])
      sign(
        d,
        w,
        2.52,
        3.43,
        0.95,
        textMat("RIGHT   >>>", "#ffdb4e", "#0b1728"),
      );
  }
  if (route === 5) {
    for (let n of [90, 312, 875]) {
      let x = w + 6;
      block(n, x, 6, 4.2, 14, 4.2, wall);
      block(n, x, 13.1, 5, 0.56, 5, pearl);
      for (let l of [-1, 1])
        for (let r of [-1, 1])
          block(n + l * 1.67, x + r * 1.67, 14.9, 0.24, 3.6, 0.24, iron);
      span([n, x, 14], [n, x, 15.3], 0.78, amber);
      let roof = mesh(
        scenery,
        new T.ConeGeometry(4, 5, 4),
        navy,
        ...place(n, x, 19).toArray(),
      );
      roof.rotation.y = PI / 4;
    }
    for (let d of [240, 266, 291])
      sign(d, -w, 2.34, 3.52, 1.04, textMat("TIGHTENS", "#fcee9b", "#102425"));
  }
  if (route === 6) {
    for (let line of [52, 219, 744]) {
      for (let s of [-1, 1])
        for (let off of [-2, 2])
          block(line + off, s * (w + 1.5), 5, 0.42, 11, 0.46, amber);
      for (let offset of [8, 10.1])
        block(line, 0, offset, 2 * w + 7, 0.29, 4.8, iron);
      for (let x = -w - 2; x < w + 2; x += 2.5)
        span([line + 2, x, 8], [line + 2, x + 2.5, 10], 0.16, amber);
      sign(
        line + 2.55,
        0,
        9,
        6.05,
        1.23,
        textMat("OCHRE   WORKS", "#d78823", "#172531"),
      );
    }
    for (let d = 44; d < 420; d += 18) {
      block(d, -w - 6, 6, 0.37, 12, 0.5, amber);
      block(d, -w - 6, 11.5, 3, 1.65, 18.2, iron);
    }
  }
  if (route === 7) {
    const lanterns = [ruby, warm, led];
    for (let d = 26; d < L; d += 53) {
      if (d > 340 && d < 465) continue;
      for (let s of [-1, 1])
        block(d, s * (w + 0.77), 3.98, 0.145, 8.18, 0.145, navy);
      for (let j = -4; j <= 4; j++) {
        const x = (j * (w + 0.77)) / 4,
          y = 6.1 + 0.12 * j * j;
        if (j < 4)
          span(
            [d, x, y],
            [d, x + (w + 0.77) / 4, 6.1 + 0.12 * (j + 1) ** 2],
            0.027,
            iron,
          );
        let o = mesh(
          scenery,
          new T.SphereGeometry(0.334, 10, 8),
          lanterns[Math.abs(d + j) % 3],
          ...place(d, x, y - 0.38).toArray(),
        );
        o.scale.y = 1.26;
        block(d, x, y - 0.789, 0.28, 0.084, 0.28, navy);
      }
    }
    for (let d of [302, 325, 450, 476]) {
      for (let side of [-1, 1]) {
        block(d, side * (w + 0.67), 2.4, 0.13, 4.8, 0.15, navy);
        sign(
          d,
          side * (w + 0.4),
          3.5,
          1.4,
          2.1,
          textMat("FESTIVAL", "#982741", "#ffd195"),
        );
      }
    }
    for (let d = 364; d <= 410; d += 5) {
      block(d, 0, 5.44, t.width + 4, 1.4, 5.3, wall);
      for (let s of [-1, 1]) {
        block(d, s * (w + 1.23), 2.56, 0.55, 5.06, 5.1, navy);
        block(d, s * (w - 0.28), 4.6, 0.22, 0.15, 5.15, cyan);
      }
    }
    for (let n of [405, 425, 444])
      sign(
        n,
        w - 0.2,
        2.34,
        3.32,
        0.88,
        textMat("HAIRPIN", "#ffda4b", "#0b1728"),
      );
  }
  const environment = landscapeDetails({
    scene,
    scenery,
    t,
    night,
    dusk,
    block,
    span,
    place,
    sign,
    textMat,
    trees,
    rand,
    iron,
    pearl,
    wall,
    amber,
    navy,
    warm,
    cyan,
    led,
    canvas,
    quality,
  });
  batch(scenery);
  const cockpit = group(scene),
    chrome = metal(0x9ca6a9, 0.85, 0.24),
    dash = metal(0x11191e, 0.24, 0.45),
    bronze = metal(0xce8e39, 0.74, 0.25),
    glove = metal(kit.part === 4 ? 0xcc3821 : 0x182125, 0.15, 0.53);
  for (let s of [-1, 1]) {
    const x = s * 0.204;
    rod(cockpit, dash, [x, 0.02, 0], [s * 0.47, 0.095, 0.041], 0.041, 0.036);
    rod(cockpit, chrome, [x, 0.01, 0], [s * 0.12, -0.05, 0], 0.055, 0.034);
    rod(cockpit, chrome, [x, -0.07, 0], [x, 0.052, -0.051], 0.061);
    rod(cockpit, bronze, [x, 0.05, -0.051], [x, 0.064, -0.058], 0.038);
    rod(cockpit, dash, [x, 0.06, -0.058], [x, 0.074, -0.062], 0.014, 0.017, 6);
    rod(
      cockpit,
      chrome,
      [s * 0.278, 0.127, 0],
      [s * 0.475, 0.139, 0.019],
      0.008,
    );
    rod(
      cockpit,
      dash,
      [s * 0.288, 0.048, 0.024],
      [s * 0.305, 0.128, -0.013],
      0.042,
    );
    rod(
      cockpit,
      glove,
      [s * 0.445, -0.02, 0.23],
      [s * 0.381, 0.128, 0.038],
      0.066,
      0.057,
    );
    rod(
      cockpit,
      iron,
      [s * 0.413, 0.051, 0.132],
      [s * 0.405, 0.068, 0.116],
      0.068,
      0.065,
    );
    rod(
      cockpit,
      metal(kit.paint || bikes[g.p.b].paint),
      [s * 0.421, 0.029, 0.161],
      [s * 0.418, 0.038, 0.148],
      0.069,
      0.068,
    );
    for (let i = 0; i < 4; i++) {
      let q = s * (0.337 + i * 0.027);
      rod(cockpit, glove, [q, 0.119, 0.072], [q, 0.132, -0.001], 0.018);
      rod(cockpit, iron, [q, 0.134, 0.06], [q, 0.145, 0.037], 0.015);
    }
    rod(
      cockpit,
      dash,
      [s * 0.281, 0.058, 0],
      [s * 0.132, 0.151, -0.148],
      0.008,
    );
  }
  rod(cockpit, iron, [0.296, 0.085, -0.048], [0.296, 0.162, -0.06], 0.032);
  rod(
    cockpit,
    metal(0xe6cb92, 0.1),
    [0.296, 0.157, -0.06],
    [0.296, 0.215, -0.071],
    0.039,
  );
  rod(cockpit, dash, [0.296, 0.21, -0.071], [0.296, 0.223, -0.073], 0.043);
  box(cockpit, dash, 0, 0.044, -0.094, 0.344, 0.211, 0.081).rotation.x = -0.32;
  box(cockpit, iron, 0, 0.152, -0.141, 0.339, 0.014, 0.044);
  if (g.config.rearCamera && realShadow) {
    box(cockpit, dash, 0, 0.208, -0.096, 0.257, 0.093, 0.022);
    for (const s of [-1, 1])
      rod(
        cockpit,
        iron,
        [s * 0.088, 0.168, -0.099],
        [s * 0.106, 0.152, -0.133],
        0.008,
      );
  }
  const trimDash = metal(bikes[g.p.b].accent);
  for (let i of [-1, 1]) {
    box(cockpit, trimDash, i * 0.162, 0.068, -0.061, 0.008, 0.106, 0.012);
    for (let j = 0; j < 4; j++)
      rod(
        cockpit,
        iron,
        [i * (0.35 + 0.021 * j), 0.122, 0.084],
        [i * (0.35 + 0.021 * j), 0.149, 0.074],
        0.009,
      );
  }
  const lamps = Array.from({ length: 13 }, (_, j) =>
    box(scene, (j < 9 ? cyan : warm).clone(), 0, 0, 0, 0.017, 0.006, 0.005),
  );
  batch(cockpit);
  const racers = g.riders.map((p, i) => {
    let model = motorcycle(
      p.b,
      i && g.config.twin
        ? g.config.kit2
        : i
          ? { paint: ["", "#d76218", "#205dde", "#c63140"][i] }
          : kit,
      true,
      (i === 0 || g.config.twin) && quality !== "Low",
    );
    if (realShadow)
      model.root.traverse((o) => {
        if (o.isMesh) o.castShadow = true;
      });
    if (i && !g.config.twin) {
      model.simple = distantBike(
        model.root,
        ["", 0xd76218, 0x205dde, 0xc63140][i],
      );
      model.simple.visible = false;
    }
    shadow(model.root);
    scene.add(model.root);
    return model;
  });
  const rainGeo = new T.BufferGeometry(),
    rainPts = [];
  for (let i = 0; i < 500; i++) {
    let x = rand(i + 5) * 16 - 8,
      y = rand(i + 12) * 12 - 6,
      z = rand(i + 56) * -13;
    rainPts.push(x, y, z, x + 0.025, y - 0.19, z + 0.06);
  }
  rainGeo.setAttribute("position", new T.Float32BufferAttribute(rainPts, 3));
  let rain = new T.LineSegments(
    rainGeo,
    new T.LineBasicMaterial({
      color: 0xd1e9ff,
      transparent: true,
      opacity: 0.47,
    }),
  );
  scene.add(rain);
  const opticsPass = optics(scene, g, surface, asphalt, panorama, {
    cockpit,
    lamps,
    racers,
    dome,
    rain,
  });
  scene.userData.release = opticsPass.dispose;
  const wetness = opticsPass.coatWet;
  function weather(mode) {
    let wet = mode === "Rain",
      fog = mode === "Fog",
      dust = mode === "Dust";
    rain.visible = wet;
    wetness.value = +wet;
    red.roughness = white.roughness = wet ? 0.15 : 0.57;
    asphalt.roughness = wet ? 0.22 : 0.85;
    asphalt.metalness = wet ? 0.36 : 0.02;
    scene.fog = new T.FogExp2(
      dust ? 0xc69469 : night ? 0x21243e : 0xbfcfdc,
      fog ? 0.016 : dust ? 0.009 : wet ? 0.006 : 0.0026,
    );
    dome.material.color.set(
      wet ? 0x9eb1c9 : fog ? 0xbec5cd : dust ? 0xdeaa77 : 0xffffff,
    );
    dome.material.fog = fog || dust;
    dome.material.needsUpdate = true;
  }
  weather(g.config.weather);
  return {
    scene,
    weather,
    prepass: opticsPass.prepass,
    plants: environment.plants,
    draw(cam, view, alpha, stable, player = 0) {
      environment.update(g.ticks / 60, stable);
      const focus = g.riders[player];
      if (realShadow) {
        const p = t.sample(focus.d + 4).p;
        keyLight.target.position.copy(p);
        keyLight.position.copy(p).add(V(-14, dusk ? 10 : 24, 11));
      }
      for (let [i, o] of racers.entries()) {
        const a = g.riders[i],
          d = T.MathUtils.lerp(a.prevD, a.d, alpha),
          loc = t.at(d),
          x = T.MathUtils.lerp(a.prevX, a.x, alpha);
        o.root.position.copy(loc.p).addScaledVector(loc.x, x);
        o.root.quaternion.copy(loc.q);
        o.root.rotateY(-a.lat * 0.019 - Math.sign(a.lean) * a.slip * 0.32);
        if (o.simple) {
          o.simple.visible =
            Math.abs(a.d - focus.d) > (quality === "Low" ? 24 : 52);
          o.lean.visible = !o.simple.visible;
          o.simple.rotation.z = -a.lean;
        }
        if (o.lean.visible)
          o.update(
            {
              ...a,
              calm: stable,
              lean: T.MathUtils.lerp(a.prevLean, a.lean, alpha),
            },
            a.roll,
          );
        o.root.visible = i !== player ? !a.done && !a.fade : view < 2;
        if (i !== player) continue;
        const portrait = cam.aspect < 0.86,
          near = view > 1;
        let back = near
            ? view === 3
              ? 0.08
              : -0.78
            : view === 0
              ? portrait
                ? 4.37
                : 3.91
              : 5.15,
          height = near
            ? view === 3
              ? 1.366
              : 1.04
            : view === 0
              ? 1.62
              : 2.15;
        if (view === 3)
          height +=
            a.shock * 0.49 -
            a.fork * 0.34 -
            a.posture * 0.117 +
            (stable ? 0 : Math.sin(a.roll * 0.5) * 0.006);
        cam.fov = (portrait ? 74 : 60) + (stable ? 0 : a.v * 0.1);
        cam.updateProjectionMatrix();
        cam.position
          .copy(o.root.position)
          .addScaledVector(loc.f, -back)
          .addScaledVector(loc.y, height)
          .addScaledVector(
            loc.x,
            view === 1 ? (x > w - 2 ? -1.65 : 1.65) : near ? a.lean * 0.52 : 0,
          );
        let look = t
          .at(d + (near ? 10 : 8))
          .p.addScaledVector(loc.x, x * 0.85)
          .addScaledVector(loc.y, near ? 1.12 : 0.41);
        cam.up.copy(loc.y);
        cam.lookAt(look);
        if (!stable) cam.rotateZ(-a.lean * (view === 3 ? 0.53 : 0.073));
        cockpit.visible = view === 3;
        for (let lamp of lamps) lamp.visible = cockpit.visible;
        if (cockpit.visible) {
          cockpit.position.copy(cam.position);
          cockpit.quaternion.copy(cam.quaternion);
          const half = Math.tan((cam.fov * PI) / 360);
          cockpit.translateZ(-0.78);
          cockpit.translateY(-0.78 * half + 0.039);
          cockpit.scale.setScalar(Math.min(1.16, cam.aspect * half * 1.23));
          cockpit.rotateZ(stable ? 0 : -a.lean * 0.08);
          cockpit.rotateY(-a.steering * 0.51);
          cockpit.updateMatrixWorld();
          lamps.forEach((o, j) => {
            o.position
              .set((j - 6) * 0.023, 0.14, -0.079)
              .applyMatrix4(cockpit.matrixWorld);
            o.quaternion.copy(cockpit.quaternion);
            o.scale.copy(cockpit.scale);
            o.material.color.set(
              (a.rpm / bikes[a.b].rpm) * 13 > j
                ? j < 9
                  ? 0x47fae0
                  : 0xff934c
                : 0x47525a,
            );
          });
        }
        dome.position.copy(cam.position);
        rain.position.copy(cam.position);
        rain.quaternion.copy(cam.quaternion);
        rain.translateY(stable ? 0 : 1 - (g.ticks % 10) * 0.21);
      }
    },
  };
}
