import * as T from "three";
import { group, box, oval, cyl, bake, V, bar, shadow, glow } from "./world.js";
import * as C from "./canyon-model.js";
import { clamp, delta } from "./valley-model.js";
import { truck, trailer } from "./truck.js";
const { sin, cos, PI, min, max, abs, exp } = Math;
const tau = 2 * PI,
  cream = "#fff1cf",
  teal = "#007b77",
  dark = "#173347",
  gold = "#ffc023",
  rust = "#c74a22",
  steel = "#69585a",
  red = "#fa3e19";
function sky(scene) {
  const dome = new T.Mesh(
    new T.SphereGeometry(2100, 32, 24),
    new T.ShaderMaterial({
      uniforms: { evening: { value: 0 } },
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        "varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec3 d;uniform float evening;
 float hash(vec2 p){return fract(sin(dot(p,vec2(42.771,78.345)))*43758.54);}
 float noise(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
 void main(){
 vec3 n=normalize(d);
 vec3 hot=mix(vec3(.99,.87,.69),vec3(1.,.56,.29),evening);
 vec3 cool=mix(vec3(.066,.507,.87),vec3(.19,.22,.49),evening);
 vec3 c=mix(hot,cool,smoothstep(-.05,.51,n.y));
 vec2 p=n.xz*2./max(.04,n.y);
 float cirrus=noise(p)*.48+noise(p*2.1)*.26+noise(p*4.2)*.15+noise(p*8.3)*.11;
 c=mix(c,mix(vec3(1.,.97,.9),vec3(1.,.69,.54),evening),smoothstep(.51,.77,cirrus)*smoothstep(.068,.23,n.y)*.8);
 float k=max(0.,dot(n,normalize(vec3(.55,.34-.2*evening,-1.))));
 c+=vec3(1.,.74,.44)*(.49*pow(k,17.)+.34*pow(k,160.)+smoothstep(.9993,.9996,k));
 gl_FragColor=vec4(c,1.);}`,
    }),
  );
  scene.add(dome);
  return dome;
}
// A repeating microtexture for sand, road aggregate and the layered sandstone.
function grain(rng) {
  const texels = new Uint8Array(256 * 256 * 4);
  for (let i = 0; i < texels.length; i += 4) {
    const shade = 151 + Math.floor(rng() * 105);
    texels.set([shade, shade, shade, 255], i);
  }
  const map = new T.DataTexture(texels, 256, 256);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}
function surface(parent, geometry, mat, cast = false) {
  const m = new T.Mesh(geometry, mat);
  m.castShadow = cast;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
function mesh(parent, pos, indices, colors, uv, mat, cast) {
  const geo = new T.BufferGeometry();
  for (const [key, data, num] of [
    ["position", pos, 3],
    ["color", colors, 3],
    ["uv", uv, 2],
  ])
    geo.setAttribute(key, new T.Float32BufferAttribute(data, num));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return surface(parent, geo, mat, cast);
}
function ground(scene, map) {
  const mat = new T.MeshLambertMaterial({ map, vertexColors: true });
  for (let a = 0; a < 6; a++)
    for (let b = 0; b < 6; b++) {
      const geo = new T.PlaneGeometry(180, 180, 34, 34);
      geo.rotateX(-PI / 2);
      geo.translate(a * 180 - 450, 0, b * 180 - 450);
      const pos = geo.attributes.position,
        colors = [];
      for (let j = 0; j < pos.count; j++) {
        const x = pos.getX(j),
          z = pos.getZ(j),
          n = C.nearest(x, z),
          y = C.land(x, z, n);
        pos.setY(j, y);
        geo.attributes.uv.setXY(j, x / 13, z / 13);
        const k =
          0.5 +
          0.23 * sin(x * 0.17 + z * 0.086) +
          0.23 * cos(x * 0.063 - z * 0.147);
        const c = new T.Color("#d37948").lerp(new T.Color("#ffcf87"), k);
        if (abs(x) < 44) c.lerp(new T.Color("#f5e3ae"), 0.75);
        if (n.d < 11 && abs(x) > 50) c.multiplyScalar(0.8);
        c.toArray(colors, 3 * j);
      }
      geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
      geo.computeVertexNormals();
      surface(scene, geo, mat);
    }
  const water = new T.ShaderMaterial({
    uniforms: { time: { value: 0 } },
    vertexShader:
      "varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",
    fragmentShader: `varying vec3 p;uniform float time;
 void main(){vec2 q=p.xz;float t=time;
 float r=sin(q.x*.8+q.y*1.9+t*2.)+.72*sin(q.x*2.8-q.y*.98+t*2.)+.38*cos(q.y*5.3+t);
 float c=smoothstep(10.,35.,abs(q.x)+r*1.6);
 vec3 water=mix(vec3(.012,.39,.48),vec3(.14,.81,.76),c)+.036*r;
 water+=smoothstep(1.86,2.07,r)*.48;water+=.42*smoothstep(29.,34.,abs(q.x)+r*.86);
 gl_FragColor=vec4(mix(water,vec3(.99,.81,.61),smoothstep(110.,475.,distance(p,cameraPosition))),1.);}`,
  });
  const river = surface(scene, new T.PlaneGeometry(112, 1100), water);
  river.rotation.x = -PI / 2;
  river.position.y = 0.1;
  return water.uniforms.time;
}
function sandstone(scene, rng, map) {
  const mat = new T.MeshLambertMaterial({
    map,
    vertexColors: true,
    side: T.DoubleSide,
    flatShading: true,
  });
  const cols = [
    "#853a27",
    "#aa4727",
    "#d26133",
    "#de7541",
    "#ae4227",
    "#e88b51",
    "#ffb36e",
    "#bc542c",
    "#d36032",
    "#eca16a",
    "#ffba79",
  ];
  function mesa(x, z, r, h, far = false) {
    const p = [],
      idx = [],
      uv = [],
      colors = [],
      segs = far ? 15 : 27;
    const levels = [
      [0, 1.17],
      [0.14, 0.96],
      [0.27, 0.85],
      [0.32, 0.79],
      [0.34, 0.69],
      [0.53, 0.68],
      [0.56, 0.64],
      [0.61, 0.58],
      [0.83, 0.53],
      [0.96, 0.55],
      [1, 0.47],
      [1, 0.001],
    ];
    const base = far ? -20 : C.land(x, z) - 14;
    const shape = Array.from({ length: segs }, () => 0.87 + rng() * 0.22);
    for (let j = 0; j < levels.length; j++) {
      const [u, v] = levels[j];
      for (let i = 0; i <= segs; i++) {
        const a = (i * tau) / segs,
          radius = r * shape[i % segs] * v * (1 + 0.04 * sin(a * 4 + u * 11));
        const y =
          base + h * u + min(2, r * 0.05) * (sin(3 * a) + cos(a * 5 + u * 2));
        p.push(x + cos(a) * radius, y, z + sin(a) * radius);
        uv.push(i * r * 0.018, y / 12);
        const shade = new T.Color(cols[min(j, 10)]).multiplyScalar(
          0.94 + 0.13 * sin(3 * a) + 0.09 * cos(a * 7),
        );
        shade.toArray(colors, colors.length);
        const k = j * (segs + 1) + i;
        if (i < segs && j < levels.length - 1)
          idx.push(k, k + segs + 1, k + 1, k + 1, k + segs + 1, k + segs + 2);
      }
    }
    mesh(scene, p, idx, colors, uv, mat, !far);
  }
  for (const [x, z, r, h] of C.mesas) mesa(x, z, r, h);
  for (let i = 0; i < 44; i++) {
    const a = i * 2.4,
      d = 570 + 200 * rng();
    mesa(sin(a) * d, cos(a) * d, 70 + 105 * rng(), 120 + 145 * rng(), true);
  }
}
function roads(scene, map) {
  const mat = new T.MeshLambertMaterial({
    vertexColors: true,
    map,
    side: T.DoubleSide,
  });
  const strips = [
    [-8, -7.33, "#e19b5c"],
    [-7.33, -6.6],
    [-6.6, -6.35, "#fff2c3"],
    [-6.35, -4.43],
    [-4.43, -3.8, "rut"],
    [-3.8, -2.4],
    [-2.4, -1.75, "rut"],
    [-1.75, -0.27],
    [-0.27, -0.08, "#ffd05b"],
    [-0.08, 0.08],
    [0.08, 0.27, "#ffd05b"],
    [0.27, 6.35],
    [6.35, 6.6, "#fff2c3"],
    [6.6, 7.33],
    [7.33, 8, "#e19b5c"],
  ];
  const points = [],
    colors = [],
    uv = [],
    idx = [];
  let length = 0;
  for (const a of C.track) {
    const b = C.point(a.i + 1),
      surface = C.surface(a.x, { d: 0, i: a.i });
    const base = {
      Asphalt: "#4b4644",
      Gravel: "#b07855",
      Sand: "#e59853",
      Bridge: "#6d5e54",
    }[surface];
    for (const [l, r, c] of strips) {
      const off = surface === "Sand" || surface === "Gravel";
      const col = new T.Color(
        !c || c === "rut" || (off && abs(l) < 7) ? base : c,
      );
      if (c === "rut") col.multiplyScalar(off ? 0.82 : 0.96);
      const k = points.length / 3;
      for (const m of [a, b])
        for (const w of [l, r]) {
          points.push(m.x + w * cos(m.h), m.y + 0.15, m.z + w * sin(m.h));
          uv.push(w / 8, (length + (m === a ? 0 : a.length)) / 8);
          col.toArray(colors, colors.length);
        }
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
    length += a.length;
  }
  mesh(scene, points, idx, colors, uv, mat, true);
}
function scenery(scene, rng) {
  const g = group(scene),
    mills = [];
  function pebble(x, y, z, r, c) {
    const o = surface(
      g,
      new T.DodecahedronGeometry(1),
      new T.MeshStandardMaterial({ color: c }),
    );
    o.scale.set(r, r * 0.66, r * 0.88);
    o.position.set(x, y, z);
    o.rotation.y = x;
  }
  for (let j = 0; j < 820; j++) {
    const x = rng() * 876 - 438,
      z = rng() * 778 - 389,
      n = C.nearest(x, z);
    if (abs(x) < 37 || n.d < 11 || n.d > 114) continue;
    const y = C.land(x, z, n),
      r = 0.25 + rng() * 1.3;
    if (j % 6 === 0) {
      const plant = group(g, x, y - 0.43, z);
      plant.rotation.y = j;
      plant.scale.setScalar(r);
      cyl(plant, "#317756", 0, 2.49, 0, 0.22, 0.32, 5, 7);
      for (const k of [-1, 1]) {
        const a = 2 + k * 0.6;
        box(plant, "#488941", k * 0.51, a, 0, 1.11, 0.36, 0.38);
        cyl(plant, "#478350", k * 0.976, a + 0.64, 0, 0.16, 0.2, 1.59, 7);
      }
    } else if (j % 4 === 0) {
      const c = group(g, x, y, z);
      for (let k = 0; k < 6; k++) {
        const m = box(
          c,
          k % 2 ? "#839230" : "#95ae38",
          0,
          0.53,
          0,
          0.31,
          r * 1.65,
          0.153,
        );
        m.rotation.set(0, k * 2, 0.69, "YXZ");
      }
    } else pebble(x, y, z, r, j % 2 ? "#cb7743" : "#ac5939");
  }
  for (let i = 0; i < C.track.length; i += 6) {
    const p = C.point(i);
    if (abs(p.x) < 55) {
      const a = group(g, p.x, p.y, p.z);
      a.rotation.y = -p.h;
      for (const k of [-1, 1]) {
        cyl(a, steel, k * 6.96, -p.y * 0.5, 0, 1, 1.6, p.y + 2, 8);
        box(a, rust, k * 7.33, 1.35, 0, 0.45, 2.85, 0.54);
        const q = C.point(i + 6);
        for (const h of [0.5, 1.64, 2.57])
          bar(
            g,
            h === 2.57 ? gold : rust,
            V(p.x + k * 7.33 * cos(p.h), p.y + h, p.z + k * 7.33 * sin(p.h)),
            V(q.x + k * 7.33 * cos(q.h), q.y + h, q.z + k * 7.33 * sin(q.h)),
            0.151,
          );
        if (abs(p.x) < 10) {
          box(a, rust, k * 7.33, 6, 0, 1.33, 15, 1);
          box(a, cream, k * 7.33, 11, 0, 1.39, 1.7, 1.1);
          for (const j of [-1, 1])
            bar(a, steel, V(k * 7.33, 12.8, 0), V(k * 7.33, 2, j * 33), 0.16);
        }
      }
      if (abs(p.x) < 10) box(a, rust, 0, 13, 0, 16, 1.1, 1.29);
    } else {
      for (const k of [-1, 1]) {
        const x = p.x + k * 7.78 * cos(p.h),
          z = p.z + k * 7.78 * sin(p.h);
        cyl(g, cream, x, p.y + 0.57, z, 0.096, 0.126, 1.39, 6);
        cyl(g, red, x, p.y + 1.05, z, 0.106, 0.14, 0.237, 6);
      }
    }
  }
  for (const a of C.camp) {
    const b = group(g, a.x, C.land(a.x, a.z), a.z);
    b.rotation.y = -a.h;
    box(b, cream, 0, 2.13, 0, 9, 5.71, 13);
    box(b, teal, 0, 5.21, 0, 10, 0.49, 14);
    box(b, rust, 0, 4.45, 0, 9.1, 0.59, 13.1);
    for (let h = 0; h < 10; h++)
      box(b, dark, -4.55, 0.29 + h * 0.34, 0, 0.17, 0.28, 7);
    for (const k of [-1, 1]) box(b, gold, -4.62, 2.01, 5 * k, 0.25, 4.01, 0.34);
    // Shaded service bays, louvres, solar panels and a striped rooftop tank.
    box(b, teal, -6.32, 4.15, 0, 4.55, 0.23, 11.8);
    box(b, cream, -8.57, 4.03, 0, 0.19, 0.46, 11.86);
    for (const k of [-1, 1]) {
      box(b, rust, -8.16, 1.45, k * 5.47, 0.22, 5.2, 0.22);
      box(b, cream, -8.16, 1.1, k * 5.47, 0.3, 0.33, 0.3);
      for (const j of [-2.75, 1.35]) {
        box(b, cream, j, 2.49, k * 6.54, 3.18, 2.13, 0.12);
        box(b, "#336676", j, 2.49, k * 6.63, 2.91, 1.89, 0.14);
        box(b, cream, j, 2.49, k * 6.73, 0.106, 1.98, 0.081);
        box(b, cream, j, 2.85, k * 6.73, 2.96, 0.103, 0.081);
        box(b, rust, j, 3.68, k * 6.89, 3.56, 0.19, 1.08);
      }
    }
    for (let j = 0; j < 3; j++) {
      const panel = group(b, -2.42, 6.03, -4 + j * 3.73);
      panel.rotation.z = 0.21;
      box(panel, cream, 0, 0, 0, 3.65, 0.18, 3.51);
      for (const k of [-1, 1])
        box(panel, "#214967", 0.885 * k, 0.11, 0, 1.71, 0.085, 3.3);
    }
    cyl(b, steel, 2, 6.58, 2.71, 1.72, 1.72, 2.51, 16);
    cyl(b, gold, 2, 7.17, 2.71, 1.75, 1.75, 0.36, 16);
    cyl(b, dark, 3, 8, -4, 0.124, 0.217, 14);
    box(b, red, 3, 14, -4, 3.88, 1.64, 0.12);
  }
  for (const i of [1, 3, 5, 16, 17, 19, 28]) {
    const p = C.point(i * C.per),
      x = p.x + 41 * cos(p.h),
      z = p.z + 41 * sin(p.h),
      y = C.land(x, z);
    cyl(g, cream, x, y + 16, z, 0.52, 1.5, 34);
    const blades = group(scene, x, y + 32, z + 1.17);
    mills.push(blades);
    for (let j = 0; j < 3; j++) {
      const blade = group(blades);
      blade.rotation.z = (tau * j) / 3;
      box(blade, cream, 0, 7, 0, 0.97, 14, 0.38);
      box(blade, red, 0, 13.22, 0, 1.02, 1.71, 0.41);
    }
    oval(blades, teal, 0, 0, 0.33, 1.09);
    bake(blades);
  }
  const mast = C.camp.find((c) => c.i === 21);
  const tower = group(g, mast.x, C.land(mast.x, mast.z) + 5, mast.z);
  for (let k = 0; k < 3; k++) {
    const rod = group(tower);
    rod.rotation.y = (k * tau) / 3;
    bar(rod, rust, V(3, 0, 0), V(0.35, 30, 0), 0.26);
    for (let j = 0; j < 5; j++)
      bar(
        rod,
        cream,
        V(3 - j * 0.53, 6 * j, 0),
        V(-1.18 + 0.232 * j, 6 * j + 6, -2.08 + j * 0.421),
        0.13,
      );
  }
  const b = bake(g);
  b.castShadow = true;
  b.receiveShadow = true;
  const lamp = glow(
    scene,
    mast.x,
    tower.position.y + 30,
    mast.z,
    25,
    "#ffbe2c",
    0.9,
  );
  return { mills, lamp };
}
export function canyonView(canvas, w, look) {
  let seed = 1917;
  const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: devicePixelRatio > 0.74,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(56, 1, 0.13, 2800);
  const sun = new T.DirectionalLight("#ffdfad", 2.44),
    fill = new T.HemisphereLight("#eaf7ff", "#e4a175", 1.59);
  scene.add(fill, sun);
  sun.position.set(260, 430, -210);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(devicePixelRatio < 0.7 ? 512 : 2048);
  Object.assign(sun.shadow.camera, {
    left: -500,
    right: 500,
    top: 500,
    bottom: -500,
    near: 4,
    far: 1230,
  });
  sun.shadow.normalBias = 0.72;
  sun.shadow.bias = -0.00024;
  sun.shadow.camera.updateProjectionMatrix();
  scene.fog = new T.FogExp2("#f7c897", 0.00244);
  const dome = sky(scene),
    map = grain(rng),
    water = ground(scene, map);
  sandstone(scene, rng, map);
  roads(scene, map);
  const { mills, lamp } = scenery(scene, rng);
  const rig = truck(scene, w, look),
    load = trailer(scene, w);
  rig.root.traverse((m) => {
    if (m.isMesh) m.receiveShadow = true;
  });
  const shade = shadow(scene, 0, 1.54),
    shade2 = shadow(scene, 0, 1.28);
  shade.scale.set(2.02, w.rig === "hauler" ? 3.7 : 3.06, 1);
  shade2.scale.set(2.01, 2.85, 1);
  for (const m of [shade, shade2]) {
    m.material.color.set("#221411");
    m.material.opacity = 0.99;
  }
  rig.wheels.forEach(({ x, z }) => {
    const patch = shadow(rig.root, 0.054, 0.96);
    patch.position.set(x, 0.054, z);
    patch.scale.set(1.13, 1.68, 1);
    patch.material.color.set("#120f0e");
  });
  const lights = new T.SpotLight("#ffebae", 400, 32, 0.62, 0.54, 1.38);
  rig.body.add(lights, lights.target);
  lights.position.set(0, 1.4, rig.front - 0.22);
  lights.target.position.set(0, -0.09, -11);
  const flag = group(scene);
  for (let k of [-1, 1]) {
    cyl(flag, cream, k * 5.83, 3.27, 0, 0.108, 0.141, 6.56);
    box(flag, teal, k * 5.86, 4.7, 0, 1.12, 3.76, 0.16);
    box(flag, gold, k * 5.86, 5.79, 0, 1.15, 0.42, 0.2);
    bar(flag, gold, V(0, 3.6, 0), V(k * 1.3, 4.68, 0), 0.24);
  }
  const diamond = box(flag, gold, 0, 6.28, 0, 1.75, 1.75, 0.46, 0.1);
  diamond.rotation.z = PI / 4;
  const halo = glow(flag, 0, 5.89, 0, 7.4, "#ff9e21", 0.72);
  const stone = surface(
    scene,
    new T.DodecahedronGeometry(3.26, 0),
    new T.MeshStandardMaterial({ color: "#af5128", flatShading: true }),
    false,
  );
  const cable = new T.Line(
    new T.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, 0, 0)]),
    new T.LineBasicMaterial({ color: "#ffe19a" }),
  );
  cable.frustumCulled = false;
  scene.add(cable);
  const dust = Array.from({ length: 33 }, () => {
    const m = shadow(scene, 0, 1);
    m.material.color.set("#ffce89");
    return m;
  });
  let lastP,
    heading,
    evening = 0,
    previousT = 0;
  const film = new T.Color(),
    day = new T.Color("#ffdfad"),
    night = new T.Color("#ff9e56");
  function draw(s, t, dt, mode = "chase") {
    const W = canvas.clientWidth,
      H = canvas.clientHeight,
      aspect = W / H,
      ratio = min(devicePixelRatio, 1.55, 1590 / W);
    if (!W || !H) return;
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
      bonnet = mode === "bonnet",
      large = w.rig === "hauler";
    const snap = lastP !== p || !dt;
    if (snap) heading = h;
    else heading += delta(h - heading) * (1 - exp(-6.7 * dt));
    lastP = p;
    const g = C.goal(s),
      tow = C.towing(s);
    const twilight = s.sunset ?? clamp((s.index - 14) / 10, 0, 1);
    evening += (twilight - evening) * (snap ? 1 : 1 - exp(-dt * 1.4));
    sun.color.copy(film.lerpColors(day, night, evening));
    fill.intensity = 1.62 - evening * 0.6;
    scene.fog.color.setRGB(0.94, 0.67 - evening * 0.35, 0.42 - evening * 0.26);
    dome.material.uniforms.evening.value = evening;
    water.value = t;
    lights.visible = evening > 0.45;
    lamp.visible = s.index >= 19 || (s.free && s.cleared > 7);
    for (const m of mills) m.rotation.z = t * 0.76;
    rig.root.position.set(p.x, p.y, p.z);
    rig.root.rotation.set(p.pitch, -h, 0, "YXZ");
    const rough =
      p.road === "Sand" ? 0.062 : p.road === "Gravel" ? 0.045 : 0.005;
    const vibration =
      rough * min(1, abs(p.v) * 0.12) * (w.shocks === "comfort" ? 0.45 : 1);
    rig.body.position.y =
      vibration * (0.74 * sin(p.spin * 1.94) + 0.37 * cos(p.spin * 2.21));
    rig.body.rotation.z = p.roll;
    rig.cargo.visible = !s.free && s.index >= 3 && s.index <= 14;
    for (const a of rig.wheels) {
      a.hub.rotation.y = a.z < 0 ? -p.turn * 0.49 : 0;
      a.hub.position.y = 0.59 + vibration * sin(p.spin * 2 + a.z + a.x);
      a.wheel.rotation.x = p.spin;
    }
    shade.position.set(p.x, p.y + 0.086, p.z);
    shade.rotation.set(-PI / 2 + p.pitch, -h, 0, "YXZ");
    shade2.visible = load.root.visible = tow;
    if (tow) {
      const x = p.x - sin(h) * rig.back - sin(p.hitch) * 2.91,
        z = p.z + cos(h) * rig.back + cos(p.hitch) * 2.91;
      const y = C.height(x, z);
      load.root.position.set(x, y, z);
      load.root.rotation.set(
        Math.atan((p.y - y) / (rig.back + 2.91)),
        -p.hitch,
        0,
        "YXZ",
      );
      for (const a of load.wheels) a.wheel.rotation.x = p.spin;
      shade2.position.set(x, y + 0.08, z);
      shade2.rotation.set(-PI / 2 + load.root.rotation.x, -p.hitch, 0, "YXZ");
    }
    flag.visible = !!g && !intro && s.pull === null;
    if (g) {
      flag.position.set(g.x, g.y, g.z);
      flag.rotation.y = -g.h;
      diamond.rotation.y = t * 2;
      halo.material.opacity = 0.53 + sin(t * 3) * 0.13;
    }
    const rock = C.point(C.per * 7 + 5),
      off = C.clear(s) ? 14 : s.hits * 2.71;
    stone.position.set(
      rock.x + cos(rock.h) * off,
      rock.y + 2.17,
      rock.z + sin(rock.h) * off,
    );
    stone.rotation.z = off * 0.37;
    cable.visible = s.pull !== null;
    if (cable.visible) {
      const a = cable.geometry.attributes.position,
        at = rig.body.localToWorld(V(0, 1.03, rig.front - 0.29));
      a.setXYZ(0, at.x, at.y, at.z);
      a.setXYZ(1, stone.position.x, stone.position.y, stone.position.z);
      a.needsUpdate = true;
    }
    for (let i = 0; i < dust.length; i++) {
      const m = dust[i],
        f = (t * 1.33 + i * 0.381) % 1;
      if (snap) m.visible = false;
      if (f < (t - previousT) * 1.34 && abs(p.v) > 3 && rough > 0.01) {
        m.visible = true;
        const k = i % 2 ? 1.19 : -1.19;
        m.position.set(
          p.x + cos(h) * k - sin(h) * 1.6,
          p.y + 0.23,
          p.z + sin(h) * k + cos(h) * 1.6,
        );
      }
      if (m.visible) {
        m.position.y += dt * 0.79;
        m.material.opacity = 0.46 * (1 - f);
        m.scale.setScalar(0.83 + 2.21 * f);
        m.rotation.set(0, -heading, 0);
      }
    }
    previousT = t;
    camera.aspect = aspect;
    camera.fov = bonnet
      ? 69
      : aspect < 0.78
        ? 68
        : 55 + min(5, abs(p.v) * 0.19);
    camera.updateProjectionMatrix();
    if (intro) {
      const wide = aspect > 1.05,
        a = h + 2.31,
        d = wide ? 9.16 : 11.24,
        shift = wide ? 2.6 : 0;
      camera.position.set(
        p.x - d * sin(a) - shift * cos(a),
        p.y + (wide ? 3.65 : 5.14),
        p.z + d * cos(a) - shift * sin(a),
      );
      camera.lookAt(
        p.x - shift * cos(a),
        p.y + (wide ? 1.32 : -1.32),
        p.z - shift * sin(a),
      );
    } else if (bonnet) {
      camera.position.copy(
        rig.root.localToWorld(V(0.05, 2.23, large ? -1.78 : -1.16)),
      );
      camera.rotation.set(p.pitch - 0.082, -h, p.roll * 0.24, "YXZ");
    } else {
      const d =
        (tow ? 18.4 : large ? 10.74 : 8.86) +
        (aspect < 0.8 ? 2 : 0) +
        abs(p.v) * 0.034;
      const x = p.x - sin(heading) * d,
        z = p.z + cos(heading) * d;
      const y = max(
        C.height(x, z) + 2.33,
        p.y + (tow ? 7.75 : 4.75) - sin(p.pitch) * d * 0.76,
      );
      camera.position.set(x, y, z);
      camera.lookAt(
        p.x + sin(h) * (tow ? 0 : 6),
        p.y + (tow ? 0.48 : 1.36 + sin(p.pitch) * 5),
        p.z - cos(h) * (tow ? 0 : 6),
      );
    }
    dome.position.copy(camera.position);
    renderer.render(scene, camera);
  }
  return draw;
}
