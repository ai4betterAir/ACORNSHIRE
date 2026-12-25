import * as T from "three";
import {
  V,
  group,
  box,
  oval,
  cyl,
  hoop,
  bar,
  bake,
  shadow,
  fabric,
} from "./world.js";
import { terrain, route, landing, goal } from "./sky-model.js";
import { clamp, delta, random } from "./valley-model.js";
import { aircraft, smokeColour } from "./aircraft.js";
const { PI, sin, cos, abs, max, min } = Math,
  tau = 2 * PI;
const cream = "#fff6dc",
  gold = "#ffb50c",
  dark = "#223d4e",
  red = "#e24017",
  teal = "#007876",
  oak = "#855332";
function mountains(scene) {
  // Subdivide the terrain so the camera can cull mountains behind the pilot.
  const terrainMat = new T.MeshBasicMaterial({ vertexColors: true });
  for (let a = 0; a < 8; a++)
    for (let b = 0; b < 8; b++) {
      const geom = new T.PlaneGeometry(300, 300, 28, 28);
      geom.rotateX(-PI / 2);
      geom.translate(300 * a - 1050, 0, 300 * b - 1050);
      const pos = geom.attributes.position,
        colors = [];
      const white = new T.Color("#edf8ff"),
        rock = new T.Color("#756f68"),
        pine = new T.Color("#34765e"),
        grass = new T.Color("#87b743"),
        sand = new T.Color("#eac58a");
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i),
          z = pos.getZ(i),
          y = terrain(x, z);
        pos.setY(i, y);
        const a = terrain(x + 4, z) - terrain(x - 4, z),
          b = terrain(x, z + 4) - terrain(x, z - 4);
        const slope = Math.hypot(a, b) / 8,
          noise = sin(x * 0.039 + z * 0.12) + cos(z * 0.23 - x * 0.12);
        const c = grass
          .clone()
          .lerp(pine, clamp((y + noise * 8) / 96, 0, 1))
          .lerp(rock, clamp((slope - 0.57) * 1.55, 0, 1));
        if (y > -2)
          c.lerp(white, clamp((y + noise * 8 - 132 - slope * 16) / 35, 0, 1));
        else c.lerp(sand, clamp((-y - 2) * 0.32, 0, 1));
        const shade =
          clamp(1 + (a * 0.52 - b * 0.39) / 9, 0.52, 1.28) + noise * 0.046;
        c.multiplyScalar(shade);
        if (shade < 0.85) c.b += 0.06;
        colors.push(c.r, c.g, c.b);
      }
      geom.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
      scene.add(new T.Mesh(geom, terrainMat));
    }
  const lake = new T.Mesh(
    new T.PlaneGeometry(2390, 2390),
    new T.ShaderMaterial({
      uniforms: { time: { value: 0 } },
      vertexShader:
        "varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}",
      fragmentShader: `uniform float time;varying vec3 v;
 void main(){float a=sin(.37*v.x+v.z*1.7+time)+sin(.19*v.z+v.x*.81+time*1.4);
 float b=sin(.052*v.x+v.z*.03+a*.16);
 vec3 c=mix(vec3(.025,.49,.65),vec3(.055,.83,.79),b*.5+.5)+max(0.,a-1.8)*1.4;
 gl_FragColor=vec4(mix(c,vec3(.77,.9,1.),smoothstep(300.,1250.,distance(cameraPosition,v))),1.);}`,
    }),
  );
  lake.rotation.x = -PI / 2;
  lake.position.y = -6;
  scene.add(lake);
  return lake.material.uniforms.time;
}
function skyDome(scene, rng) {
  const sky = new T.Mesh(
    new T.SphereGeometry(2950, 32, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        "varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",
      fragmentShader: `varying vec3 p;void main(){vec3 n=normalize(p);float sun=max(0.,dot(n,normalize(vec3(.68,.31,-1.))));
 vec3 c=mix(vec3(.87,.96,1.),vec3(.05,.47,.87),smoothstep(-.12,.55,n.y));
 gl_FragColor=vec4(c+vec3(1.,.75,.48)*(.44*pow(sun,16.)+.9*pow(sun,490.)),1.);}`,
    }),
  );
  scene.add(sky);
  // Billows with feathered edges. Sprites have depth, so peaks can occlude them.
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 188;
  const c = canvas.getContext("2d");
  for (let i = 0; i < 68; i++) {
    const u = rng(),
      x = 65 + u * 384,
      y = 126 - sin(PI * u) * rng() * 55,
      r = 22 + rng() * 37;
    const grad = c.createRadialGradient(x, y - r * 0.28, 0, x, y, r);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.73, "#ffffffcf");
    grad.addColorStop(1, "#e3f3ff00");
    c.fillStyle = grad;
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  const material = new T.SpriteMaterial({
    map: new T.CanvasTexture(canvas),
    transparent: true,
    depthWrite: false,
    opacity: 0.89,
  });
  const clouds = group(scene);
  for (let i = 0; i < 65; i++) {
    const m = new T.Sprite(material),
      a = i * 2.4,
      r = 575 + rng() * 670,
      w = 160 + rng() * 320;
    m.position.set(sin(a) * r, 228 + rng() * 170, r * cos(a));
    m.scale.set(w, w * 0.37, 1);
    clouds.add(m);
  }
  return { sky, clouds };
}
function forest(scene, rng) {
  // Batch pine canopies by hillside. Avoid thousands of tiny instance draws
  // in software WebGL while retaining the tree line on nearby slopes.
  const patches = new Map(),
    mat = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }),
    c = new T.Color();
  for (let i = 0; i < 3800; i++) {
    const x = rng() * 1850 - 925,
      z = rng() * 1850 - 925,
      h = terrain(x, z);
    if (
      h < -2 ||
      h > 112 ||
      (abs(x) < 65 && z > 110 && z < 478) ||
      Math.hypot(x + 177, z - 199) < 38
    )
      continue;
    const key = Math.floor(x / 310) + "," + Math.floor(z / 310);
    if (!patches.has(key)) patches.set(key, { points: [], colors: [] });
    const { points, colors } = patches.get(key),
      size = 6 + rng() * 13,
      hue = 0.29 + rng() * 0.14;
    for (let j = 0; j < 2; j++) {
      const r = size * (0.27 - 0.08 * j),
        base = h + size * (j * 0.34 - 0.15);
      c.setHSL(hue, 0.47, 0.18 + j * 0.055 + rng() * 0.12);
      for (let k = 0; k < 6; k++) {
        const a = (tau * k) / 6,
          b = (tau * (k + 1)) / 6;
        points.push(
          x,
          base + size * 0.89,
          z,
          x + r * cos(b),
          base,
          z + r * sin(b),
          x + r * cos(a),
          base,
          z + r * sin(a),
        );
        for (let u = 0; u < 3; u++) colors.push(c.r, c.g, c.b);
      }
    }
  }
  for (const { points, colors } of patches.values()) {
    const geom = new T.BufferGeometry();
    geom.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    geom.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    geom.computeVertexNormals();
    scene.add(new T.Mesh(geom, mat));
  }
}
function airport(g) {
  const tarmac = "#535862";
  box(g, tarmac, 0, 0.06, 273, 34, 0.13, 258);
  for (const k of [-1, 1]) {
    box(g, cream, k * 15.78, 0.139, 273, 0.27, 0.025, 254);
    for (let j = 0; j < 27; j++) {
      box(
        g,
        j < 3 || j > 23 ? red : gold,
        k * 17.9,
        0.27,
        149 + j * 9.5,
        0.43,
        0.6,
        0.43,
      );
      if (j < 6) box(g, cream, k * (3.4 + j * 1.91), 0.14, 392, 1.27, 0.02, 12);
    }
    for (let j = 0; j < 6; j++)
      box(g, cream, 4 * k, 0.18, 420 + j * 6, 2.7, 0.34, 0.56);
    box(g, cream, k * 6.32, 0.15, 357, 3.03, 0.037, 16);
    for (let i = 0; i < 3; i++) {
      const x = k * 41,
        z = 225 + i * 51;
      box(g, cream, x, 6, z, 21, 12, 36);
      box(g, dark, x - k * 10.55, 4.92, z, 0.24, 9.85, 30);
      for (const s of [-1, 1])
        box(
          g,
          i === 1 ? teal : red,
          x + s * 5.6,
          13.79,
          z,
          12.3,
          0.55,
          38,
        ).rotation.z = -s * 0.33;
      for (let j = 0; j < 9; j++)
        box(g, "#67889b", x - k * 10.74, j + 0.41, z, 0.15, 0.35, 29.5);
    }
  }
  for (let i = 0; i < 14; i++)
    box(g, cream, 0, 0.145, 156 + i * 17, 0.54, 0.024, 9);
  cyl(g, cream, 34, 10, 173, 4, 6, 20, 8);
  cyl(g, dark, 34, 20, 173, 7.6, 7, 0.95, 8);
  cyl(g, "#187c9c", 34, 22, 173, 6.2, 5.55, 3.5, 8);
  cyl(g, red, 34, 24.3, 173, 3, 7.7, 1.6, 8);
  cyl(g, cream, 34, 27, 173, 0.13, 0.2, 6);
  cyl(g, metalColor, -23, 5, 270, 0.12, 0.18, 10);
  for (let i = 0; i < 6; i++)
    cyl(
      g,
      i % 2 ? cream : red,
      -23 - i * 0.83,
      10 - i * 0.095,
      270,
      0.76 - i * 0.082,
      0.84 - i * 0.082,
      0.88,
    ).rotation.z = 1.68;
}
const metalColor = "#788284";
function landmarks(scene, rng) {
  const g = group(scene);
  airport(g);
  for (let i = 0; i < 35; i++) {
    const a = i * 2.4,
      r = 1320 + rng() * 330,
      h = 305 + rng() * 300;
    const peak = group(g, r * sin(a), -40, r * cos(a));
    cyl(peak, "#47758a", 0, h * 0.28, 0, 145, 490, h * 0.56, 9);
    cyl(peak, "#f6faff", 0, h * 0.716, 0, 28, 146, h * 0.319, 9);
  }
  const x = -211,
    z = -355,
    y = terrain(x, z);
  cyl(g, cream, x, y + 9, z, 16, 18, 22);
  oval(g, teal, x, y + 20, z, 15, 13, 15);
  bar(g, dark, V(x, y + 21, z), V(x + 19, y + 43, z), 3.24);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4,
      x = -177 + cos(a) * 28,
      z = 199 + sin(a) * 26;
    const base = terrain(x, z);
    if (base < -3) continue;
    box(g, cream, x, base + 3, z, 9, 8, 9);
    for (const k of [-1, 1])
      box(
        g,
        i % 2 ? teal : red,
        x + 2.63 * k,
        base + 8,
        z,
        6.2,
        0.45,
        10.1,
      ).rotation.z = -k * 0.41;
    box(g, oak, x, base + 3, z + 4.52, 3, 6, 0.12);
  }
  const target = hoop(g, red, -177, terrain(-177, 199) + 1, 199, 12, 1.9);
  target.rotation.x = PI / 2;
  for (const [i, k] of [
    [6, -1],
    [7, 1],
    [8, -1],
  ]) {
    const p = route[i],
      b = group(g, p.x + 64 * k, p.y + 8, p.z + 16);
    for (let j = 0; j < 14; j++)
      fabric(
        b,
        j % 2 ? cream : i === 7 ? teal : red,
        (u, v) => {
          const a = (tau * (j + u)) / 14,
            r = 16 * sin(v * PI * 0.94 + 0.16) * (1.05 - v * 0.22);
          return V(r * cos(a), 19 * cos(v * PI), r * sin(a));
        },
        4,
        16,
      );
    box(b, oak, 0, -25, 0, 6, 5, 6);
    for (const side of [-1, 1])
      bar(b, dark, V(3 * side, -25, 0), V(5 * side, -17, 0), 0.28);
  }
  const arch = group(g, 228, 0, -103);
  arch.rotation.y = -0.73;
  for (const k of [-1, 1]) {
    cyl(arch, "#807565", k * 53, 41, 0, 12, 20, 105, 8);
    cyl(arch, "#66894b", k * 53, 93, 0, 12, 14, 6, 8);
  }
  for (let i = 0; i <= 20; i++) {
    const a = (PI * i) / 20;
    box(
      arch,
      i % 2 ? "#ae9781" : "#b9a389",
      53 * cos(a),
      88 + 53 * sin(a),
      0,
      20,
      8.75,
      17,
    ).rotation.z = a;
  }
  bake(g);
}
function beacon(scene) {
  const root = group(scene),
    ring = hoop(root, gold, 0, 0, 0, 24, 0.81);
  ring.material.emissive.setHex(0xb86300);
  hoop(root, cream, 0, 0, 0, 22.77, 0.24);
  for (let i = 0; i < 12; i++) {
    const a = (i * PI) / 6;
    box(root, cream, 24 * cos(a), 24 * sin(a), 0, 1.88, 2.4, 1.91).rotation.z =
      a;
  }
  for (const k of [-1, 1]) bar(root, gold, V(0, 14, 0), V(k * 5, 18, 0), 0.94);
  const icon = group(root);
  box(icon, gold, 0, 0, 0, 4.5, 4.5, 1).rotation.z = PI / 4;
  return { root, icon };
}
export function skyView(canvas, wear, look) {
  const r = new T.WebGLRenderer({
    canvas,
    antialias: devicePixelRatio >= 0.75,
    powerPreference: "high-performance",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(54, 1, 0.15, 3950),
    rng = random;
  scene.fog = new T.FogExp2("#cde8f4", 0.00107);
  scene.add(new T.HemisphereLight(0xfff9fa, 0x9ac3c2, 1.84));
  const sun = new T.DirectionalLight(0xffefcd, 2.39);
  sun.position.set(-65, 130, 78);
  scene.add(sun);
  const time = mountains(scene),
    { sky, clouds } = skyDome(scene, rng);
  forest(scene, rng);
  landmarks(scene, rng);
  const plane = aircraft(scene, wear, look),
    marker = beacon(scene),
    shade = shadow(scene, 0, 4.41);
  const chute = group(scene);
  oval(chute, red, 0, 5, 0, 3.57, 1.84, 3.57);
  for (const d of [-1, 1])
    bar(chute, cream, V(d, 0, 0), V(d * 2.91, 5, 0), 0.054);
  box(chute, oak, 0, 0, 0, 2, 2, 2);
  box(chute, gold, 0, 0, 0, 2.1, 2.1, 0.56);
  const trails =
    wear.trail === "clear"
      ? []
      : plane.tips.map((tip) => {
          const geo = new T.BufferGeometry(),
            verts = new Float32Array(3 * 48);
          geo.setAttribute("position", new T.BufferAttribute(verts, 3));
          const m = new T.Line(
            geo,
            new T.LineBasicMaterial({
              color: smokeColour(wear),
              transparent: true,
              opacity: 0.93,
            }),
          );
          m.frustumCulled = false;
          scene.add(m);
          return { tip, m, verts };
        });
  let heading, lastPlane;
  const projected = V(0, 0, 0);
  function draw(s, t, dt, mode = "chase") {
    const intro = mode === "welcome",
      cockpit = mode === "nose",
      p = s.p,
      w = canvas.clientWidth,
      H = canvas.clientHeight,
      aspect = w / H;
    if (!w || !H) return;
    const ratio = min(1.7, devicePixelRatio, 1610 / w);
    if (
      canvas.width !== Math.floor(w * ratio) ||
      canvas.height !== Math.floor(H * ratio)
    ) {
      r.setPixelRatio(ratio);
      r.setSize(w, H, false);
    }
    camera.aspect = aspect;
    camera.fov = cockpit ? 70 : aspect < 0.85 ? 69 : 54;
    camera.updateProjectionMatrix();
    time.value = t;
    clouds.position.x = sin(t * 0.018) * 62;
    const h = p.h;
    plane.root.position.set(p.x, p.y + 0.14, p.z);
    plane.root.rotation.set(p.pitch, -h, -p.bank, "YXZ");
    plane.animate(p, t, landing(s));
    plane.root.visible = !cockpit;
    const base = max(-6, terrain(p.x, p.z));
    shade.position.set(p.x, base + 0.21, p.z);
    shade.material.opacity = clamp(0.89 - (p.y - base) / 47, 0, 0.89);
    shade.visible = p.y - base < 40;
    const snap = !dt || s.p !== lastPlane;
    if (snap) heading = h;
    else heading += delta(h - heading) * (1 - Math.exp(-5.9 * dt));
    lastPlane = p;
    for (const tr of trails) {
      const tip = plane.root.localToWorld(tr.tip.clone());
      tr.m.visible = !p.ground && !intro;
      tr.verts.copyWithin(3, 0, 141);
      for (let i = 0; i < (snap || p.ground ? 48 : 1); i++)
        tip.toArray(tr.verts, i * 3);
      tr.m.geometry.attributes.position.needsUpdate = true;
    }
    const g = goal(s);
    marker.root.visible =
      !!g && !intro && mode !== "photo" && s.index !== route.length - 1;
    if (g) {
      marker.root.position.set(g.x, g.y, g.z);
      marker.root.rotation.y = Math.atan2(p.x - g.x, p.z - g.z);
      marker.root.scale.setScalar(g.action ? 1.16 : g.r / 25);
      marker.icon.visible = !!g.action;
    }
    chute.visible = !!s.drop;
    if (s.drop) {
      const q = s.drop.from,
        f = clamp(s.drop.age / 5, 0, 1);
      chute.scale.setScalar(clamp(s.drop.age * 2, 0.08, 1));
      chute.position.set(
        q.x + (-177 - q.x) * f,
        (q.y - 1) * (1 - f) + 4 * f,
        q.z + (199 - q.z) * f,
      );
    }
    const side = aspect > 1.05 ? 1 : 0;
    if (mode === "photo") {
      plane.root.visible = false;
      camera.position.set(p.x, p.y + 1.4, p.z);
      camera.lookAt(-211, terrain(-211, -355) + 16, -355);
      camera.fov = 42;
      camera.updateProjectionMatrix();
    } else if (intro) {
      const a = h + 2.26,
        d = side ? 15 : 19;
      const off = side ? 4.4 : 0;
      camera.position.set(
        p.x - d * sin(a) - off * cos(a),
        p.y + (side ? 5.3 : 8),
        p.z + d * cos(a) - off * sin(a),
      );
      camera.lookAt(
        p.x - off * cos(a),
        p.y + (side ? 1.68 : -3.35),
        p.z - off * sin(a),
      );
    } else if (cockpit) {
      camera.position.set(p.x + sin(h) * 2, p.y + 2.7, p.z - cos(h) * 2);
      camera.rotation.set(p.pitch, -h, -p.bank, "YXZ");
    } else {
      const d = aspect < 0.85 ? 24 : 17.7;
      const pitch = p.pitch * 0.57;
      camera.position.set(
        p.x - d * sin(heading),
        max(p.y + 2.65, p.y + 6.2 - d * sin(pitch)),
        p.z + d * cos(heading),
      );
      camera.lookAt(
        p.x + sin(h) * 21,
        p.y + 1.82 + sin(pitch) * 21,
        p.z - cos(h) * 21,
      );
      camera.rotateZ(-p.bank * 0.14);
    }
    sky.position.copy(camera.position);
    r.render(scene, camera);
    if (!g) return null;
    return projected.set(g.x, g.y, g.z).project(camera);
  }
  return draw;
}
