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
  glow,
  bar,
  V,
} from "./world.js";
import {
  PI,
  roads,
  buildings,
  treeList,
  ground,
  deck,
  lake,
  random,
  goal,
  mission,
  repaired,
  complete,
  clamp,
  delta,
  water,
  dist,
} from "./valley-model.js";
const gold = "#ffc229",
  teal = "#017977",
  ivory = "#fff2cd",
  dark = "#163641",
  red = "#d84626",
  oak = "#915632",
  trim = "#663c2b";
const sides = [-1, 1],
  tau = 2 * PI;
const paint = (c) => new T.MeshStandardMaterial({ color: c, roughness: 0.86 });
export function jeep(scene, color, grip = false) {
  const root = group(scene),
    body = group(root),
    wheels = [];
  const blocks = [
    [dark, 0, 0.66, 0, 2.32, 0.46, 4.36],
    [color, 0, 1, 0, 2.44, 0.58, 4.36],
    [color, 0, 1.35, -1.4, 2.35, 0.41, 1.44],
    [ivory, 0, 1.24, 0, 2.51, 0.085, 4.38],
    [color, 0, 1.39, 1.76, 2.42, 0.38, 0.88],
    [dark, 0, 0.74, 2.23, 2.56, 0.26, 0.25],
    [dark, 0, 0.74, -2.22, 2.56, 0.26, 0.25],
    [gold, 0, 1.47, 2.2, 2.3, 0.045, 0.05],
    [dark, 0, 1.08, -2.21, 1.48, 0.57, 0.09],
    [oak, 0, 1.35, 0.57, 1.87, 0.45, 0.2],
    [dark, 0, 2.6, -0.68, 2.2, 0.1, 0.12],
    [dark, 0, 2.78, 0.98, 2.24, 0.13, 0.16],
  ];
  for (const args of blocks) box(body, ...args, 0.045);
  for (let i = -3; i <= 3; i++)
    box(body, ivory, i * 0.19, 1.08, -2.265, 0.057, 0.42, 0.045);
  for (const a of sides) {
    for (const b of sides) {
      box(body, dark, a * 1.13, 1.14, b * 1.36, 0.53, 0.2, 1.34, 0.08);
      const hub = group(root, a * 1.17, 0.58, b * 1.35),
        wheel = group(hub);
      for (const [c, r, w] of [
        ["#192d35", 0.57, 0.44],
        ["#45525b", 0.415, 0.46],
        [gold, 0.32, 0.48],
        [dark, 0.18, 0.5],
      ])
        cyl(wheel, c, 0, 0, 0, r, r, w, 22).rotation.z = PI / 2;
      for (let i = 0; i < 18; i++) {
        const k = (i * tau) / 18;
        box(
          wheel,
          "#26343b",
          0,
          0.566 * Math.cos(k),
          0.566 * Math.sin(k),
          0.47,
          0.065,
          0.118,
        ).rotation.x = k;
      }
      for (let i = 0; i < 5; i++)
        box(
          wheel,
          ivory,
          a * 0.25,
          0.23 * Math.cos((tau * i) / 5),
          0.23 * Math.sin((tau * i) / 5),
          0.029,
          0.056,
          0.056,
        );
      if (grip) wheel.scale.set(1.24, 1.07, 1.07);
      bake(wheel);
      wheels.push({ wheel, hub, a, b });
    }
    box(body, dark, a * 1.066, 2.09, 0.98, 0.14, 1.39, 0.14);
    box(body, dark, a * 1.04, 2, -0.82, 0.095, 1.29, 0.11).rotation.x = 0.21;
    box(body, color, a * 1.12, 1.39, 0.12, 0.18, 0.58, 1.74, 0.063);
    box(body, dark, a * 1.32, 1.96, -0.77, 0.36, 0.25, 0.15, 0.054);
    box(body, red, a * 0.96, 1.19, 2.209, 0.29, 0.38, 0.072, 0.026);
    box(body, "#ffec87", a * 0.96, 1.25, 2.25, 0.26, 0.09, 0.039);
    cyl(body, ivory, a * 0.96, 1.16, -2.19, 0.218, 0.218, 0.14).rotation.x =
      PI / 2;
    box(body, oak, a * 0.88, 1.65, 1.76, 0.49, 0.26, 0.53, 0.04);
    box(body, gold, a * 0.88, 1.65, 1.76, 0.07, 0.28, 0.56);
  }
  for (const [c, r, z] of [
    [dark, 0.56, 2.29],
    ["#495263", 0.394, 2.48],
    [gold, 0.26, 2.53],
    [teal, 0.146, 2.565],
  ])
    cyl(body, c, 0, 1.44, z, r, r, 0.18, 24).rotation.x = PI / 2;
  bake(body);
  return { root, body, wheels };
}
function terrain(scene) {
  const g = new T.PlaneGeometry(760, 720, 240, 226);
  g.rotateX(-PI / 2);
  const ps = g.attributes.position,
    colors = [];
  for (let i = 0; i < ps.count; i++) {
    const x = ps.getX(i),
      z = ps.getZ(i),
      h = ground(x, z);
    // Keep the road visible on convex terrain between the terrain mesh samples.
    let inset = 0;
    for (const [a, b, c, d, k] of roads) {
      const r = Math.hypot(
        x - clamp(x, Math.min(a, c), Math.max(a, c)),
        z - clamp(z, Math.min(b, d), Math.max(b, d)),
      );
      const reach = k === "Runway" ? 14 : 8;
      inset = Math.max(inset, clamp((reach + 3 - r) / 3, 0, 1));
    }
    ps.setY(i, h - inset * (h > 3 ? 0.63 : 0.12));
    const t =
      0.45 +
      0.23 * Math.sin(x * 0.1) * Math.cos(z * 0.09) +
      0.09 * Math.sin(z * 0.14 + x * 0.08) +
      0.2 * random();
    const c = new T.Color("#569239").lerp(new T.Color("#b3cf56"), t);
    if (h < 1) c.lerp(new T.Color("#ebc57c"), clamp((1 - h) * 1.4, 0, 1));
    if (h > 12) c.lerp(new T.Color("#607945"), 0.36);
    colors.push(...c.toArray());
  }
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  const mat = new T.MeshStandardMaterial({ vertexColors: true });
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader =
      "varying vec3 loc;\n" +
      sh.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n loc=position;",
      );
    sh.fragmentShader =
      "varying vec3 loc;\n" +
      sh.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 vec2 u=floor(loc.xz*13.);float t=fract(sin(dot(u,vec2(37.17,71.73)))*12456.5);
 diffuseColor.rgb*=.91+.18*t;`,
      );
  };
  const field = new T.Mesh(g, mat);
  field.receiveShadow = true;
  scene.add(field);
  const sea = new T.Mesh(
    new T.PlaneGeometry(266, 570, 76, 164),
    new T.ShaderMaterial({
      uniforms: { t: { value: 0 } },
      vertexShader: `uniform float t;varying vec3 w;void main(){
 vec4 p=modelMatrix*vec4(position,1.);p.y+=.12*sin(p.x*.52+p.z*.8+t*2.)+.09*cos(p.z*.6-p.x*1.2+t*1.4);
 w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader: `uniform float t;varying vec3 w;void main(){vec2 p=w.xz;
 float r=length(p+vec2(0.,128.));float shallow=1.-smoothstep(1.,12.,p.y>-20.?16.-abs(p.x):min(112.-r,r-25.));
 float v=sin(2.6*p.y+t+sin(p.x*.7+t+1.4*cos(p.y)))+cos(p.x*1.8+p.y*4.-t+sin(p.x*.46-p.y))+.46*sin(p.y*11.+t*1.34);
 vec3 c=mix(vec3(.01,.43,.61),vec3(.03,.88,.75),.28+shallow*.56+.15*v);
 c+=.58*smoothstep(1.74,2.46,v)+.22*shallow*shallow;
 gl_FragColor=vec4(mix(c,vec3(.74,.89,1.),smoothstep(116.,375.,length(cameraPosition-w))),1.);}`,
    }),
  );
  sea.rotation.x = -PI / 2;
  sea.position.z = 43;
  scene.add(sea);
  return sea;
}
function landscape(scene) {
  const blocks = new Map(),
    cube = new T.BoxGeometry(),
    ball = new T.IcosahedronGeometry(1, 1),
    pine = new T.ConeGeometry(1, 1, 9),
    rock = new T.DodecahedronGeometry(1),
    post = new T.CylinderGeometry(1, 1, 1, 9);
  function put(geometry, c, x, y, z, w, h, d, rz = 0, rx = 0, ry = 0) {
    const obj = new T.Object3D();
    obj.position.set(x, y, z);
    obj.scale.set(w, h, d);
    obj.rotation.set(rx, ry, rz);
    obj.updateMatrix();
    const k =
      geometry.id +
      "_" +
      (y > 62 ? "sky" : Math.floor(x / 92) + "_" + Math.floor(z / 92));
    if (!blocks.has(k)) blocks.set(k, { geometry, list: [] });
    blocks.get(k).list.push([obj.matrix, new T.Color(c)]);
  }
  const B = (...a) => put(cube, ...a),
    P = (...a) => put(post, ...a),
    O = (...a) => put(ball, ...a);
  for (let i = 0; i < 74; i++) {
    const a = (tau * i) / 74,
      r = 391 + random() * 120,
      h = 65 + random() * 118,
      x = Math.sin(a) * r,
      z = Math.cos(a) * r;
    put(
      pine,
      i % 2 ? "#366875" : "#52838a",
      x,
      h * 0.3 - 18,
      z,
      120,
      h * 1.4,
      121,
      0,
      0,
      a,
    );
    if (h > 115)
      put(pine, ivory, x, h * 0.86 - 18, z, 24, h * 0.28, 24, 0, 0, a);
  }
  for (let i = 0; i < 32; i++) {
    const x = random() * 730 - 365,
      z = random() * 710 - 355,
      h = 85 + random() * 48;
    for (let j = 0; j < 5; j++)
      O("#fffaf0", x + j * 10, h + random() * 6, z, 14, 5 + random() * 6, 11);
  }
  // Terraced hillside and waterfall on the northern shore.
  for (let i = 0; i < 40; i++) {
    const a = (i - 20) * 0.055,
      x = 140 * Math.sin(a),
      z = -128 - 136 * Math.cos(a);
    const h = 14 + random() * 18 + 12 * Math.cos(a * 4);
    put(rock, ["#806c59", "#8e8171", "#605b59"][i % 3], x, 0, z, 15, h, 16);
    O("#58853b", x, h * 0.77, z, 13, 4, 13);
  }
  for (let i = -4; i <= 4; i++) {
    B(
      i % 2 ? "#74dbef" : "#c3f5ff",
      i * 1.15,
      16,
      -243 + Math.cos(i * 1.6),
      1.5,
      34,
      1.3,
      0,
      -0.24,
    );
    O("#eefcff", i * 1.12, 0.44, -238, 2.5, 1.23, 2.5);
  }
  for (const [x, z, h] of treeList) {
    const y = ground(x, z);
    P("#70432c", x, y + h * 0.23, z, 0.38, h * 0.48, 0.38);
    if (h > 7.9) {
      for (let j = 0; j < 4; j++) {
        const r = h * (0.26 - 0.039 * j);
        put(
          pine,
          ["#135641", "#16704a", "#359547", "#6aaf42"][j],
          x,
          y + h * (0.39 + j * 0.155),
          z,
          r,
          h * 0.43,
          r,
        );
      }
    } else {
      for (let j = 0; j < 4; j++)
        put(
          rock,
          ["#357435", "#74a52b", "#459333", "#a3bb32"][j],
          x + Math.sin(2 * j) * 1.52,
          y + h * 0.63 + j * 0.51,
          z + Math.cos(2 * j) * 1.5,
          1.98,
          2.07,
          2.02,
        );
    }
  }
  for (let i = 0; i < 1850; i++) {
    const x = random() * 590 - 295,
      z = random() * 550 - 275;
    if (
      ground(x, z) < 1 ||
      Math.abs(x) < 19 ||
      roads.some(([a, b, c, d, k]) => {
        const pad = k === "Runway" ? 15 : 8;
        return (
          x > Math.min(a, c) - pad &&
          x < Math.max(a, c) + pad &&
          z > Math.min(b, d) - pad &&
          z < Math.max(b, d) + pad
        );
      })
    )
      continue;
    for (let k = 0; k < 3; k++)
      put(
        pine,
        k === 2 ? ["#ffdf5b", "#fffce3", "#e88634"][i % 3] : "#60922d",
        x + k * 0.24,
        ground(x, z) + 0.21,
        z,
        0.14,
        0.5,
        0.14,
        0.35 * k - 0.29,
      );
  }
  for (const [x, z, name] of buildings) {
    const y = ground(x, z),
      k = buildings.findIndex((b) => b[0] === x && b[1] === z),
      roof = [red, "#167584", "#bb622d", "#294862"][k % 4];
    B("#81715d", x, y - 0.45, z, 12.8, 1.55, 10.5);
    B(k % 3 ? "#ffe7ba" : "#ffdb8a", x, y + 3.3, z, 12, 6, 10);
    for (let side of sides) {
      B(roof, x + side * 3.36, y + 7.7, z, 7.85, 0.55, 12.4, -side * 0.45);
      for (let i = -5; i <= 5; i++)
        B(
          "#6f4333",
          x + side * 3.37,
          y + 7.987,
          z + i * 1.09,
          7.8,
          0.09,
          0.12,
          -side * 0.45,
        );
      for (let i = 0; i < 9; i++)
        B(
          ivory,
          x,
          y + 6.39 + i * 0.31,
          z + side * 4.99,
          12 - i * 1.32,
          0.33,
          0.18,
        );
      for (let face of sides) {
        B(trim, x + side * 5.92, y + 3.22, z + face * 4.96, 0.26, 6.3, 0.25);
        for (let axis = 0; axis < 2; axis++) {
          const wx = x + side * (axis ? 6.08 : 3.63),
            wz = z + face * (axis ? 2.6 : 5.07);
          B(
            "#1b6576",
            wx,
            y + 3.63,
            wz,
            axis ? 0.17 : 2.09,
            2.27,
            axis ? 1.98 : 0.17,
          );
          B(
            ivory,
            wx,
            y + 3.64,
            wz,
            axis ? 0.23 : 0.15,
            2.42,
            axis ? 0.15 : 0.23,
          );
          B(
            ivory,
            wx,
            y + 3.67,
            wz,
            axis ? 0.24 : 2.22,
            0.14,
            axis ? 2.14 : 0.24,
          );
          B(
            trim,
            wx,
            y + 2.49,
            wz,
            axis ? 0.48 : 2.56,
            0.2,
            axis ? 2.43 : 0.48,
          );
        }
      }
      B(teal, x, y + 2.3, z + side * 5.1, 2.4, 4, 0.24);
      B(roof, x, y + 4.65, z + side * 5.55, 3.8, 0.25, 1.51);
      B(trim, x + side * 6.07, y + 2.09, z, 0.21, 3.64, 2.4);
    }
    // Timber trim and individual shutters on the courtyard walls.
    for (const side of sides) {
      for (const face of sides) {
        B(oak, x + side * 6.12, y + 2.34, z + face * 2.65, 0.56, 0.29, 2.3);
        for (const a of sides)
          B(
            teal,
            x + side * 6.095,
            y + 3.66,
            z + face * 2.61 + a * 1.22,
            0.17,
            2.21,
            0.33,
          );
      }
      B(trim, x + side * 6.1, y + 5.63, z, 0.24, 0.24, 10.34);
      B("#d69e5a", x + side * 6.46, y + 0.57, z, 1.04, 0.33, 2.81);
      B(trim, x + side * 6.14, y + 4.19, z, 0.56, 0.2, 2.74);
      O(gold, x + side * 6.28, y + 2.03, z + 0.72, 0.103, 0.12, 0.11);
    }
    B("#ae633e", x - 3.5, y + 8, z - 2, 1.24, 4, 1.36);
    B(ivory, x - 3.5, y + 10, z - 2, 1.56, 0.3, 1.64);
  }
  // Service aprons and a row of solar charging points beside the garage.
  for (let i = 0; i < 3; i++) {
    const z = 175 + 4 * i,
      y = ground(-219, z);
    B(teal, -219, y + 1.05, z, 0.8, 2.1, 0.94);
    B(ivory, -219, y + 1.8, z, 0.85, 0.42, 0.97);
    B("#1c3040", -219.43, y + 1.74, z, 0.04, 0.29, 0.72);
    B("#76ffae", -219.46, y + 1.74, z, 0.029, 0.112, 0.44);
    B("#344c68", -219, y + 2.93, z, 3.85, 0.16, 3.84, 0.14);
    for (const d of sides)
      P(dark, -218.6, y + 1.5, z + d * 1.42, 0.074, 3, 0.074);
  }
  for (const x of [-225, -221]) {
    B("#ffedbe", x, ground(x, 194) + 0.1, 194, 0.1, 0.055, 6);
  }
  // Garage arch, spare tyres, a work bench and a workshop canopy.
  for (const side of sides) {
    B(trim, -237, ground(-237, 194) + 2.04, 194 + side * 3.49, 0.3, 4.32, 0.28);
    B(
      ivory,
      -237,
      ground(-237, 194) + 4.1,
      194 + side * 3.49,
      0.46,
      0.34,
      0.48,
    );
    P(dark, -236, ground(-236, 194) + 0.45, 194 + side * 3.6, 0.76, 0.94, 0.76);
  }
  B("#097779", -236, ground(-236, 194) + 4.36, 194, 5.46, 0.28, 7.82, -0.09);
  B("#ffbd32", -233.33, ground(-236, 194) + 4, 194, 0.17, 0.3, 7.82);
  B(trim, -237, ground(-237, 194) + 1.24, 194 + 2.55, 1.57, 0.22, 1.62);
  // Guard rails and road furniture.
  for (const z of [150, 254])
    for (const a of sides) {
      if (z === 150) continue;
      for (let x = -18; x <= 18; x += 3)
        P(trim, x, 2.7, z + a * 5.65, 0.18, 1.65, 0.18);
      B(oak, 0, 3.21, z + a * 5.65, 38, 0.22, 0.23);
    }
  for (const [x, z] of [
    [-228, 194],
    [-228, 108],
    [-228, 16],
    [-136, 16],
    [-88, 108],
    [-50, 202],
    [-50, 150],
    [216, -100],
    [126, -100],
    [-228, -128],
    [166, 150],
  ]) {
    const y = ground(x - 7, z);
    P(dark, x - 7, y + 2.26, z, 0.12, 4.6, 0.12);
    B(gold, x - 7, y + 4.42, z, 0.6, 0.7, 0.6);
    put(pine, teal, x - 7, y + 4.97, z, 0.64, 0.57, 0.64);
    B(teal, x - 7, y + 3.35, z, 2.16, 0.83, 0.2);
    B(ivory, x - 7, y + 3.36, z, 0.72, 0.19, 0.25);
  }
  for (const z of [66, 85, 127, 164, 177])
    for (const side of sides) {
      for (let j = 0; j < 7; j++) {
        const x = -228 + side * 9.5,
          zz = z + j * 1.83,
          yy = ground(x, zz);
        B(oak, x, yy + 0.74, zz, 0.23, 1.58, 0.24);
        for (const k of [0.55, 1.25]) B(ivory, x, yy + k, zz, 0.15, 0.15, 1.88);
      }
    }
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < 8; i++)
      O(
        i % 2 ? "#e5bf42" : "#dca039",
        -260 - j * 3,
        ground(-260 - j * 3, 96 + i * 4) + 0.85,
        96 + i * 4,
        0.7,
        1.14,
        1.67,
      );
  for (const [x, z, len] of [
    [110, -100, 25],
    [26, -128, 17],
  ]) {
    for (let j = 0; j < len; j++)
      B(j % 2 ? oak : "#b97c40", x + j - len / 2, 1.18, z, 0.97, 0.25, 5.5);
    for (let j = -1; j <= 1; j++)
      for (const a of sides)
        P(trim, x + j * (len / 2 - 1), 0.65, z + a * 2.6, 0.23, 2.7, 0.23);
  }
  // The cave is open at both ends for a continuous walk to the launch.
  for (let i = -4; i <= 4; i++)
    for (let j = -1; j <= 1; j++) {
      const a = i * 0.36;
      put(
        rock,
        i % 2 ? "#655440" : "#76664e",
        j * 3.45,
        ground(0, -128) + Math.cos(a) * 6,
        -128 + Math.sin(a) * 6,
        2.85,
        2.47,
        2.64,
      );
    }
  for (let i = 0; i < 7; i++)
    B(
      teal,
      -12 - i * 0.8,
      ground(-12 - i * 0.8, -128) + 0.13,
      -128,
      0.83,
      0.19,
      5.4,
    );
  const h = ground(166, 137);
  P(ivory, 166, h + 7, 137, 3.04, 14, 3.04);
  for (let i = 0; i < 3; i++)
    P(red, 166, h + 3.2 + i * 4, 137, 3.11, 1.5, 3.11);
  P(dark, 166, h + 14.1, 137, 3.86, 0.62, 3.86);
  P(gold, 166, h + 16, 137, 2.5, 3.5, 2.5);
  put(pine, teal, 166, h + 19, 137, 3.57, 2.75, 3.57);
  for (const { geometry, list } of blocks.values()) {
    const batch = new T.InstancedMesh(geometry, paint("#ffffff"), list.length);
    list.forEach(([m, c], i) => {
      batch.setMatrixAt(i, m);
      batch.setColorAt(i, c);
    });
    batch.castShadow = true;
    batch.receiveShadow = true;
    batch.computeBoundingSphere();
    scene.add(batch);
  }
}
function paving(scene) {
  const surface = group(scene),
    bridgeParts = group(scene);
  function ribbon(
    parent,
    a,
    b,
    c,
    d,
    offset,
    width,
    color,
    layer,
    from = 0,
    to = 1,
  ) {
    const length = Math.hypot(c - a, d - b),
      steps = Math.ceil((length * (to - from)) / 1.2),
      pos = [],
      index = [];
    for (let j = 0; j <= steps; j++) {
      const t = from + ((to - from) * j) / steps;
      for (const sign of sides) {
        const x =
          a + t * (c - a) + ((offset + (sign * width) / 2) * (d - b)) / length;
        const z =
          b + t * (d - b) - ((offset + (sign * width) / 2) * (c - a)) / length;
        // The painted shoulder extends beyond the navigable bridge rail.
        // Sample inside the rail so both outer vertices stay on the deck.
        const bridgeZ =
          b === d && (b === 150 || b === 254) ? clamp(z, b - 5.5, b + 5.5) : z;
        pos.push(x, deck(x, bridgeZ, true) + layer, z);
      }
      const h = j * 2;
      if (j) index.push(h - 2, h - 1, h, h - 1, h + 1, h);
    }
    const geom = new T.BufferGeometry();
    geom.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geom.setIndex(index);
    geom.computeVertexNormals();
    const mat = paint(color);
    mat.side = T.DoubleSide;
    parent.add(new T.Mesh(geom, mat));
  }
  for (const [i, [a, b, c, d, type]] of roads.entries()) {
    const len = Math.hypot(a - c, b - d),
      width = type === "Runway" ? 24 : 11.5;
    const base = 0.092 + i * 0.006;
    const add = (off, w, col, h, f = 0, t = 1) => {
      if (b === 150 && d === 150 && a < 0 && c > 0) {
        const l = (-16 - a) / (c - a),
          r = (16 - a) / (c - a);
        if (f < l)
          ribbon(surface, a, b, c, d, off, w, col, h + base, f, Math.min(t, l));
        if (t > r)
          ribbon(surface, a, b, c, d, off, w, col, h + base, Math.max(f, r), t);
        if (t > l && f < r)
          ribbon(
            bridgeParts,
            a,
            b,
            c,
            d,
            off,
            w,
            col,
            h + base,
            Math.max(f, l),
            Math.min(t, r),
          );
      } else ribbon(surface, a, b, c, d, off, w, col, h + base, f, t);
    };
    add(0, width + 1.4, "#dbbd7e", -0.035);
    add(
      0,
      width,
      {
        Asphalt: "#566371",
        Runway: "#45525d",
        Gravel: "#bb8c55",
        Timber: "#ac7045",
      }[type],
      0,
    );
    for (const sign of sides)
      add(sign * (width / 2 - 0.46), 0.18, "#fff1c2", 0.024);
    if (type === "Timber")
      for (let j = 0; j < len; j += 1.2)
        add(0, 10.85, "#74462d", 0.018, j / len, (j + 0.06) / len);
    else
      for (let j = 0; j < len - 3; j += 7)
        add(
          0,
          type === "Runway" ? 0.8 : 0.23,
          type === "Runway" ? ivory : gold,
          0.024,
          j / len,
          (j + 3.6) / len,
        );
    if (type === "Runway")
      for (const side of sides)
        for (let j = 0; j < 10; j++)
          add(
            -9 + j * 2,
            1.14,
            ivory,
            0.032,
            side === 1 ? 0.05 : 0.88,
            side === 1 ? 0.12 : 0.95,
          );
  }
  bake(surface);
  surface.children[0].receiveShadow = true;
  // Open span. Show the temporary barricades until the last repair.
  const broken = group(scene);
  for (const x of [-17, 17])
    for (const z of [146, 150, 154]) {
      box(broken, red, x, 3, z, 0.53, 1.59, 3.81);
      for (let i = -1; i <= 1; i++)
        box(broken, ivory, x, 3, z + i * 1.22, 0.57, 1.55, 0.36).rotation.x =
          0.42;
    }
  bake(broken);
  for (const z of [144.5, 155.5]) {
    box(bridgeParts, oak, 0, 3.32, z, 38, 0.33, 0.33);
    for (let x = -18; x <= 18; x += 3)
      cyl(bridgeParts, trim, x, 1.65, z, 0.19, 0.22, 3.87);
  }
  box(bridgeParts, oak, 0, 2, 150, 38, 0.58, 11.4);
  bake(bridgeParts);
  return { surface, bridgeParts, broken };
}
function marker(scene) {
  const group1 = group(scene);
  for (let j = 0; j < 3; j++)
    box(
      group1,
      j === 1 ? ivory : gold,
      0,
      4.9 + j * 0.54,
      0,
      0.87,
      0.87,
      0.87,
      0.045,
    ).rotation.z = PI / 4;
  for (const k of sides)
    box(group1, gold, k * 0.38, 3.97, 0, 1.25, 0.32, 0.36, 0.065).rotation.z =
      k * 0.63;
  bake(group1);
  glow(group1, 0, 4.6, 0, 4, gold, 0.46);
  const base = hoop(scene, gold, 0, 0, 0, 3.7, 0.116);
  base.rotation.x = PI / 2;
  const ring = hoop(scene, gold, 0, 0, 0, 8.6, 0.34);
  ring.rotation.y = PI / 2;
  return { diamond: group1, base, ring };
}
export function valleyView(canvas, look, paintColor, grip) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: devicePixelRatio >= 0.75,
    alpha: false,
    powerPreference: "high-performance",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(57, 1, 0.12, 1150);
  scene.fog = new T.FogExp2("#c7ebff", 0.0037);
  const sky = new T.Mesh(
    new T.SphereGeometry(890, 32, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        "varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec3 q;void main(){vec3 d=normalize(q);float sun=max(0.,dot(d,normalize(vec3(-.48,.36,-.7))));
 vec3 col=mix(vec3(.82,.94,1.),vec3(.035,.48,.94),smoothstep(.0,.69,d.y));
 col+=vec3(1.,.84,.51)*(.4*pow(sun,21.)+.6*pow(sun,300.)+smoothstep(.998,.999,sun));
 gl_FragColor=vec4(col,1.);}`,
    }),
  );
  scene.add(sky);
  const sun = new T.DirectionalLight("#fff2ce", 2.22),
    hemi = new T.HemisphereLight("#fffffa", "#ffe3c4", 1.58);
  scene.add(hemi, sun, sun.target);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -42,
    right: 42,
    top: 42,
    bottom: -42,
    near: 1,
    far: 175,
  });
  sun.shadow.normalBias = 0.08;
  sun.shadow.bias = -0.00045;
  sun.shadow.camera.updateProjectionMatrix();
  const sea = terrain(scene);
  landscape(scene);
  const road = paving(scene);
  const person = courier(scene, look, false),
    wing = courier(scene, look, true);
  const car = jeep(scene, paintColor || "#07938e", grip),
    boat = group(scene);
  skiff(boat, paintColor || "#f15b2a", false);
  const rewardGear = [];
  for (const owner of [person, wing]) {
    const bag = group(owner.root, 0, 1.07, 0.9);
    box(bag, teal, 0, 0, 0, 0.53, 0.38, 0.087, 0.05);
    box(bag, gold, 0, 0, 0.068, 0.23, 0.23, 0.03).rotation.z = PI / 4;
    cyl(bag, "#378687", 0, 0.35, 0, 0.15, 0.15, 1.06).rotation.z = PI / 2;
    for (const a of sides)
      cyl(bag, gold, a * 0.32, 0.35, 0, 0.165, 0.165, 0.054).rotation.z =
        PI / 2;
    bake(bag);
    rewardGear.push(bag);
  }
  const driverShadow = shadow(scene, 0.05, 1),
    wheelShadow = shadow(scene, 0.05, 1.95);
  const mark = marker(scene),
    light = glow(scene, 166, ground(166, 137) + 16, 137, 29, "#ffd24e", 0.97);
  const foam = [];
  for (let i = 0; i < 28; i++) {
    const drop = oval(scene, "#b6fbff", 0, 0, 0, 0.18, 0.08, 0.38);
    drop.material.transparent = true;
    foam.push(drop);
  }
  const flags = group(scene);
  for (const [x, z] of [
    [-228, 194],
    [-228, 108],
    [-228, 16],
    [-136, 16],
    [-50, 202],
    [-50, 150],
    [126, -100],
  ]) {
    for (const d of [-1, 1]) {
      cyl(
        flags,
        teal,
        x + d * 5,
        ground(x + d * 5, z) + 2.9,
        z,
        0.067,
        0.086,
        5.8,
      );
      box(
        flags,
        gold,
        x + d * 5,
        ground(x + d * 5, z) + 5,
        z,
        0.71,
        1.46,
        0.083,
      );
      box(
        flags,
        teal,
        x + d * 5,
        ground(x + d * 5, z) + 5,
        z,
        0.43,
        0.43,
        0.105,
      ).rotation.z = PI / 4;
    }
  }
  bake(flags);
  const stream = group(scene);
  for (let k = 0; k < 35; k++) {
    const drop = oval(stream, "#e8fffd", 0, 0, 0, 0.18, 0.77, 0.17);
    drop.position.set(Math.sin(81 * k) * 4.48, 0, 0);
  }
  const item = group(scene);
  box(item, "#3385c8", 0, 0, 0, 1.5, 1.11, 0.13);
  for (const a of sides) cyl(item, ivory, a * 0.76, 0, 0, 0.112, 0.112, 1.29);
  for (let j = 0; j < 4; j++)
    box(item, ivory, 0, j * 0.2 - 0.33, 0, 1.15, 0.025, 0.15);
  bake(item);
  const beam = new T.SpotLight("#fff0a1", 90, 42, 0.58, 0.57, 1);
  scene.add(beam, beam.target);
  function resize() {
    const w = innerWidth,
      h = innerHeight;
    renderer.setPixelRatio(
      Math.min(1.65, devicePixelRatio, 1550 / w, 1320 / h),
    );
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < h ? 70 : 58;
    camera.updateProjectionMatrix();
  }
  resize();
  let heading = null,
    shadowAt = { x: 1e5, z: 1e5 },
    lastMode;
  renderer.shadowMap.autoUpdate = false;
  function draw(s, t, dt, view, lights) {
    const p = s.p,
      drive = p.mode === "drive",
      air = p.mode === "fly",
      sail = p.mode === "boat",
      walk = p.mode === "walk",
      h = p.h;
    const built = repaired(s);
    road.broken.visible = !built;
    road.bridgeParts.visible = built;
    const c = drive ? p : s.car,
      b = sail ? p : s.boat;
    const sin = Math.sin(c.h),
      cos = Math.cos(c.h);
    const sample = (side, ahead) =>
      deck(
        c.x + sin * ahead + side * cos,
        c.z - cos * ahead + side * sin,
        built,
      );
    const pitch = Math.atan((sample(0, 1.35) - sample(0, -1.35)) / 2.7);
    const slope = Math.atan((sample(1, 0) - sample(-1, 0)) / 2);
    car.root.position.set(c.x, sample(0, 0) + 0.19, c.z);
    car.root.rotation.set(pitch, -c.h, slope, "YXZ");
    for (const { wheel, hub, b } of car.wheels) {
      wheel.rotation.x = -c.spin / 0.58;
      hub.rotation.y = b < 0 ? -c.steer * 0.36 : 0;
    }
    car.body.rotation.z = c.roll * 0.07;
    car.body.position.y = 0.024 * Math.sin(c.spin * 2);
    wheelShadow.position.set(c.x, car.root.position.y + 0.023, c.z);
    wheelShadow.rotation.set(-PI / 2 + pitch, -c.h + PI / 2, 0, "YXZ");
    beam.visible = drive && lights;
    if (beam.visible) {
      beam.position.set(c.x + sin * 2, c.y + 1.56, c.z - cos * 2);
      beam.target.position.set(c.x + sin * 16, c.y, c.z - cos * 16);
    }
    sea.material.uniforms.t.value = t;
    stream.visible = p.z < -65;
    if (stream.visible)
      stream.children.forEach((d, i) => {
        const u = (t * 0.53 + i * 0.157) % 1;
        d.position.y = 31 * (1 - u * u);
        d.position.z = -245 + 8 * u * u;
      });
    const bob =
      0.12 * Math.sin(b.x * 0.52 + b.z * 0.8 + t * 2) +
      0.09 * Math.cos(b.z * 0.6 - b.x * 1.2 + t * 1.4);
    boat.position.set(b.x, bob, b.z);
    boat.rotation.set(
      0.048 * Math.cos(t * 2) + b.v * 0.004,
      -b.h,
      0.052 * Math.sin(t * 1.8) + b.roll * 0.22,
      "YXZ",
    );
    foam.forEach((drop, i) => {
      drop.visible = sail && Math.abs(b.v) > 0.8;
      if (!drop.visible) return;
      const u = (i / 28 + t * 1.04) % 1,
        w = (i % 2 ? 1 : -1) * (1 + u * 1.6),
        z = 1 + u * 7.2;
      drop.position.set(
        b.x - z * Math.sin(b.h) + w * Math.cos(b.h),
        0.165,
        b.z + z * Math.cos(b.h) + w * Math.sin(b.h),
      );
      drop.rotation.y = -b.h;
      drop.material.opacity = (1 - u) * 0.85;
    });
    person.root.visible = !air;
    wing.root.visible = air;
    if (air) {
      wing.root.position.set(p.x, p.y, p.z);
      wing.root.rotation.set(-0.3 + p.vy * 0.012, -h, p.roll * 0.58, "YXZ");
      wing.wing.rotation.x = 0.36;
      wing.wing.position.set(0, 0.1, -0.76);
      wing.legs.forEach((l) => (l.rotation.x = -0.71));
      wing.ribbon.rotation.z = 0.35 * Math.sin(7 * t);
    } else {
      person.root.scale.setScalar(drive ? 0.78 : 1);
      person.root.position.set(
        p.x,
        walk ? p.y + 0.18 : drive ? car.root.position.y + 1.06 : bob + 0.59,
        p.z,
      );
      person.root.rotation.set(
        drive ? pitch : 0,
        -h,
        sail ? boat.rotation.z : drive ? slope : 0,
        "YXZ",
      );
      const swing = walk ? Math.sin(p.spin * 1.73) * 0.75 : 0;
      person.legs.forEach(
        (l, i) =>
          (l.rotation.x = walk ? (i ? swing : -swing) : drive ? 0.93 : 0),
      );
      person.arms.forEach(
        (l, i) => (l.rotation.x = walk ? (i ? -swing : swing) : 1.06),
      );
      person.ribbon.rotation.z = 0.25 * Math.sin(t * 7);
    }
    driverShadow.visible = walk;
    driverShadow.position.set(p.x, p.y + 0.215, p.z);
    item.visible = mission(s) === 6;
    item.position.set(0, 4 + 0.32 * Math.sin(t * 2), -128);
    item.rotation.y = t * 1.7;
    light.visible = complete(s);
    rewardGear.forEach((item) => (item.visible = complete(s)));
    const g = goal(s);
    mark.diamond.visible = mark.base.visible = !!g && !g.y;
    mark.ring.visible = !!g?.y;
    if (g) {
      const y = g.mode === "boat" ? 0 : deck(g.x, g.z, built);
      mark.diamond.position.set(g.x, y + 0.35 * Math.sin(t * 2.5), g.z);
      mark.diamond.rotation.y = t * 1.2;
      mark.base.position.set(g.x, y + 0.27, g.z);
      mark.ring.position.set(g.x, g.y + 1.25, g.z);
    }
    if (heading === null || p.mode !== lastMode || dt === 0) heading = h;
    heading = delta(heading + delta(h - heading) * (1 - Math.exp(-dt * 7)));
    lastMode = p.mode;
    const wide = innerHeight > innerWidth,
      high = view === 1,
      far = view === 2;
    const follow = (walk ? 6.7 : air ? 11 : 9.2) + (wide ? 2 : 0);
    const d = follow * (high ? 1.54 : far ? 2 : 1),
      lift = (walk ? 3.7 : air ? 5.15 : 5.7) + (high ? 9 : far ? 4 : 0);
    let boom = d;
    // Pull through a tight corner instead of hiding behind a building.
    for (let r = 2; r < d; r += 0.75) {
      const x = p.x - r * Math.sin(heading),
        z = p.z + r * Math.cos(heading);
      if (
        !air &&
        buildings.some(
          ([a, b]) => Math.abs(x - a) < 6.8 && Math.abs(z - b) < 5.8,
        )
      ) {
        boom = r - 1;
        break;
      }
    }
    const cx = p.x - boom * Math.sin(heading),
      cz = p.z + boom * Math.cos(heading);
    camera.position.set(cx, Math.max(p.y + lift, ground(cx, cz) + 2.4), cz);
    camera.lookAt(
      p.x + Math.sin(heading) * 6,
      p.y + (air ? 0.45 : walk ? 0.85 : 0.66),
      p.z - Math.cos(heading) * 6,
    );
    if (complete(s) && s.award?.id === 9) {
      camera.position.set(145, ground(166, 137) + 21, 173);
      camera.lookAt(166, ground(166, 137) + 8, 137);
    }
    sky.position.copy(camera.position);
    if (dist(shadowAt, p) > 27 || dt === 0) {
      shadowAt = { x: p.x, z: p.z };
      sun.position.set(p.x - 37, p.y + 66, p.z - 27);
      sun.target.position.set(p.x, p.y, p.z);
      renderer.shadowMap.needsUpdate = true;
    }
    renderer.render(scene, camera);
  }
  return { draw, resize };
}
