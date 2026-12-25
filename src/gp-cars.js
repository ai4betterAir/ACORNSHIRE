import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { paint } from "./gp-model.js";
export const V = (...a) => new T.Vector3(...a);
export function part(root, g, mat, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(g, mat);
  m.position.set(x, y, z);
  root.add(m);
  return m;
}
export function box(root, mat, x, y, z, w, h, l, r = 0) {
  return part(
    root,
    r ? new RoundedBoxGeometry(w, h, l, 2, r) : new T.BoxGeometry(w, h, l),
    mat,
    x,
    y,
    z,
  );
}
// Merge fixed components per finish so wheels can spin independently.
export function batch(root) {
  const sets = new Map();
  for (const m of [...root.children]) {
    if (!m.isMesh) continue;
    m.updateMatrix();
    const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry;
    geo.deleteAttribute("uv");
    geo.applyMatrix4(m.matrix);
    if (!sets.has(m.material)) sets.set(m.material, []);
    sets.get(m.material).push(geo);
    root.remove(m);
  }
  for (const [mat, pieces] of sets) part(root, mergeGeometries(pieces), mat);
}
export function rod(root, mat, a, b, r, sides = 8, top = r) {
  const mid = a.clone().lerp(b, 0.5);
  const m = part(
    root,
    new T.CylinderGeometry(top, r, a.distanceTo(b), sides),
    mat,
    ...mid.toArray(),
  );
  m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}
// A loft from bumper to bumper, with rolled shoulders and a curved crown.
function shell(root, mat, stations, cabin = false) {
  stations = refine(stations);
  const profile = cabin
    ? [
        [1, 0],
        [0.96, 0.24],
        [0.8, 0.89],
        [0.71, 0.96],
        [0.55, 0.985],
        [0, 1],
      ]
    : [
        [0.84, 0],
        [0.985, 0.115],
        [0.982, 0.18],
        [0.96, 0.26],
        [0.98, 0.53],
        [1, 0.68],
        [1.007, 0.718],
        [0.989, 0.758],
        [0.978, 0.841],
        [0.944, 0.938],
        [0.918, 0.995],
        [0.832, 1.008],
        [0.766, 0.977],
        [0.65, 0.925],
        [0.603, 0.941],
        [0.46, 0.93],
        [0, 0.96],
      ];
  profile.push(
    ...profile
      .slice(0, -1)
      .reverse()
      .map(([x, y]) => [-x, y]),
  );
  const vertices = [],
    faces = [],
    n = profile.length;
  stations.forEach(([z, w, base, h], k) => {
    profile.forEach(([x, y], j) => {
      const bow = cabin ? (z < -0.22 ? 0.235 : z > 0.58 ? -0.2 : 0) * x * x : 0;
      const flares = cabin
        ? 0
        : Math.exp(-((Math.abs(z) - 1.38) ** 2) * 6) *
          Math.pow(Math.abs(x), 3) *
          0.057;
      vertices.push(x * w, base + y * (h - base) + flares * y, z + bow);
      if (k) {
        const a = (k - 1) * n + j,
          b = (k - 1) * n + ((j + 1) % n);
        faces.push(a, b, a + n, b, b + n, a + n);
      }
    });
  });
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  g.setIndex(faces);
  g.computeVertexNormals();
  part(root, g, mat);
  for (const [k, d] of [
    [0, -1],
    [stations.length - 1, 1],
  ]) {
    const face = [],
      [z, w, base, h] = stations[k];
    for (let j = 0; j < n; j++) {
      const p = 3 * (k * n + j),
        q = 3 * (k * n + ((j + 1) % n));
      face.push(
        0,
        (h + base) * 0.5,
        z,
        ...vertices.slice(p, p + 3),
        ...vertices.slice(q, q + 3),
      );
    }
    const f = new T.BufferGeometry();
    f.setAttribute("position", new T.Float32BufferAttribute(face, 3));
    f.computeVertexNormals();
    part(root, f, mat);
  }
}
// Extra stations smooth the silhouette without changing the wheelbase.
function refine(stations) {
  const curve = new T.CatmullRomCurve3(
    stations.map(([z, w, base, h]) => V(z, w, h)),
    false,
    "catmullrom",
    0.32,
  );
  return curve.getPoints((stations.length - 1) * 4).map((v, i) => {
    const a = stations[Math.floor(i / 4)][2],
      b = stations[Math.min(stations.length - 1, Math.floor(i / 4) + 1)][2];
    return [v.x, v.y, a + ((b - a) * (i % 4)) / 4, v.z];
  });
}
function lacquer(material, panorama, glass, model, livery = 0) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.scenery = { value: panorama };
    shader.vertexShader =
      "varying vec3 chassis;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nchassis=position;",
      );
    shader.fragmentShader =
      "uniform sampler2D scenery; varying vec3 chassis;\n" +
      shader.fragmentShader
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
  float stripe=abs(chassis.x${model === 1 ? "-.315" : ""});
  float topPanel=step(.455,chassis.y)*step(abs(chassis.x),.49);
  ${
    glass
      ? ""
      : `
    float width=${model === 1 ? ".072" : model === 2 ? ".196" : ".128"};
    float centreBand=step(.021,stripe)*(1.-smoothstep(width-.003,width+.002,stripe))*topPanel;
    float edgeBand=(1.-smoothstep(.006,.009,abs(stripe-width-.024)))*topPanel;
    diffuseColor.rgb=mix(diffuseColor.rgb,${["vec3(.009,.013,.021)", "vec3(0.)", "vec3(.93,.95,1.)", "vec3(1.,.19,.012)"][livery]},centreBand*${livery === 1 ? "0." : ".96"});
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.78,.41),edgeBand*${livery === 1 ? "0." : "1."});
    float panel=step(.95,abs(chassis.x))*step(.231,chassis.y)*step(chassis.y,.819);
    float door=abs(abs(chassis.z+.098+.11*(chassis.y-.5))-.732);
    diffuseColor.rgb*=1.-panel*.80*(1.-smoothstep(.002,.009,door));
    diffuseColor.rgb*=.67+.33*smoothstep(.19,.53,chassis.y);
  `
  }`,
        )
        .replace(
          "#include <opaque_fragment>",
          `
  vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float angle=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
  vec2 coord=vec2(atan(r.z,r.x)*.15915494+.5,asin(clamp(r.y,-1.,1.))*.31831+.5);
  vec3 sceneryColor=texture2D(scenery,coord,1.).rgb;
  float shine=smoothstep(-.12,.055,r.y);
  vec3 reflected=mix(vec3(.018,.021,.025),sceneryColor,shine);
  ${
    glass
      ? `
    outgoingLight=vec3(.004,.009,.017)+reflected*(.25+angle*.44);
    outgoingLight*=.6+.4*smoothstep(0.,.83,r.y);
    outgoingLight+=vec3(.049,.063,.078)*smoothstep(.85,.99,r.y);
    outgoingLight*=.58+.42*smoothstep(.78,1.35,chassis.y);
  `
      : `
    outgoingLight+=reflected*(.095+angle*.39);
    outgoingLight+=vec3(.17,.17,.155)*smoothstep(.97,1.,r.y);
  `
  }
  #include <opaque_fragment>`,
        );
  };
  material.customProgramCacheKey = () =>
    glass ? "gp-glass" : "gp-lacquer-" + model + "-" + livery;
}
let shadeTexture;
function underbody(root) {
  if (!shadeTexture) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    function patch(x, y, w, h, alpha, blur) {
      ctx.filter = "blur(" + blur + "px)";
      ctx.fillStyle = "rgba(3,6,13," + alpha + ")";
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h / 2, w, h, w * 0.21);
      ctx.fill();
    }
    patch(128, 256, 148, 342, 0.68, 13);
    patch(128, 256, 147, 343, 0.91, 4);
    for (const x of [52, 204])
      for (const y of [149, 363]) patch(x, y, 28, 46, 0.99, 3);
    shadeTexture = new T.CanvasTexture(canvas);
  }
  const mat = new T.MeshBasicMaterial({
    map: shadeTexture,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -2,
  });
  part(root, new T.PlaneGeometry(3.3, 6.6), mat, 0, 0.033, 0).rotation.x =
    -Math.PI / 2;
}
function numberPlate(body, index, y) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 68;
  const g = c.getContext("2d");
  g.fillStyle = "#ffeed0";
  g.fillRect(0, 0, 256, 68);
  g.fillStyle = "#152138";
  g.fillRect(4, 4, 248, 60);
  g.font = "bold italic 44px Arial";
  g.fillStyle = "#fff6e1";
  g.textAlign = "center";
  g.fillText(
    ["MRL · 07", "KST · 24", "SKY · 16", "SOL · 81", "RDG · 44", "VTX · 03"][
      index
    ],
    128,
    50,
  );
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  part(
    body,
    new T.PlaneGeometry(0.5, 0.134),
    new T.MeshBasicMaterial({ map }),
    0,
    y,
    2.208,
  );
}

export function vehicle(index, shade, panorama, kit = [0, 0, 0, 0, 0]) {
  const root = new T.Group(),
    body = new T.Group(),
    wheels = [];
  root.add(body);
  const rally = index === 1,
    gt = index === 2,
    open = index === 3,
    truck = index === 4,
    proto = index === 5;
  const [alloy, stripe, aero, lights, extras] = kit;
  const wing = aero > 1 || (!aero && (gt || rally || proto));
  const mat = (color, roughness = 0.45, metalness = 0.12) =>
    new T.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      side: T.DoubleSide,
    });
  const enamel = new T.MeshPhysicalMaterial({
      color: paint[shade],
      roughness: 0.215,
      metalness: 0.34,
      clearcoat: 0.96,
      clearcoatRoughness: 0.088,
      side: T.DoubleSide,
    }),
    glass = mat(0x09161f, 0.095, 0.54),
    trim = mat(0x101621),
    tyre = mat(0x0e1014, 0.91),
    rim = mat([0xc4ccd5, 0x414652, 0xd88650, 0xffcd47][alloy], 0.2, 0.67),
    disc = mat(0x57646b, 0.5, 0.6);
  lacquer(enamel, panorama, false, index, stripe);
  lacquer(glass, panorama, true, index);
  const lip = mat(0x171c21, 0.26, 0.49),
    brass = mat(0xdf9033, 0.34, 0.45);
  const led = new T.MeshBasicMaterial({
      color: [0xeaffff, 0x34dbff, 0xffb117, 0xcf7cff][lights],
    }),
    red = new T.MeshBasicMaterial({ color: 0xff2538 });
  const b = (...a) => box(body, ...a);
  const hi = [1.29, 1.48, 1.145, 1.19, 1.72, 1.09][index],
    hood = [0.82, 0.92, 0.75, 0.78, 1.01, 0.72][index];
  const top = [0.96, 1.12, 0.82, 0.89, 1.14, 0.84][index];
  shell(body, enamel, [
    [-2.31, truck ? 0.895 : 0.71, 0.17, truck ? 0.905 : 0.509],
    [-2.21, 0.974, 0.125, truck ? 0.973 : 0.601],
    [-1.97, 1.02, 0.136, hood * 0.904],
    [-1.48, 1.074, 0.137, hood],
    [-1.26, 1.036, 0.16, hood + 0.015],
    [-0.85, 0.993, 0.16, hood],
    [-0.22, 0.978, 0.145, hood + 0.032],
    [0.51, 0.994, 0.15, hood + 0.05],
    [1.22, 1.086, 0.145, top],
    [1.55, 1.052, 0.15, top],
    [2.03, 0.99, 0.16, top - 0.04],
    [2.17, 0.9, 0.21, top - 0.1],
  ]);
  if (open) {
    // Deep black cockpit with two bucket seats, rollover hoops and a raked screen.
    b(trim, 0, 0.841, 0.05, 1.62, 0.102, 1.56, 0.05);
    for (const sign of [-1, 1]) {
      const x = sign * 0.397;
      b(lip, x, 0.981, 0.419, 0.627, 0.351, 0.204, 0.097).rotation.x = 0.16;
      b(trim, x, 1.17, 0.459, 0.37, 0.235, 0.172, 0.078);
      b(enamel, x, 1.169, 0.363, 0.29, 0.029, 0.012);
      part(
        body,
        new T.TorusGeometry(0.231, 0.039, 9, 24, Math.PI),
        rim,
        x,
        1.133,
        0.692,
      );
      for (const j of [-1, 1])
        rod(
          body,
          rim,
          V(x + j * 0.231, 0.88, 0.692),
          V(x + j * 0.231, 1.135, 0.692),
          0.039,
        );
      rod(
        body,
        trim,
        V(sign * 0.849, hood, -1.05),
        V(sign * 0.752, hi, -0.53),
        0.039,
      );
      b(enamel, sign * 0.89, 0.853, -0.005, 0.141, 0.138, 1.43, 0.059);
    }
    b(glass, 0, 1, -0.785, 1.56, 0.042, 0.666, 0.019).rotation.x = -0.65;
    rod(body, trim, V(-0.77, hi, -0.53), V(0.77, hi, -0.53), 0.032);
    part(
      body,
      new T.TorusGeometry(0.137, 0.018, 7, 20),
      trim,
      0.38,
      1.01,
      -0.339,
    ).rotation.x = -0.63;
  } else if (truck) {
    b(enamel, 0, 1.22, -0.147, 1.824, 0.885, 1.902, 0.195);
    b(glass, 0, 1.356, -0.199, 1.84, 0.53, 1.899, 0.172);
    b(enamel, 0, 1.643, -0.156, 1.796, 0.113, 1.837, 0.055);
    for (const x of [-0.88, 0.88]) {
      b(enamel, x, 1.35, -0.003, 0.101, 0.595, 0.107, 0.025);
      b(trim, x, 1.743, -0.151, 0.064, 0.084, 1.821, 0.028);
      b(enamel, x, 1.31, 0.655, 0.104, 0.611, 0.121, 0.05);
      b(trim, x, 1.12, 1.421, 0.127, 0.102, 1.23, 0.042);
      rod(body, lip, V(x, 1.502, 0.768), V(x, 1.161, 1.426), 0.063);
    }
    b(trim, 0, 1.126, 1.42, 1.69, 0.043, 1.25, 0.019);
    for (let k = -4; k <= 4; k++)
      b(lip, 0.169 * k, 1.16, 1.42, 0.059, 0.037, 1.14);
    b(trim, 0, 0.759, -2.321, 1.49, 0.288, 0.098, 0.049);
    for (const s of [-1, 1]) {
      rod(
        body,
        enamel,
        V(0.88 * s, 1.041, -1.129),
        V(0.83 * s, 1.627, -1.056),
        0.057,
      );
      b(trim, s * 0.777, 0.74, -2.329, 0.391, 0.248, 0.118, 0.059);
      b(led, s * 0.791, 0.812, -2.389, 0.293, 0.049, 0.023, 0.011);
      for (const x of [0.721, 0.859])
        rod(
          body,
          led,
          V(s * x, 0.713, -2.381),
          V(s * x, 0.713, -2.405),
          0.047,
          16,
        );
      b(lip, s * 0.935, 1.057, -0.139, 0.033, 0.03, 1.84);
      b(trim, s * 0.552, 0.449, -2.334, 0.228, 0.154, 0.059, 0.03);
    }
    for (let y of [0.263, 0.487])
      rod(body, lip, V(-0.913, y, -2.452), V(0.913, y, -2.452), 0.047, 10);
    for (let x of [-0.52, 0.52])
      rod(body, lip, V(x, 0.234, -2.479), V(x, 0.612, -2.479), 0.057, 10);
    for (let j = -4; j <= 4; j++)
      b(rim, j * 0.135, 0.759, -2.381, 0.026, 0.218, 0.021);
    b(trim, 0, 1.764, -0.939, 1.479, 0.126, 0.157, 0.047);
    for (let j = -5; j <= 5; j++)
      b(led, j * 0.124, 1.764, -1.022, 0.102, 0.068, 0.021);
  } else if (proto) {
    shell(body, glass, [
      [-1.19, 0.46, 0.65, 0.738],
      [-0.74, 0.66, 0.688, 0.973],
      [-0.27, 0.68, 0.7, hi],
      [0.131, 0.652, 0.7, hi],
      [0.697, 0.571, 0.695, 0.972],
      [1.354, 0.34, 0.71, 0.854],
    ]);
    b(lip, 0, 1.079, -0.018, 0.78, 0.043, 0.581, 0.021);
    b(enamel, 0, 0.952, 1.112, 0.076, 0.355, 1.61, 0.036).rotation.x = 0.066;
    for (const k of [-1, 1]) {
      b(
        enamel,
        k * 0.857,
        0.802,
        -1.282,
        0.349,
        0.143,
        0.961,
        0.071,
      ).rotation.x = -0.107;
      b(lip, k * 0.953, 0.588, 0.42, 0.319, 0.323, 1.13, 0.141).rotation.y =
        k * 0.181;
      b(enamel, k * 1.087, 0.253, 0.115, 0.197, 0.083, 1.94, 0.039);
      b(trim, k * 1.056, 0.25, -2.111, 0.045, 0.208, 0.482, 0.019);
      b(
        enamel,
        k * 1.044,
        0.351,
        -2.061,
        0.081,
        0.041,
        0.493,
        0.02,
      ).rotation.x = -0.2;
      b(enamel, k * 1.082, 0.71, 0.424, 0.072, 0.082, 1.033, 0.036).rotation.x =
        0.072;
      for (let j = 0; j < 5; j++)
        b(
          trim,
          k * 0.84,
          0.876 + j * 0.009,
          -1.472 + j * 0.08,
          0.222,
          0.026,
          0.034,
          0.01,
        );
    }
  } else {
    shell(body, glass, [
      [-1.185, 0.91, hood - 0.13, hood - 0.01],
      [-1.08, 0.948, hood - 0.15, hood + 0.058],
      [-0.28, 0.88, hood - 0.08, hi - 0.045],
      [-0.05, 0.875, hood - 0.07, hi],
      [0.45, 0.892, hood - 0.08, hi - 0.012],
      [rally ? 1.18 : 0.74, 0.91, hood - 0.1, hi - 0.056],
      [rally ? 1.65 : 1.43, 0.955, hood - 0.07, top + 0.055],
      [1.83, 0.89, hood - 0.09, top - 0.03],
    ]);
    b(
      gt ? trim : enamel,
      0,
      hi - 0.027,
      rally ? 0.5 : 0.21,
      1.3,
      0.064,
      rally ? 1.38 : 0.95,
      0.037,
    );
  }
  for (const s of [-1, 1]) {
    if (index < 3) {
      rod(
        body,
        enamel,
        V(0.876 * s, hood - 0.018, -0.861),
        V(s * 0.653, hi - 0.017, -0.18),
        0.043,
      );
      rod(
        body,
        enamel,
        V(0.939 * s, top - 0.056, 1.315),
        V(0.65 * s, hi - 0.055, rally ? 1.051 : 0.57),
        rally ? 0.108 : 0.077,
      );
      rod(
        body,
        trim,
        V(s * 0.884, hood, 0.39),
        V(s * 0.69, hi - 0.03, 0.35),
        0.046,
      );
    }
    if (truck) {
      b(lip, s * 1.066, 0.155, 0, 0.16, 0.108, 1.812, 0.034);
      b(red, s * 0.963, 0.809, 2.07, 0.093, 0.424, 0.074, 0.037);
    }
    if (extras === 1) {
      part(
        body,
        new T.TorusGeometry(0.064, 0.016, 9, 24),
        brass,
        s * 0.474,
        0.21,
        -2.414,
      );
      part(
        body,
        new T.TorusGeometry(0.06, 0.016, 9, 24),
        brass,
        s * 0.511,
        0.238,
        2.271,
      );
    } else if (extras === 2) {
      for (const x of [0.173, 0.436]) {
        rod(
          body,
          trim,
          V(s * x, 0.441, -2.31),
          V(s * x, 0.441, -2.492),
          0.113,
          24,
        );
        rod(
          body,
          led,
          V(s * x, 0.441, -2.492),
          V(s * x, 0.441, -2.501),
          0.087,
          24,
        );
      }
    } else if (extras === 3) {
      for (let j = 0; j < 3; j++)
        b(
          trim,
          s * (1.007 + j * 0.019),
          0.256 + 0.071 * j,
          -2.045,
          0.224,
          0.031,
          0.427,
          0.014,
        ).rotation.x = -0.22;
      b(trim, 1.044 * s, 0.328, 1.885, 0.17, 0.42, 0.101, 0.045).rotation.x =
        0.28;
    }
    b(trim, s * 0.985, truck ? 1.179 : 0.86, -0.57, 0.24, 0.047, 0.06);
    b(enamel, 1.095 * s, truck ? 1.2 : 0.9, -0.565, 0.21, 0.12, 0.19, 0.056);
    b(glass, 1.095 * s, truck ? 1.2 : 0.9, -0.465, 0.17, 0.079, 0.018, 0.009);
    b(trim, s * 1.002, 0.168, 0, 0.11, 0.12, 2.32, 0.04);
    b(trim, s * 1.002, hood - 0.09, 0.31, 0.023, 0.04, 0.205, 0.015);
    b(lip, s * 1.013, 0.174, 0, 0.083, 0.089, 1.98, 0.03);
    b(enamel, s * 1.035, 0.215, 0, 0.041, 0.045, 1.95, 0.02);
    for (let j = 0; j < 4; j++)
      b(
        lip,
        s * 1.024,
        0.4,
        0.77 + j * 0.039,
        0.047,
        0.209 - j * 0.021,
        0.019,
        0.009,
      ).rotation.x = 0.39;
    for (let k = 0; k < 3; k++)
      b(
        trim,
        s * (0.42 + k * 0.038),
        hood * 0.951,
        -1.48,
        0.021,
        0.018,
        0.39,
        0.009,
      ).rotation.y = s * 0.06;
    // Recessed light housings, running lights and air intakes.
    const lamp = b(trim, s * 0.688, 0.539, -2.224, 0.587, 0.16, 0.139, 0.059);
    lamp.rotation.y = -s * 0.27;
    for (let j = 0; j < 3; j++) {
      const x = 0.58 + j * 0.113;
      rod(
        body,
        rim,
        V(x * s, 0.55, -2.258),
        V(x * s, 0.55, -2.303 + (x - 0.68) * 0.25),
        0.049,
        14,
      );
      rod(
        body,
        led,
        V(x * s, 0.55, -2.291 + (x - 0.68) * 0.25),
        V(x * s, 0.55, -2.31 + (x - 0.68) * 0.25),
        0.033,
        14,
      );
    }
    rod(
      body,
      led,
      V(s * 0.434, 0.501, -2.371),
      V(s * 0.887, 0.504, -2.252),
      0.013,
    );
    rod(
      body,
      led,
      V(s * 0.887, 0.504, -2.252),
      V(s * 0.963, 0.606, -2.17),
      0.014,
    );
    b(trim, s * 0.754, 0.317, -2.215, 0.375, 0.222, 0.164, 0.061).rotation.y =
      -s * 0.18;
    for (let k = -1; k <= 1; k++)
      b(
        lip,
        s * 0.754,
        0.314 + k * 0.047,
        -2.304,
        0.3,
        0.019,
        0.03,
        0.008,
      ).rotation.y = -s * 0.18;
    b(led, s * 0.914, 0.32, -2.275, 0.017, 0.126, 0.018, 0.007);
    for (let j = 0; j < 5; j++)
      b(
        red,
        s * (0.563 + 0.072 * j),
        top - 0.263,
        2.221,
        0.031,
        0.065,
        0.019,
        0.008,
      ).rotation.z = -0.34 * s;
    b(red, s * 0.652, top - 0.236, 2.209, 0.491, 0.031, 0.038, 0.019);
    b(red, s * 0.783, top - 0.312, 2.206, 0.23, 0.023, 0.02, 0.01);
    rod(
      body,
      rim,
      V(0.708 * s, 0.287, 2.08),
      V(0.708 * s, 0.287, 2.237),
      0.088,
      18,
    );
    rod(
      body,
      trim,
      V(0.708 * s, 0.287, 2.21),
      V(0.708 * s, 0.287, 2.245),
      0.066,
      18,
    );
    if (wing) {
      b(trim, 0.63 * s, top + 0.057, 1.905, 0.057, 0.354, 0.106).rotation.x =
        0.29;
      b(enamel, s * 1.047, top + 0.24, 1.95, 0.048, 0.16, 0.38, 0.024);
    }
    for (const z of [-1.394, 1.382]) {
      const w = new T.Group();
      w.position.set(0.972 * s, 0.366, z);
      root.add(w);
      wheels.push(w);
      const circle = (material, r, depth, x) =>
        rod(
          w,
          material,
          V((x - depth / 2) * s, 0, 0),
          V((x + depth / 2) * s, 0, 0),
          r,
          32,
        );
      circle(tyre, 0.355, 0.264, 0);
      for (const x of [0.094, 0.048, 0.003, -0.041, -0.086])
        part(
          w,
          new T.TorusGeometry(0.343, 0.023, 6, 32),
          tyre,
          x * s,
          0,
          0,
        ).rotation.y = Math.PI / 2;
      part(
        w,
        new T.TorusGeometry(0.32, 0.042, 9, 40),
        tyre,
        0.101 * s,
        0,
        0,
      ).rotation.y = Math.PI / 2;
      part(
        w,
        new T.TorusGeometry(0.328, 0.005, 6, 40),
        trim,
        0.143 * s,
        0,
        0,
      ).rotation.y = Math.PI / 2;
      box(body, brass, 1.117 * s, 0.366, z - 0.152, 0.025, 0.219, 0.074, 0.017);

      circle(trim, 0.283, 0.035, 0.126);
      circle(disc, 0.211, 0.023, 0.144);
      part(
        w,
        new T.TorusGeometry(0.257, 0.015, 7, 32),
        rim,
        0.151 * s,
        0,
        0,
      ).rotation.y = Math.PI / 2;
      for (let j = 0; j < 24; j++) {
        let a = (j * Math.PI) / 12;
        box(
          w,
          lip,
          0.159 * s,
          Math.cos(a) * 0.188,
          Math.sin(a) * 0.188,
          0.008,
          0.014,
          0.014,
        );
      }
      for (let j = 0; j < 10; j++) {
        const a = (j * Math.PI) / 5;
        box(
          w,
          j % 2 ? rim : lip,
          0.177 * s,
          Math.cos(a) * 0.144,
          Math.sin(a) * 0.144,
          0.023,
          0.224,
          0.038,
        ).rotation.x = a + (j % 2 ? 0.246 : -0.23);
      }
      circle(trim, 0.079, 0.041, 0.161);
      circle(enamel, 0.045, 0.026, 0.179);
      for (let n = 0; n < 5; n++)
        box(
          w,
          rim,
          0.193 * s,
          0.057 * Math.cos(n * 1.257),
          0.057 * Math.sin(n * 1.257),
          0.012,
          0.015,
          0.015,
        );
      if (truck) {
        for (let k = 0; k < 30; k++) {
          const a = (k * Math.PI) / 15;
          box(
            w,
            tyre,
            0,
            0.36 * Math.cos(a),
            0.36 * Math.sin(a),
            0.259,
            0.021,
            0.047,
          ).rotation.x = a;
        }
        w.scale.set(1.1, 1.213, 1.213);
        w.position.y = 0.451;
      }
      batch(w);
      part(
        body,
        new T.TorusGeometry(
          truck ? 0.453 : 0.377,
          truck ? 0.047 : 0.019,
          7,
          32,
          Math.PI,
        ),
        trim,
        s * (truck ? 1.081 : 1.069),
        truck ? 0.376 : 0.366,
        z,
      ).rotation.y = (s * Math.PI) / 2;
    }
  }
  b(trim, 0, 0.315, -2.279, 1.138, 0.247, 0.161, 0.061);
  for (let j = -5; j <= 5; j++)
    b(disc, j * 0.084, 0.314, -2.363, 0.012, 0.174, 0.019);
  for (let j = 0; j < 4; j++)
    b(lip, 0, 0.243 + j * 0.046, -2.364, 1.02, 0.014, 0.018);
  b(lip, 0, 0.142, -2.17, 1.984, 0.078, 0.455, 0.039);
  b(trim, 0, 0.114, -2.17, 2.042, 0.04, 0.459, 0.02);
  b(enamel, 0, 0.173, -2.385, 1.74, 0.021, 0.021, 0.009);
  b(rim, 0, 0.501, -2.321, 0.119, 0.04, 0.021, 0.009);
  b(lip, 0, 0.502, -2.338, 0.069, 0.018, 0.012, 0.005);
  b(trim, 0, top - 0.254, 2.143, 1.889, 0.201, 0.113, 0.047);
  b(red, 0, top - 0.214, 2.202, 1.39, 0.022, 0.017);
  b(trim, 0, 0.265, 2.113, 1.909, 0.22, 0.207, 0.063);
  b(trim, 0, top - 0.443, 2.178, 0.528, 0.164, 0.039, 0.019);
  for (let j = -3; j <= 3; j++)
    b(trim, j * 0.15, 0.175, 2.116, 0.037, 0.152, 0.309);
  b(
    aero || wing ? trim : enamel,
    0,
    top + (wing ? 0.224 : aero === 1 ? 0.009 : -0.034),
    1.993,
    wing ? 2.13 : 1.886,
    0.064,
    0.302,
    0.029,
  ).rotation.x = -0.11;
  if (aero === 3) {
    b(enamel, 0, top + 0.362, 1.99, 2.123, 0.048, 0.205, 0.024);
    for (const s of [-1, 1])
      b(lip, 1.047 * s, top + 0.338, 1.99, 0.042, 0.121, 0.24, 0.02);
  }
  if (truck) body.position.y = 0.082;
  // Recessed vents, mesh openings, window seals and sill highlights.
  for (const s of [-1, 1]) {
    for (let k = 0; k < 6; k++)
      b(lip, s * (0.601 + 0.047 * k), 0.313, -2.313, 0.009, 0.14, 0.021);
    b(rim, 1.038 * s, 0.229, 0, 0.013, 0.01, 1.768);
    if (index < 3) {
      rod(
        body,
        lip,
        V(0.92 * s, hood + 0.041, -0.842),
        V(0.963 * s, top - 0.03, 1.193),
        0.013,
      );
      rod(
        body,
        trim,
        V(0.94 * s, hood + 0.06, 0.366),
        V(0.66 * s, hi - 0.032, 0.37),
        0.021,
      );
    }
  }
  batch(body);
  numberPlate(body, index, top - 0.443);
  underbody(root);
  root.traverse((o) => {
    if (o.isMesh && !o.material.transparent) o.receiveShadow = true;
  });
  const glow = lamps(body, top);
  return { root, body, wheels, red, glow };
}

let flare;
function lamps(parent, height) {
  if (!flare) {
    const c = document.createElement("canvas");
    c.width = c.height = 96;
    const ctx = c.getContext("2d"),
      g = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
    for (const [p, a] of [
      [0, 1],
      [0.12, 0.75],
      [0.34, 0.28],
      [0.7, 0.065],
      [1, 0],
    ])
      g.addColorStop(p, "rgba(255,255,255," + a + ")");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 96, 96);
    flare = new T.CanvasTexture(c);
  }
  const glow = (color, opacity) =>
    new T.SpriteMaterial({
      map: flare,
      color,
      opacity,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    });
  const front = glow(0xc7eaff, 0.54),
    rear = glow(0xff1608, 0.47),
    jet = glow(0x66eaff, 0);
  for (const side of [-1, 1]) {
    for (const [m, x, y, z, w, h] of [
      [front, 0.695, 0.543, -2.347, 1.39, 0.38],
      [rear, 0.697, height - 0.25, 2.25, 1.24, 0.42],
      [jet, 0.708, 0.286, 2.29, 0.83, 0.72],
    ]) {
      const sprite = new T.Sprite(m);
      sprite.position.set(x * side, y, z);
      sprite.scale.set(w, h, 1);
      parent.add(sprite);
    }
  }
  return (braking, boost) => {
    rear.opacity = braking ? 1 : 0.49;
    jet.opacity = boost > 0 ? 0.96 : 0;
  };
}
