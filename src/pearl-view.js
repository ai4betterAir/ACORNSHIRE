import * as T from "three";
import {
  group,
  bake,
  oval,
  box,
  hoop,
  bar,
  cyl,
  V,
  glow,
  shadow,
} from "./world.js";
import { submersible } from "./submersible.js";
import * as P from "./pearl-model.js";
import { clamp, delta } from "./valley-model.js";
const { PI, sin, cos, min, max, abs, exp } = Math,
  tau = PI * 2;
const dark = "#06304b",
  white = "#fff6cf",
  gold = "#ffad17",
  teal = "#06ffdf",
  red = "#ff4d3b";
// Two channels hold refracted light and fine sand grain. Wrap cell coordinates at tile edges.
function ripples(rng) {
  const size = 256,
    data = new Uint8Array(size * size * 4);
  const cells = Array.from({ length: 64 }, () => [rng(), rng()]);
  for (let j = 0; j < size; j++)
    for (let i = 0; i < size; i++) {
      const x = i / 32,
        y = j / 32;
      let a = 8,
        b = 9;
      for (let r = (y | 0) - 1; r <= (y | 0) + 1; r++)
        for (let k = (x | 0) - 1; k <= (x | 0) + 1; k++) {
          const [u, v] = cells[(r & 7) * 8 + (k & 7)],
            d = (x - k - u) ** 2 + (y - r - v) ** 2;
          if (d < a) {
            b = a;
            a = d;
          } else b = min(d, b);
        }
      data.set(
        [255 * exp(-13 * (b - a)), rng() * 255, 0, 255],
        4 * (i + j * size),
      );
    }
  const t = new T.DataTexture(data, size, size);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.magFilter = T.LinearFilter;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}
function ocean(scene, u) {
  const geometry = new T.PlaneGeometry(540, 540, 165, 165);
  geometry.rotateX(-PI / 2);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++)
    pos.setY(i, P.floor(pos.getX(i), pos.getZ(i)));
  geometry.computeVertexNormals();
  const vert = `varying vec3 wp;
 void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`;
  const common = `varying vec3 wp; uniform sampler2D waves;uniform float time;uniform float depth;uniform vec3 haze;
 float pattern(vec2 p){
 vec2 q=p/27.+vec2(sin(p.y*.62+time*.74),cos(p.x*.52+time*.86))*.023;
 float a=texture2D(waves,q+time*.009).r;
 float b=texture2D(waves,q.yx*1.41-time*.006).r;
 return .55*a+.4*b+.9*a*b;
 }`;
  function add(geo, fragment) {
    const m = new T.Mesh(
      geo,
      new T.ShaderMaterial({
        uniforms: u,
        side: T.DoubleSide,
        vertexShader: vert,
        fragmentShader: common + fragment,
      }),
    );
    scene.add(m);
    return m;
  }
  add(
    geometry,
    `void main(){
 vec2 p=wp.xz;
 float d=distance(wp,cameraPosition);
 float grit=texture2D(waves,p/8.).g;
 float stripe=sin(p.x*2.7+2.*sin(p.y*.7)+p.y*.8+sin(p.x*.82))*.043;
 float light=pattern(p)*.52+grit*.17+stripe;
 vec3 sand=mix(vec3(.82,.83,.63),vec3(.1,.62,.6),.45+.25*sin(p.x*.26+p.y*.19)+.25*cos(p.y*.37));
 vec3 c=(sand*(.76+light)+vec3(.22,.51,.49)*light)*mix(vec3(1.),vec3(.19,.42,.6),depth);
 gl_FragColor=vec4(mix(haze,c,exp(-d*.024)),1.);}`,
  );
  const surface = add(
    new T.PlaneGeometry(700, 700),
    `void main(){
 vec3 v=normalize(wp-cameraPosition);float y=max(0.,v.y);
 float sun=pow(max(0.,dot(v,normalize(vec3(.28,.79,-.48)))),13.);
 vec3 col=vec3(.14,.79,.87)+vec3(.39,.26,.28)*pattern(wp.xz*.64)+sun*vec3(.79,.53,.32);
 gl_FragColor=vec4(mix(haze,col,(1.-.82*depth)*smoothstep(.0,.6,y)),1.);}`,
  );
  surface.rotation.x = PI / 2;
  const dome = add(
    new T.SphereGeometry(258, 32, 18),
    `void main(){vec3 n=normalize(wp-cameraPosition);gl_FragColor=vec4(haze*(1.+n.y*.56),1.);}`,
  );
  return dome;
}
function scatter(scene, rng) {
  // Build once per species and instance across the reef.
  const prototypes = [],
    tilesets = [];
  function species(build) {
    const g = new T.Group();
    build(g);
    const m = bake(g);
    prototypes.push({ m, poses: [] });
  }
  function rock(g, c, x, y, z, r, h, d) {
    const b = new T.Mesh(
      new T.DodecahedronGeometry(1, 0),
      new T.MeshBasicMaterial({ color: c }),
    );
    b.scale.set(r, h, d);
    b.position.set(x, y, z);
    g.add(b);
    return b;
  }
  species((g) => {
    rock(g, "#15516a", 0, 0.08, 0, 0.99, 0.81, 0.91);
    rock(g, "#186377", 0.05, 0.48, 0.01, 0.83, 0.68, 0.77).rotation.y = 0.51;
    rock(g, "#25838a", -0.06, 0.8, 0, 0.73, 0.36, 0.64);
    rock(g, "#43ab89", -0.12, 1.027, 0.03, 0.61, 0.104, 0.61);
  });
  for (const color of ["#ff4c45", "#f959ae", "#ffaa12"]) {
    species((g) => {
      function branch(a, ang, len, k) {
        const b = V(
          a.x + len * sin(ang),
          a.y + len * cos(ang),
          a.z + (rng() - 0.5) * len * 0.48,
        );
        bar(g, color, a, b, 0.136 * len);
        if (k) {
          branch(b, ang - 0.24 - rng() * 0.49, len * 0.7, k - 1);
          branch(b, ang + 0.21 + rng() * 0.52, len * 0.74, k - 1);
        } else rock(g, "#ffdfa0", b.x, b.y, b.z, 0.077, 0.097, 0.073);
      }
      for (let k = -1; k < 2; k++) branch(V(0, 0, 0), k * 0.77, 0.89, 2);
    });
  }
  species((g) => {
    for (let j = 0; j < 7; j++) {
      const h = 0.61 + rng() * 0.83,
        x = cos(j * 2.4) * 0.59,
        z = sin(j * 2.4) * 0.59;
      cyl(g, "#9353cf", x, h * 0.5, z, 0.23, 0.14, h, 8);
      cyl(g, "#fb9df4", x, h, z, 0.237, 0.238, 0.115, 8);
      cyl(g, dark, x, h + 0.061, z, 0.154, 0.15, 0.027, 8);
    }
  });
  species((g) => {
    for (let i = 0; i < 6; i++) {
      let a = V((rng() - 0.5) * 0.97, 0, (rng() - 0.5) * 0.93);
      const h = 0.37 + rng() * 0.8;
      for (let j = 1; j < 6; j++) {
        const b = V(
          a.x + sin(i + j) * 0.23,
          j * h,
          a.z + cos(j * 2 + i) * 0.18,
        );
        bar(g, i % 2 ? "#28b882" : "#79ce42", a, b, 0.134 - j * 0.019);
        a = b;
      }
    }
  });
  species((g) => {
    for (let j = 0; j < 7; j++) {
      const y = j * 0.22,
        r = 1.3 - j * 0.108,
        x = sin(j * 3) * 0.62,
        z = cos(j * 2.1) * 0.64;
      cyl(g, "#f97525", x, y, z, r, r * 0.48, 0.146, 12);
      cyl(g, "#ffcb65", x, y + 0.095, z, r, 0.91 * r, 0.049, 12);
    }
  });
  const temp = new T.Object3D();
  function place(id, x, y, z, r, h = r, d = r, angle = rng() * tau) {
    temp.position.set(x, y, z);
    temp.scale.set(r, h, d);
    temp.rotation.y = angle;
    temp.updateMatrix();
    prototypes[id].poses.push(temp.matrix.clone());
  }
  for (const [x, z, r, h] of P.cliffs)
    place(0, x, P.floor(x, z) - 3, z, r, h * 0.97, r);
  function garden(x, z, sz) {
    const y = P.floor(x, z);
    place(0, x, y - 0.32, z, sz, sz * 0.63, sz);
    for (let j = 0; j < 10; j++) {
      const a = tau * rng(),
        r = sz * (0.4 + rng() * 0.86),
        b = x + cos(a) * r,
        c = z + sin(a) * r;
      const scale = 0.61 + rng() * 1.52;
      place(1 + Math.floor(6 * rng()), b, P.floor(b, c) - 0.24, c, scale);
    }
    place(1 + Math.floor(rng() * 4), x, y + sz * 0.53, z, sz * 0.54);
  }
  for (let i = 0; i < 175; i++)
    garden(rng() * 410 - 205, rng() * 395 - 197, 1.15 + rng() * 2.62);
  for (const m of [P.start, ...P.route]) {
    for (const side of [-1, 1]) {
      const a = side * (10 + rng() * 5);
      garden(m.x + a, m.z - 4, 3.75);
      if (m.id === 3)
        for (let j = 0; j < 14; j++) {
          const x = m.x + a + (rng() - 0.5) * 14,
            z = m.z + (rng() - 0.5) * 35;
          place(5, x, P.floor(x, z), z, 1.41, 2.2 + rng() * 2.46, 1.41);
        }
    }
  }
  for (const { m, poses } of prototypes) {
    const mat = new T.MeshLambertMaterial({ vertexColors: true });
    const tiles = {};
    for (const p of poses) {
      const key =
        Math.floor(p.elements[12] / 32) + "," + Math.floor(p.elements[14] / 32);
      (tiles[key] ??= []).push(p);
    }
    for (const block of Object.values(tiles)) {
      const inst = new T.InstancedMesh(m.geometry, mat, block.length);
      block.forEach((p, i) => inst.setMatrixAt(i, p));
      scene.add(inst);
      inst.computeBoundingSphere();
      tilesets.push(inst);
    }
  }
  return (p) => {
    for (const m of tilesets) {
      const c = m.boundingSphere.center,
        dx = c.x - p.x,
        dz = c.z - p.z;
      m.visible = dx * dx + dz * dz < (70 + m.boundingSphere.radius) ** 2;
    }
  };
}
function stations(scene) {
  const windows = group(scene);
  const g = group(scene);
  const at = (i, x, z) => {
    const p = P.route[i];
    return group(g, p.x + x, P.floor(p.x + x, p.z + z), p.z + z);
  };
  const ship = at(10, 4, -11);
  ship.rotation.set(0.05, 0.26, -0.19);
  const rust = "#b45731";
  for (let i = 0; i < 4; i++)
    box(
      ship,
      i === 3 ? "#d78746" : rust,
      0,
      1.1 + i,
      0,
      19 + i * 1.6,
      1.11,
      4 + i * 1.26,
    );
  box(ship, white, -3, 6.37, 0, 7.5, 3.64, 5.5);
  box(ship, dark, -3, 7, 0, 7.65, 0.82, 5.59);
  box(ship, rust, -3, 8.59, 0, 8.71, 0.31, 6.3);
  for (let j = -3; j < 4; j++)
    box(ship, rust, -3 + j, 6.99, 2.8, 0.11, 1.19, 0.21);
  for (let i = -5; i <= 5; i++)
    cyl(ship, dark, i * 1.95, 4.14, 3.978, 0.32, 0.32, 0.25, 12).rotation.x =
      PI / 2;
  for (const k of [-8, 6]) {
    cyl(ship, rust, k, 9, 0, 0.13, 0.31, 10);
    box(ship, rust, k, 12, 0, 0.28, 0.3, 8);
    bar(ship, dark, V(k, 13, 0), V(k - 3, 4.4, 3.46), 0.07);
  }
  for (let i = 0; i < 9; i++) {
    const vent = at(12, 3 + sin(i * 2) * 5, -6 + cos(i * 2) * 3),
      h = 2.1 + (i % 4) * 1.29;
    cyl(vent, "#273854", 0, h / 2, 0, 0.67, 1.3, h, 9);
    cyl(vent, "#ff7926", 0, h, 0, 0.71, 0.63, 0.21, 9);
  }
  for (const i of [5, 16]) {
    const b = at(i, 4, -5);
    cyl(b, "#536c7a", 0, 4, 0, 0.125, 0.28, 9);
    cyl(b, gold, 0, 7, 0, 0.95, 0.95, 2.11);
    cyl(b, dark, 0, 6.7, 0, 0.98, 0.98, 0.61);
    oval(b, teal, 0, 8.5, 0, 0.62);
    glow(scene, b.position.x, b.position.y + 8.5, b.position.z, 6, teal, 0.95);
  }
  for (const i of [14, 23]) {
    const lab = at(i, i === 14 ? 12 : 0, i === 14 ? 7 : 15);
    for (const x of [-8, 0, 8]) {
      const h = x ? 7 : 10;
      cyl(lab, dark, x, 3, 0, 1.75, 2.45, 9);
      oval(lab, white, x, h, 0, 4.6, 3.74, 4.6);
      if (i === 14)
        cyl(
          windows,
          "#105677",
          x + lab.position.x,
          h + lab.position.y,
          lab.position.z,
          4.73,
          4.73,
          2.3,
          24,
        );
      else cyl(lab, "#0c637b", x, h, 0, 4.73, 4.73, 2.3, 24);
      for (let a = 0; a < tau; a += PI / 6)
        box(lab, teal, x + 4.73 * cos(a), h, 4.73 * sin(a), 0.21, 2.13, 0.21);
      for (const k of [-1, 1])
        cyl(lab, gold, x, h + k * 1.24, 0, 4.81, 4.81, 0.23, 24);
    }
    cyl(lab, white, 0, 15, 0, 0.074, 0.19, 9);
    oval(lab, red, 0, 19.5, 0, 0.34);
  }
  const cave = at(15, 0, 0);
  cave.rotation.y = -P.heading(P.route[14], P.route[15]);
  for (let j = 0; j <= 14; j++) {
    const a = (j * PI) / 14;
    const m = box(
      cave,
      "#146374",
      cos(a) * 11,
      6 + sin(a) * 11,
      0,
      6,
      4.75,
      10,
      1.33,
    );
    m.rotation.z = a;
    if (j % 2 === 0) oval(cave, teal, cos(a) * 10, 6 + sin(a) * 10, 5.03, 0.37);
  }
  const gate = at(3, 0, -12);
  for (let j = 0; j < 13; j++) {
    const a = (PI * 2 * j) / 13;
    const petal = oval(
      gate,
      j % 2 ? "#ff675f" : "#feab70",
      cos(a) * 3.1,
      4.96 + sin(a) * 3.1,
      0,
      1.13,
      2.7,
      0.49,
    );
    petal.rotation.z = a - PI / 2;
  }
  oval(gate, white, 0, 5.02, 1, 2.42);
  bake(g);
  return (active) => {
    for (const m of windows.children)
      m.material.emissive.set(active ? "#18c8bb" : "#000000");
  };
}
function life(scene, rng) {
  const schools = [];
  for (let j = 0; j < 12; j++) {
    const g = group(scene);
    for (let i = 0; i < 12; i++) {
      const f = group(g, (rng() - 0.5) * 11, rng() * 4, (rng() - 0.5) * 7);
      const col = j % 2 ? gold : "#70e6ff";
      oval(f, col, 0, 0, 0, 0.52, 0.31, 0.14);
      cyl(f, col, -0.52, 0, 0, 0.3, 0.021, 0.32, 3).rotation.z = PI / 2;
      oval(f, dark, -0.14, 0, 0, 0.081, 0.315, 0.149);
      oval(f, white, 0.1, 0, 0, 0.064, 0.315, 0.15);
    }
    g.traverse((o) => {
      if (o.geometry?.type === "SphereGeometry") {
        o.geometry.dispose();
        o.geometry = new T.SphereGeometry(1, 8, 5);
      }
    });
    const m = bake(g);
    m.material = new T.MeshLambertMaterial({ vertexColors: true });
    schools.push(g);
  }
  return (t, player) =>
    schools.forEach((g, j) => {
      const a = t * 0.25 + j,
        p = P.route[j * 2];
      g.visible = Math.hypot(p.x - player.x, p.z - player.z) < 84;
      g.position.set(
        p.x + cos(a) * 14,
        p.y + sin(a * 2) * 1.5,
        p.z + sin(a) * 10,
      );
      g.rotation.y = -a - PI / 2;
    });
}
function waterEffects(scene, rng, u) {
  const g = group(scene);
  const points = [];
  for (let i = 0; i < 1200; i++)
    points.push((rng() - 0.5) * 90, (rng() - 0.5) * 63, (rng() - 0.5) * 90);
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  g.add(
    new T.Points(
      geo,
      new T.PointsMaterial({
        size: 0.073,
        color: "#ccfaff",
        transparent: true,
        opacity: 0.63,
        depthWrite: false,
      }),
    ),
  );
  const rays = group(scene);
  const material = new T.ShaderMaterial({
    uniforms: u,
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 v;uniform float depth;uniform float time;void main(){
 float w=1.-abs(2.*v.x-1.);float beam=w*w*(.85+.15*sin(v.x*53.+time))*(1.-depth*.78);
 gl_FragColor=vec4(.32,.87,.97,beam*v.y*.135*(1.-smoothstep(.82,1.,v.y)));
 }`,
  });
  const plane = new T.PlaneGeometry(1, 1);
  for (let j = 0; j < 106; j++) {
    const ray = new T.Mesh(plane, material);
    ray.position.set((rng() - 0.5) * 420, -37, (rng() - 0.5) * 400);
    ray.scale.set(6 + rng() * 24, 89, 1);
    ray.rotation.set(0, rng() * PI, 0.32);
    rays.add(ray);
  }
  const wake = [];
  for (let j = 0; j < 21; j++) {
    const m = oval(scene, "#a8f3ff", 0, 0, 0, 0.07);
    m.material.transparent = true;
    m.material.depthWrite = false;
    wake.push(m);
  }
  return (p, t) => {
    g.position.set(
      Math.round(p.x / 18) * 18,
      Math.round(p.y / 12) * 12 + sin(t * 0.21),
      Math.round(p.z / 18) * 18,
    );
    g.rotation.y = 0.024 * t;
    wake.forEach((m, j) => {
      const f = (j * 0.382 + t * 0.64) % 1;
      m.visible = abs(p.v) > 0.71;
      m.position.set(
        p.x - sin(p.h) * (2.83 + f * 6) + sin(31 * j) * f,
        p.y + f * f * 3,
        p.z + cos(p.h) * (2.83 + f * 6) + cos(31 * j) * f,
      );
      m.scale.setScalar(0.039 + 0.108 * f);
      m.material.opacity = 0.84 * (1 - f);
    });
  };
}
export function pearlView(canvas, w, look) {
  let seed = 12341;
  const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: devicePixelRatio > 0.7,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(58, 1, 0.13, 330);
  const sun = new T.DirectionalLight("#fff3d4", 2.62),
    fill = new T.HemisphereLight("#cfffff", "#56a4ba", 1.78);
  sun.position.set(34, 88, -49);
  scene.add(sun, fill);
  scene.fog = new T.FogExp2("#0e839b", 0.021);
  const u = {
    time: { value: 0 },
    depth: { value: 0 },
    haze: { value: new T.Vector3() },
    waves: { value: ripples(rng) },
  };
  const dome = ocean(scene, u);
  const plume = new T.BufferGeometry(),
    locations = new Float32Array(220 * 3);
  const vent = P.route[12];
  plume.setAttribute("position", new T.BufferAttribute(locations, 3));
  const mist = new T.Points(
    plume,
    new T.PointsMaterial({
      size: 0.18,
      transparent: true,
      color: "#bfffff",
      opacity: 0.7,
      depthWrite: false,
    }),
  );
  mist.frustumCulled = false;
  scene.add(mist);
  function vents(t) {
    mist.visible =
      Math.hypot(vent.x - camera.position.x, vent.z - camera.position.z) < 78;
    if (!mist.visible) return;
    for (let j = 0; j < locations.length / 3; j++) {
      const k = j % 9,
        f = (j * 0.612 + t * 0.24) % 1;
      const x = vent.x + 3 + sin(k * 2) * 5,
        z = vent.z - 6 + cos(k * 2) * 3;
      locations[3 * j] = x + sin(j + t) * (0.38 + f);
      locations[3 * j + 1] = P.floor(x, z) + 2.19 + (k % 4) * 1.29 + f * 12;
      locations[3 * j + 2] = z + cos(4 * j + t) * (0.41 + f);
    }
    plume.attributes.position.needsUpdate = true;
  }
  const cull = scatter(scene, rng),
    lights = stations(scene);
  const animate = life(scene, rng),
    effects = waterEffects(scene, rng, u);
  const sub = submersible(scene, w, look);
  const mark = group(scene);
  const radius = w.sonar === "broad" ? 7.5 : 6.1;
  const rim = hoop(mark, gold, 0, 0, 0, radius, 0.21);
  rim.material.emissive.set("#ff941a");
  rim.material.fog = false;
  hoop(mark, white, 0, 0, 0, radius - 0.26, 0.067);
  const gem = box(mark, gold, 0, 0, 0, 1.42, 1.42, 0.71, 0.13);
  gem.material.fog = false;
  gem.material.emissive.set("#ec8811");
  gem.rotation.z = PI / 4;
  glow(mark, 0, 0, 0, 5, "#ffcc37", 0.83);
  for (let i = 0; i < 8; i++) {
    const a = (tau * i) / 8;
    const m = oval(mark, white, radius * sin(a), radius * cos(a), 0, 0.31);
    m.material.emissive.set("#ffb739");
  }
  const ping = hoop(scene, teal, 0, 0, 0, 1, 0.014);
  ping.rotation.x = -PI / 2;
  ping.material.transparent = true;
  const headlamp = new T.SpotLight("#adfcff", 620, 40, 0.65, 0.71, 1.36);
  sub.root.add(headlamp, headlamp.target);
  headlamp.position.set(0, 1.35, -2.28);
  headlamp.target.position.set(0, -2, -12);
  const shade = shadow(scene, 0, 2.56);
  const shallow = new T.Color("#049eba"),
    deep = new T.Color("#042e61");
  let prev,
    yaw,
    rot = 0;
  return (s, t, dt, mode) => {
    const W = canvas.clientWidth,
      H = canvas.clientHeight;
    if (!W || !H) return;
    const aspect = W / H,
      ratio = min(devicePixelRatio, 1.6, 1690 / W);
    if (
      canvas.width !== Math.floor(W * ratio) ||
      canvas.height !== Math.floor(H * ratio)
    ) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(W, H, false);
    }
    const p = s.p,
      h = p.h,
      intro = mode === "welcome",
      cockpit = mode === "cockpit",
      photo = mode === "photo",
      g = P.goal(s);
    const depth = s.night ? 1 : clamp((-p.y - 12) / 55, 0, 1);
    u.depth.value = depth;
    u.time.value = t;
    scene.fog.color.copy(shallow).lerp(deep, depth);
    u.haze.value.set(0.025, 0.61 - 0.43 * depth, 0.742 - 0.36 * depth);
    fill.intensity = 1.89 - depth * 0.72;
    sun.intensity = 2.36 - depth * 0.94;
    cull(p);
    lights(s.index >= 15);
    animate(t, p);
    effects(p, t);
    sub.root.position.set(p.x, p.y - 1.45 + 0.073 * sin(t * 1.65), p.z);
    sub.root.rotation.set(p.pitch, -h, p.roll, "YXZ");
    sub.root.visible = !cockpit && !photo;
    sub.cell.visible = P.cargo(s);
    sub.vial.visible = P.sample(s);
    rot += dt * (1.8 + p.v * 1.61);
    for (const a of sub.rotors) a.rotation.z = rot;
    shade.position.set(p.x, P.floor(p.x, p.z) + 0.28, p.z);
    mark.visible = !!g && !intro && !photo && !s.scan;
    if (g) {
      mark.position.set(g.x, g.y, g.z);
      mark.rotation.y = -P.heading(s.index ? P.route[s.index - 1] : P.start, g);
      gem.position.y = g.action ? 2.5 : 0;
      gem.rotation.y = 1.73 * t;
    }
    ping.visible = !!s.scan;
    if (s.scan) {
      ping.position.set(p.x, p.y, p.z);
      ping.scale.setScalar(2 + ((t * 11) % 21));
      ping.material.opacity = 1 - ((t * 11) % 21) / 21;
    }
    if (prev !== p || !dt) yaw = h;
    else yaw += delta(h - yaw) * (1 - exp(-dt * 6));
    prev = p;
    camera.aspect = aspect;
    camera.fov = aspect < 0.8 ? 70 : 56;
    camera.updateProjectionMatrix();
    if (photo) {
      const a = P.route[3];
      camera.position.set(a.x, a.y + 1, a.z + 4);
      camera.lookAt(a.x, P.floor(a.x, a.z - 12) + 5, a.z - 12);
    } else if (intro) {
      const wide = aspect > 1.05,
        a = h + 2.37,
        d = wide ? 8.52 : 10.44,
        shift = wide ? 2.39 : 0;
      camera.position.set(
        p.x - d * sin(a) - shift * cos(a),
        p.y + (wide ? 2.08 : 2.75),
        p.z + d * cos(a) - shift * sin(a),
      );
      camera.lookAt(
        p.x - shift * cos(a),
        p.y + (wide ? 0 : -2.65),
        p.z - shift * sin(a),
      );
    } else if (cockpit) {
      camera.position.set(p.x, p.y + 0.33, p.z);
      camera.rotation.set(p.pitch - 0.063, -h, p.roll * 0.29, "YXZ");
    } else {
      const d = aspect < 0.8 ? 11.25 : 9.48;
      const x = p.x - sin(yaw) * d,
        z = p.z + cos(yaw) * d;
      camera.position.set(
        x,
        clamp(p.y + 5.25 - p.pitch * d * 0.81, P.floor(x, z) + 1, -0.6),
        z,
      );
      camera.lookAt(
        p.x + sin(h) * 5,
        p.y + (aspect < 0.8 ? 0.29 : -0.63) + p.pitch * 4,
        p.z - cos(h) * 5,
      );
    }
    dome.position.copy(camera.position);
    renderer.render(scene, camera);
  };
}
