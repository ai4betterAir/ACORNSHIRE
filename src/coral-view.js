import { truck } from "./truck.js";
import { submersible } from "./submersible.js";
import { diveSlots, offroadSlots } from "./locker.js";
import { aircraft } from "./aircraft.js";
import { airSlots } from "./locker.js";
import * as T from "three";
import {
  courier,
  skiff,
  group,
  box,
  cyl,
  oval,
  hoop,
  bake,
  shadow,
  bar,
  V,
} from "./world.js";
import { jeep } from "./valley-view.js";
import { items, dressed } from "./locker.js";
import { islands, objective, sea, species } from "./coral-model.js";
import { clamp, delta } from "./valley-model.js";

const gold = "#ffc12c",
  red = "#ed4424",
  cream = "#fff4d5",
  wood = "#995631",
  dark = "#18374a",
  teal = "#008b87";
const { sin, cos, PI } = Math;
function light(scene) {
  scene.add(new T.HemisphereLight(0xfffaff, 0x87c6dd, 1.82));
  const sun = new T.DirectionalLight(0xffedc5, 2.28);
  sun.position.set(70, 105, 58);
  scene.add(sun);
}
// Displace the actual surface with the same swell used for pitch and roll.
// The colour field combines a shoal mask, reflected sky, sun glitter and prop wash.
function ocean(scene) {
  const uniforms = { time: { value: 0 }, craft: { value: new T.Vector4() } };
  const geom = new T.PlaneGeometry(550, 550, 212, 212);
  geom.rotateX(-PI / 2);
  const positions = geom.attributes.position,
    depth = new Float32Array(positions.count);
  for (let i = 0; i < depth.length; i++) {
    const x = positions.getX(i),
      z = positions.getZ(i);
    depth[i] = 80;
    for (const [a, b, r] of islands)
      depth[i] = Math.min(depth[i], Math.sqrt((x - a) ** 2 + (z - b) ** 2) - r);
  }
  geom.setAttribute("depthToShore", new T.BufferAttribute(depth, 1));
  scene.add(
    new T.Mesh(
      geom,
      new T.ShaderMaterial({
        uniforms,
        vertexShader: `
 varying vec3 vPos;
 varying float shore;
 attribute float depthToShore;
 uniform float time;
 void main(){
 vec2 q=position.xz;
 float y=.17*sin(dot(q,vec2(.33,.49))+time*1.7)+.105*cos(dot(q,vec2(.62,-.31))+time*1.35)+.05*sin(dot(q,vec2(.8,1.07))+time*2.1);
 vPos=vec3(q.x,y,q.y);shore=depthToShore;
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
 }`,
        fragmentShader: `
 varying vec3 vPos;
 varying float shore;
 uniform float time;
 uniform vec4 craft;
 void main(){
 vec2 q=vPos.xz;float t=time;
 vec3 v=cameraPosition-vPos;
 float d=length(v);v/=d;
 vec2 rip=vec2(sin(dot(q,vec2(4.,8.))+t*3.),cos(dot(q,vec2(7.,-9.))+t*4.));
 float a=cos(dot(q,vec2(.33,.49))+t*1.7),b=sin(dot(q,vec2(.62,-.31))+t*1.35);
 vec2 slope=vec2(-.056*a+.065*b,-.083*a-.033*b)+.053*rip;
 vec3 n=normalize(vec3(slope.x,1.,slope.y));
 float sky=pow(1.-clamp(dot(n,v),0.,1.),3.);
 float glints=pow(max(0.,dot(n,normalize(v+normalize(vec3(.32,.46,-.9))))),95.);
 float sand=1.-smoothstep(0.,27.,shore+3.*sin(q.x*.7+q.y*.32));
 float pool=.5+.5*sin(q.x*.14+sin(q.y*.19)*2.);
 vec3 c=mix(mix(vec3(.007,.30,.52),vec3(.015,.62,.69),pool),vec3(.17,.94,.77),sand);
 c+=.26*vPos.y+.22*slope.y;
 c=mix(c,vec3(.65,.9,1.),sky*.65)+glints*.73;
 vec2 rel=q-craft.xy;
 float aft=dot(rel,vec2(-sin(craft.z),cos(craft.z)));
 float side=abs(dot(rel,vec2(cos(craft.z),sin(craft.z))));
 float wash=1.-smoothstep(0.,max(.1,1.35+aft*.025),abs(side-1.14-.27*aft)+.31*rip.y);
 wash=max(wash,(1.-smoothstep(.2,2.8,side))*smoothstep(1.,3.,aft)*.82);
 wash*=smoothstep(-1.5,1.,aft)*(1.-smoothstep(4.,21.,aft))*craft.w;
 float foam=1.-smoothstep(.65,2.6,shore+sin(q.y*2.+t)+.62*rip.y);
 c=mix(c,vec3(.91,1.,1.),max(foam,wash)*(.74+.2*rip.x+.06*rip.y));
 c*=.62+.38*smoothstep(.8,2.1,length(vec2(side,aft*.55)));
 gl_FragColor=vec4(mix(c,vec3(.71,.92,.96),smoothstep(93.,265.,d)),1.);
 }`,
      }),
    ),
  );
  return uniforms;
}
function landscape(scene) {
  scene.fog = new T.FogExp2("#bce8f4", 0.0053);
  const sky = new T.Mesh(
    new T.SphereGeometry(510, 32, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        "varying float h; void main(){h=position.y/510.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying float h;void main(){gl_FragColor=vec4(mix(vec3(.78,.94,1.),vec3(.055,.54,.91),smoothstep(-.04,.46,h)),1.);}",
    }),
  );
  scene.add(sky);
  const env = group(scene);
  let seed = 987;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function rock(p, c, x, y, z, w, h, d) {
    const m = new T.Mesh(
      new T.DodecahedronGeometry(1, 0),
      new T.MeshStandardMaterial({ color: c }),
    );
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    p.add(m);
    return m;
  }
  function palm(p, x, y, z, size) {
    const g = group(p, x, y, z);
    g.scale.setScalar(size);
    g.rotation.y = rand() * 6;
    cyl(g, wood, 0.44, 3, 0, 0.18, 0.36, 6.4, 8).rotation.z = -0.15;
    for (let i = 0; i < 8; i++) {
      const leaf = group(g, 0.92, 6, 0);
      leaf.rotation.y = i * 2.4;
      const c = ["#218945", "#449d27", "#90c932"][i % 3];
      rock(leaf, c, 1, 0.53, 0, 1.38, 0.22, 0.63).rotation.z = 0.47;
      rock(leaf, c, 2.78, 0.38, 0, 1.32, 0.17, 0.54).rotation.z = -0.62;
    }
  }
  function lamp(p, x, y, z, s) {
    const g = group(p, x, y, z);
    g.scale.setScalar(s);
    for (let i = 0; i < 5; i++)
      cyl(
        g,
        i % 2 ? red : cream,
        0,
        1.6 + i * 3.2,
        0,
        2.8 - 0.27 * (i + 1),
        2.8 - 0.27 * i,
        3.2,
      );
    cyl(g, dark, 0, 16, 0, 2.5, 2.25, 0.65);
    cyl(g, gold, 0, 17.6, 0, 1.65, 1.65, 2.7);
    for (let i = 0; i < 8; i++)
      cyl(
        g,
        dark,
        1.7 * cos((i * PI) / 4),
        17.6,
        1.7 * sin((i * PI) / 4),
        0.08,
        0.08,
        2.8,
        6,
      );
    cyl(g, red, 0, 19.75, 0, 0.2, 2.38, 1.9);
    cyl(g, gold, 0, 21, 0, 0.09, 0.09, 1.5);
  }
  function hut(p, x, y, z, c) {
    box(p, cream, x, y + 1.85, z, 6, 3.7, 4.8);
    for (const k of [-1, 1]) {
      box(p, c, x + 1.75 * k, y + 4.37, z, 4.22, 0.45, 6.1).rotation.z =
        -k * 0.48;
      box(p, teal, x + 1.97 * k, y + 1.92, z + 2.44, 1.28, 1.38, 0.15);
      box(p, wood, x + k * 2.91, y + 1.91, z + 2.44, 0.24, 3.89, 0.21);
    }
    box(p, wood, x, y + 1.39, z + 2.45, 1.31, 2.78, 0.22);
  }
  for (let i = 0; i < 42; i++) {
    const a = i * 2.4,
      x = 246 * sin(a),
      z = 246 * cos(a),
      h = 29 + rand() * 60;
    rock(env, "#42808a", x, -12, z, 65, h, 54);
    rock(env, "#398867", x, h * 0.58 - 10, z, 41, h * 0.34, 39);
    for (let j = 0; j < 4; j++)
      rock(
        env,
        "#ffffff",
        x * 0.7 + j * 10,
        37 + 17 * sin(i) + rand() * 6,
        z * 0.7,
        19,
        5 + rand() * 9,
        10,
      );
  }
  islands.forEach(([x, z, r], i) => {
    const g = group(env, x, 0, z);
    cyl(g, "#ffe3a2", 0, 0.23, 0, r * 0.72, r * 1.09, 2.8, 28);
    cyl(g, "#8cc638", 0, 1.7, 0, r * 0.52, r * 0.78, 1.55, 23);
    if (i === 2 || i === 6) lamp(g, 0, 2.45, 0, i === 2 ? 1.42 : 0.66);
    else if (i % 3 === 0 || i === 7) {
      hut(g, 0, 2.45, 0, i === 7 ? red : teal);
      if (r > 16) hut(g, -7, 2.45, 2, red);
    } else {
      rock(g, "#807965", 0, 2, 0, r * 0.58, r * 0.76, r * 0.52);
      rock(g, "#559c33", 0, r * 0.55, 0, r * 0.53, r * 0.38, r * 0.56);
    }
    for (let k = 0; k < 12; k++) {
      const a = 2.4 * k + i,
        rad = r * (0.58 + 0.23 * rand());
      const shade = k % 3 === 0 ? "#ad936e" : k % 2 ? "#397e34" : "#69b12c";
      rock(
        g,
        shade,
        rad * sin(a),
        1.54,
        rad * cos(a),
        1 + rand() * 1.7,
        1 + rand() * 1.7,
        2,
      );
      if (k < 5)
        palm(g, r * 0.48 * sin(a), 2, r * 0.48 * cos(a), 0.65 + rand() * 0.81);
    }
  });
  function pier(x, z, rot, n) {
    const dock = group(env, x, 0, z);
    dock.rotation.y = rot;
    for (let i = 0; i < n; i++) {
      box(
        dock,
        i % 3 ? "#d7884d" : "#bc6837",
        0,
        0.81,
        i * 0.84,
        4.6,
        0.49,
        0.81,
      );
      if (i % 6 === 0)
        for (const sign of [-1, 1]) {
          cyl(dock, wood, sign * 2.1, 0.6, i * 0.84, 0.28, 0.32, 3.24, 9);
          cyl(dock, cream, sign * 2.1, 2.15, i * 0.84, 0.3, 0.3, 0.19, 9);
        }
    }
  }
  pier(-54, 108, PI / 2, 127);
  pier(107, 3, PI / 2, 26);
  for (let i = -3; i <= 3; i++) {
    if (i) hut(env, i * 13, 1.05, 108, i % 2 ? red : teal);
    if (!i) continue;
    const g = group(env, i * 13, 0, 116);
    g.rotation.y = -0.4;
    oval(g, i % 2 ? red : teal, 0, 0.21, 0, 1.8, 1.12, 4.56);
    cyl(g, wood, 0, 6, 0, 0.09, 0.16, 12, 8);
    for (let j = 0; j < 8; j++)
      box(
        g,
        j === 2 ? gold : cream,
        0,
        2.3 + j * 1.22,
        -1.84 + 0.22 * j,
        0.13,
        1.23,
        3.58 - 0.44 * j,
      );
  }
  bake(env);
  return sky;
}
function craft(parent, wear, look) {
  const g = group(parent),
    color =
      wear.paint === "classic"
        ? wear.boat === "swift"
          ? gold
          : wear.boat === "twin"
            ? teal
            : red
        : items[wear.paint].color;
  const hull = group(g);
  skiff(hull, color, false);
  if (wear.boat === "swift") {
    hull.scale.z = 1.22;
    box(g, "#2587a3", 0, 1.28, -1, 1.8, 0.66, 0.14, 0.06).rotation.x = -0.46;
    box(g, cream, 0, 1.59, -0.86, 1.86, 0.068, 0.12);
    for (const d of [-1, 1])
      box(g, dark, d * 0.63, 0.6, 2.42, 0.46, 0.93, 0.64, 0.12);
  }
  if (wear.boat === "twin")
    for (const d of [-1, 1]) {
      oval(g, color, d * 1.84, 0.34, 0, 0.36, 0.41, 2.91);
      for (const z of [-1.1, 1.1])
        bar(g, cream, V(d * 0.96, 0.86, z), V(d * 1.9, 0.59, z), 0.082);
    }
  if (wear.fit !== "stock")
    for (const d of [-1, 1])
      box(
        g,
        wear.fit === "keel" ? dark : gold,
        d * 0.37,
        0.13,
        2.28,
        0.07,
        0.9,
        0.54,
        0.025,
      );
  const rider = courier(g, dressed(look, wear), false);
  rider.root.position.y = 0.59;
  rider.arms.forEach((a) => (a.rotation.x = 1.04));
  const rod = group(g, 0.49, 1.63, -0.43);
  const blade = group(rod);
  cyl(blade, wood, 0, 0.07, 0, 0.071, 0.08, 0.93);
  cyl(
    blade,
    wear.rod === "flex" ? teal : wear.rod === "surf" ? red : "#efb660",
    0,
    1.72,
    0,
    0.021,
    0.056,
    2.81,
  );
  for (let i = 0; i < 4; i++)
    hoop(blade, dark, 0, 0.78 + i * 0.78, -0.063, 0.078, 0.015).rotation.x =
      PI / 2;
  cyl(
    blade,
    wear.reel === "quick" ? gold : wear.reel === "sounder" ? red : dark,
    0.1,
    0.2,
    0,
    0.148,
    0.148,
    0.16,
  ).rotation.z = PI / 2;
  const shaft = bake(blade);
  const rest = shaft.geometry.attributes.position.array.slice();
  const cargo = box(g, wood, -0.61, 0.94, 1.12, 0.77, 0.7, 0.61, 0.05);
  box(cargo, gold, 0, 0, 0, 0.13, 0.73, 0.64);
  return { g, rod, rider, cargo, shaft, rest };
}
function dispose(g) {
  g?.traverse((m) => {
    m.geometry?.dispose();
    m.material?.dispose();
  });
  g?.removeFromParent();
}
function marker(scene) {
  const g = group(scene),
    ring = hoop(g, gold, 0, 4, 0, 3.92, 0.19);
  for (const k of [-1, 1]) {
    cyl(g, red, k * 4.07, 0.85, 0, 0.35, 0.78, 1.81);
    cyl(g, cream, k * 4.07, 1.21, 0, 0.53, 0.59, 0.28);
    bar(g, gold, V(0, 3.28, 0), V(1.11 * k, 4.19, 0), 0.2);
  }
  const parcel = box(g, wood, 0, 0.76, 0, 1.65, 1.41, 1.4, 0.08);
  box(parcel, gold, 0, 0, 0, 0.2, 1.46, 1.46);
  const net = hoop(g, red, 0, 0.4, 0, 1.49, 0.22);
  net.rotation.x = PI / 2;
  for (let i = -2; i <= 2; i++)
    for (const side of [-1, 1])
      box(net, cream, i * 0.46, 0, 0, 0.043, 2.32, 0.05).rotation.z =
        side * 0.4;
  return { g, ring, parcel, net };
}
export function harbourView(canvas, look) {
  const r = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: devicePixelRatio >= 0.75,
  });
  const camera = new T.PerspectiveCamera(52, 1, 0.12, 720),
    studio = new T.Scene(),
    scene = new T.Scene();
  light(studio);
  light(scene);
  function size(w, h, fov) {
    const ratio = Math.min(1.7, devicePixelRatio, 1580 / w);
    if (
      canvas.width !== Math.floor(w * ratio) ||
      canvas.height !== Math.floor(h * ratio)
    ) {
      r.setPixelRatio(ratio);
      r.setSize(w, h, false);
    }
    camera.aspect = w / h;
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  let previewGroup, hero, signature, sky, water, goal, heading;
  const line = new T.Line(
    new T.BufferGeometry().setFromPoints(
      Array.from({ length: 13 }, () => V(0, 0, 0)),
    ),
    new T.LineBasicMaterial({ color: cream }),
  );
  line.frustumCulled = false;
  scene.add(line);
  const bob = group(scene);
  oval(bob, red, 0, 0.19, 0, 0.21, 0.25, 0.21);
  cyl(bob, cream, 0, 0.48, 0, 0.054, 0.06, 0.37);
  const fish = group(scene),
    body = oval(fish, gold, 0, 0, 0, 0.52, 0.22, 0.18);
  cyl(fish, gold, -0.48, 0, 0, 0.24, 0.03, 0.36, 3).rotation.z = PI / 2;
  oval(fish, cream, 0, -0.115, 0, 0.39, 0.127, 0.16);
  function preview(wear, slot, angle) {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    size(w, h, 36);
    dispose(previewGroup);
    const g = (previewGroup = group(studio)),
      subView = diveSlots.includes(slot),
      truckView = offroadSlots.includes(slot),
      air = airSlots.includes(slot),
      person = ["coat", "pack"].includes(slot),
      car = ["paint", "tyres"].includes(slot);
    if (subView) submersible(g, wear, look);
    else if (truckView) truck(g, wear, look);
    else if (air) aircraft(g, wear, look, true);
    else if (person) courier(g, dressed(look, wear), false);
    else if (car) jeep(g, items[wear.paint].color, wear.tyres === "grip");
    else {
      const m = craft(g, wear, look);
      m.rod.rotation.x = -0.93;
      m.cargo.visible = false;
    }
    const radius = subView
      ? 3.7
      : truckView
        ? 4.3
        : air
          ? 6.4
          : person
            ? 1.23
            : car
              ? 2.95
              : 3.51;
    const d = Math.max(
      subView
        ? 9.8
        : truckView
          ? 10.2
          : air
            ? 14
            : person
              ? 4.68
              : car
                ? 7.45
                : 7.96,
      (radius * 3.4) / camera.aspect,
    );
    shadow(g, person || car || truckView ? -0.06 : -0.35, radius * 0.58);
    g.rotation.y = angle + (slot === "pack" ? 0 : PI);
    const y = subView ? 1.52 : air ? 1.76 : person ? 1.14 : 1.25;
    camera.position.set(0, y + d * 0.28, d);
    camera.lookAt(0, y, 0);
    r.render(studio, camera);
  }
  function draw(s, wear, t, dt, intro = false) {
    if (!sky) {
      sky = landscape(scene);
      water = ocean(scene);
      goal = marker(scene);
    }
    if (signature !== JSON.stringify(wear)) {
      dispose(hero?.g);
      hero = craft(scene, wear, look);
      signature = JSON.stringify(wear);
    }
    const { p, cast: c } = s,
      g = objective(s),
      x = p.x,
      z = p.z,
      h = p.h;
    const w = canvas.clientWidth,
      H = canvas.clientHeight,
      aspect = w / H;
    if (!w || !H) return;
    size(w, H, aspect < 0.78 ? 68 : aspect > 1.9 ? 47 : 54);
    water.time.value = t;
    water.craft.value.set(x, z, h, clamp(Math.abs(p.v) / 8, 0, 1));
    const swell = sea(x, z, t),
      wave = (dx, dz) => sea(x + dx, z + dz, t) - swell;
    const motion = wear.boat === "twin" ? 0.4 : 0.84;
    hero.g.position.set(x, swell + 0.036, z);
    hero.g.rotation.set(
      motion * wave(sin(h), -cos(h)) + 0.005 * p.v,
      -h,
      motion * wave(cos(h), sin(h)) - 0.18 * p.bank,
      "YXZ",
    );
    hero.cargo.visible = s.index === 8;
    const casting = c?.phase === "flight" ? Math.min(1, c.elapsed / 0.83) : 0;
    const angle = c
      ? c.phase === "charge"
        ? 0.52 * c.power
        : c.phase === "flight"
          ? 0.4 - 1.61 * Math.min(1, casting * 4)
          : c.phase === "fight"
            ? -0.96 + 0.52 * c.tension
            : -0.92
      : -0.27;
    hero.rod.rotation.set(angle, 0, c ? -0.17 : -0.28);
    hero.rider.arms[1].rotation.x = c ? 1.35 + angle * 0.35 : 1.04;
    hero.rider.ribbon.rotation.y = 0.19 * sin(t * 6);
    goal.g.visible = !c && !intro;
    goal.g.position.set(g.x, sea(g.x, g.z, t), g.z);
    goal.g.rotation.y = Math.atan2(x - g.x, z - g.z);
    goal.net.visible = g.action === "Collect net";
    goal.parcel.visible = g.action === "Load cargo";
    goal.ring.material.emissive.setHex(0x884100);
    // The blank flexes under load, taking the guide rings and line with it.
    const bend = c?.phase === "fight" ? c.tension * 0.63 : 0;
    if (hero.bend !== bend) {
      const vertices = hero.shaft.geometry.attributes.position;
      for (let j = 0; j < vertices.count; j++)
        vertices.setZ(
          j,
          hero.rest[j * 3 + 2] -
            bend * (Math.max(0, vertices.getY(j) - 0.4) / 2.72) ** 2,
        );
      vertices.needsUpdate = true;
      hero.bend = bend;
    }
    line.visible = bob.visible =
      !!c && ["flight", "wait", "bite", "fight", "landed"].includes(c.phase);
    fish.visible = !!c && ["fight", "landed"].includes(c.phase);
    if (line.visible) {
      const range =
        c.range * (1 - c.progress) * (c.phase === "flight" ? casting : 1) + 2.4;
      const offset =
        0.58 + (c.phase === "fight" ? 1.14 * sin(c.elapsed * 3) : 0);
      const bx = x + sin(h) * range + cos(h) * offset,
        bz = z - cos(h) * range + sin(h) * offset;
      const by =
        sea(bx, bz, t) +
        (c.phase === "bite"
          ? -0.43
          : c.phase === "landed"
            ? 1.59
            : 4.5 * sin(PI * casting));
      bob.position.set(bx, by, bz);
      const tip = hero.rod.localToWorld(V(0, 3.12, -bend)),
        path = line.geometry.attributes.position;
      for (let i = 0; i <= 12; i++) {
        const f = i / 12,
          pt = tip.clone().lerp(bob.position, f);
        path.setXYZ(
          i,
          pt.x,
          pt.y - sin(f * PI) * (c.phase === "fight" ? 0.09 : 0.46),
          pt.z,
        );
      }
      path.needsUpdate = true;
      fish.position.set(bx, by - 0.24, bz);
      fish.rotation.set(0, -h + sin(t * 9) * 0.33, 0.21 * sin(t * 6));
      fish.scale.setScalar(c.phase === "landed" ? 1.58 : 1);
      body.material.color.set(species[c.kind][3]);
    }
    if (heading == null || !dt || c) heading = h;
    else heading += delta(h - heading) * (1 - Math.exp(-5 * dt));
    const yaw = heading + (intro ? -0.84 : c ? -0.46 : 0);
    const d = intro
      ? aspect <= 1.05
        ? 11.5
        : 9.3
      : c
        ? 6.2
        : aspect < 0.78
          ? 9.3
          : 8.6;
    const ahead = c ? 4.7 : intro ? 1 : 4.4;
    const offset = intro && aspect > 1.05 ? 3.1 : 0;
    camera.position.set(
      x - sin(yaw) * d - cos(yaw) * offset,
      intro ? (aspect <= 1.05 ? 6.4 : 3.8) : c ? 5.7 : 5.12 + swell * 0.3,
      z + cos(yaw) * d - sin(yaw) * offset,
    );
    camera.lookAt(
      x + sin(h) * ahead - cos(yaw) * offset,
      intro ? (aspect <= 1.05 ? -1.18 : 1.66) : c ? 0.88 : 1.04,
      z - cos(h) * ahead - sin(yaw) * offset,
    );
    sky.position.copy(camera.position);
    r.render(scene, camera);
  }
  return { draw, preview };
}
