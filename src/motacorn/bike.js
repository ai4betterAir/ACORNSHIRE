import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { bikes } from "./model.js";
export const V = (...a) => new T.Vector3(...a),
  PI = Math.PI;
export function group(parent, x = 0, y = 0, z = 0) {
  const o = new T.Group();
  o.lod = parent.lod || 0;
  parent.add(o);
  o.position.set(x, y, z);
  return o;
}
export function mesh(p, g, m, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(g, m);
  o.lod = p.lod || 0;
  p.add(o);
  o.position.set(x, y, z);
  return o;
}
export const metal = (color, metalness = 0.5, roughness = 0.32) =>
  new T.MeshStandardMaterial({
    color,
    metalness,
    roughness,
    side: T.DoubleSide,
  });
export const solid = (color) =>
  new T.MeshBasicMaterial({ color, side: T.DoubleSide });
export const box = (p, m, x, y, z, w, h, l) =>
  mesh(p, new T.BoxGeometry(w, h, l), m, x, y, z);
const oval = (p, m, x, y, z, w, h, l) => {
  let o = mesh(
    p,
    new T.SphereGeometry(
      1,
      w < 0.005 ? 5 : [22, 12, 5, 5][p.lod || 0],
      w < 0.005 ? 3 : [14, 8, 3, 3][p.lod || 0],
    ),
    m,
    x,
    y,
    z,
  );
  o.scale.set(w, h, l);
  return o;
};
export function rod(p, m, start, end, r, r2 = r, N = 12) {
  let a = V(...start),
    b = V(...end),
    dir = b.clone().sub(a),
    o = mesh(
      p,
      new T.CylinderGeometry(
        r2,
        r,
        dir.length(),
        Math.min(N, [32, 9, 4, 3][p.lod || 0]),
        1,
        p.lod >= 2 && r < 0.088,
      ),
      m,
      ...a.lerp(b, 0.5).toArray(),
    );
  o.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
  return o;
}
const hose = (p, m, r, ...pts) =>
  mesh(
    p,
    new T.TubeGeometry(
      new T.CatmullRomCurve3(pts.map((a) => V(...a))),
      [16, 10, 4, 3][p.lod || 0],
      r,
      [8, 6, 3, 3][p.lod || 0],
    ),
    m,
  );
const ring = (p, m, x, y, z, r, w, start = 0, len = PI * 2) => {
  let o = mesh(
    p,
    new T.TorusGeometry(
      r,
      w,
      [10, 7, 3, 3][p.lod || 0],
      [48, 32, 11, 9][p.lod || 0],
      len,
    ),
    m,
    x,
    y,
    z,
  );
  o.rotation.set(start, PI / 2, 0);
  return o;
};
// Compress rigid parts by material. Wheel hubs, forks and rider joints remain independent.
export function batch(p) {
  let sets = new Map();
  // Retain the source index buffers on articulated models. A fully duplicated
  // triangle list is particularly expensive on mobile GPUs.
  const indexed = p.children.every((o) => !o.isMesh || o.geometry.index);

  for (let o of [...p.children]) {
    if (!o.isMesh) continue;
    if (p.lod >= 2) {
      // Drop fasteners smaller than a screen pixel, retaining painted stripes.
      const geo = o.geometry,
        par = geo.parameters || {};
      const threshold = p.lod === 3 ? 0.014 : 0.012;
      const tiny =
        (geo.type === "SphereGeometry" &&
          Math.max(o.scale.x, o.scale.y, o.scale.z) < 0.041) ||
        (geo.type === "TubeGeometry" && par.radius < threshold) ||
        (geo.type === "CylinderGeometry" &&
          Math.max(par.radiusTop, par.radiusBottom) < threshold) ||
        (geo.type === "TorusGeometry" && par.radius < 0.15) ||
        (geo.type === "BoxGeometry" &&
          Math.max(par.width, par.height, par.depth) < 0.064);
      if (tiny) {
        p.remove(o);
        geo.dispose();
        continue;
      }
    }
    o.updateMatrix();
    const g =
      !indexed && o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
    if (!o.material.map) g.deleteAttribute("uv");
    if (!sets.has(o.material)) sets.set(o.material, []);
    sets.get(o.material).push(g.applyMatrix4(o.matrix));
    p.remove(o);
  }
  for (let [m, gs] of sets) mesh(p, mergeGeometries(gs), m);
}
// Loft across sections [longitudinal station, underside, crown, half width].
function shell(p, m, rows, power = 0.73) {
  const points = [],
    index = [],
    n = [32, 22, 10, 8][p.lod || 0];
  const path = (a) => new T.CatmullRomCurve3(a, false, "catmullrom", 0.34);
  const curve = path(rows.map(([z, y, h]) => V(z, y, h))),
    width = path(rows.map((r) => V(r[3], 0, 0)));
  const f = (x) => Math.sign(x) * Math.abs(x) ** power;
  const steps = (rows.length - 1) * [5, 3, 1, 1][p.lod || 0];
  for (let i = 0; i <= steps; i++) {
    let { x: z, y, z: h } = curve.getPoint(i / steps),
      w = width.getPoint(i / steps).x;
    for (let j = 0; j < n; j++) {
      let a = (j * 2 * PI) / n;
      points.push(
        w * f(Math.cos(a)),
        (h + y) / 2 + (h - y) * 0.5 * f(Math.sin(a)),
        z,
      );
      if (i) {
        let a = (i - 1) * n + j,
          b = (i - 1) * n + ((j + 1) % n);
        index.push(a, b, a + n, b, b + n, a + n);
      }
    }
  }
  let g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  mesh(p, g, m);
}
function stripe(p, m, s, pts) {
  let g = new T.BufferGeometry().setFromPoints(
    pts.map(([x, y, z]) => V(s * x, y, z)),
  );
  let idx = [];
  for (let i = 2; i < pts.length; i++)
    idx.push(i % 2 ? i - 1 : i - 2, i % 2 ? i - 2 : i - 1, i);
  g.setIndex(idx);
  g.computeVertexNormals();
  mesh(p, g, m);
}
// Mesh-local grain, filtered as the projected texel size decreases.
function finish(m, kind) {
  m.customProgramCacheKey = () => "moto-finish-" + kind;
  m.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying vec3 materialPoint;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nmaterialPoint=position;",
      );
    shader.fragmentShader =
      "varying vec3 materialPoint;\n" +
      shader.fragmentShader.replace(
        "#include <roughnessmap_fragment>",
        `
 #include <roughnessmap_fragment>
 vec2 fibre=vec2(materialPoint.z+.4*materialPoint.y,materialPoint.x+.73*materialPoint.y)*240.;
 float atten=1.-smoothstep(.4,2.,length(fwidth(fibre)));
 float grain=fract(sin(dot(floor(fibre),vec2(74.71,19.43)))*4324.17)-.5;
 float mark=${kind === 0 ? "sin(fibre.x*2.7)*.45+grain*.38" : kind === 1 ? "sin(fibre.x*1.7)*sin(fibre.y*1.7)*.5" : "grain"};
 roughnessFactor=clamp(roughnessFactor+mark*atten*.27,.11,.98);
 diffuseColor.rgb*=1.+mark*atten*.38;
 `,
      );
  };
}
export function motorcycle(
  id,
  kit = {},
  withRider = true,
  detail = true,
  lod = 0,
) {
  const b = bikes[id],
    root = Object.assign(new T.Group(), { lod }),
    lean = group(root),
    body = group(lean),
    wheelbase = b.base / 2;
  const enamel =
      kit.part === 32
        ? 0x07423e
        : kit.part === 9
          ? 0x146451
          : kit.part === 20
            ? 0xb92d1a
            : kit.paint || b.paint,
    paint = detail
      ? new T.MeshPhysicalMaterial({
          color: enamel,
          metalness: 0.56,
          roughness: 0.265,
          clearcoat: 0.92,
          clearcoatRoughness: 0.16,
          side: T.DoubleSide,
        })
      : metal(enamel, 0.52, 0.24),
    trim = metal(
      kit.part === 25
        ? 0xdbeaf4
        : [20, 32].includes(kit.part)
          ? 0xf9bc5b
          : kit.part === 3
            ? "#d76d47"
            : b.accent,
      0.32,
      0.24,
    ),
    black = metal(0x14181c, 0.25, 0.45),
    rubber = metal(0x161619, 0.03, 0.72),
    alloy = metal(0xa5acb0, 0.8, 0.24),
    steel = metal(0x454951, 0.81, 0.29),
    gold = metal(0xd59b36, 0.72, 0.23),
    rim =
      kit.part === 6
        ? black
        : metal(
            kit.part === 27
              ? 0xf1b433
              : kit.part === 19
                ? 0xba6e28
                : kit.rim || (id === 8 ? 0xa66b3c : 0x34363c),
            0.74,
            0.26,
          ),
    screen = metal(0x101923, 0.65, 0.105),
    lamp = solid(0xff2921),
    seat = metal(0x222328, 0.05, 0.7);
  // Paint wear follows the mesh. Local coordinates keep it on the panel as the rider leans.
  const wear = { value: new T.Vector4() };
  paint.onBeforeCompile = (shader) => {
    shader.uniforms.abrasion = wear;
    shader.vertexShader =
      "varying vec3 panelCoord;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\npanelCoord=position;",
      );
    shader.fragmentShader =
      "varying vec3 panelCoord; uniform vec4 abrasion;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
 #include <color_fragment>
 vec3 pt=panelCoord;
 float side=pt.x<0.?abrasion.x:abrasion.y;
 float edge=smoothstep(.105,.175,abs(pt.x))*(1.-smoothstep(.26,.5,abs(pt.z+.34)));
 float amt=max(edge*side,max(abrasion.z*smoothstep(.55,.82,-pt.z),abrasion.w*smoothstep(.34,.7,pt.z)));
 float groove=pt.y+.29*pt.z;
 float grit=fract(sin(dot(floor(vec2(groove*470.,pt.z*190.)),vec2(12.98,44.31)))*44123.);
 float fleck=step(.77,grit)*step(.4,fract(groove*28.));
 float crack=1.-smoothstep(.001,.003,abs(pt.z+.32+.13*(pt.y-.65)+.006*sin(pt.y*95.)+.015*cos(pt.y*52.)));
 float leading=1.-smoothstep(.018,.078,abs(groove-.55+.012*sin(17.*pt.z)));
 float trailing=1.-smoothstep(.01,.043,abs(groove-.33-.014*cos(22.*pt.z)));
 float rub=smoothstep(.05,.78,amt)*(.24+.42*fleck+.34*grit)*(.11+.76*leading+.67*trailing+.49*max(abrasion.z,abrasion.w));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.57,.51),rub);
 diffuseColor.rgb*=1.-.88*crack*smoothstep(.35,.8,amt);
 `,
      );
  };
  const exposed = [1, 4, 5, 9].includes(id),
    handle = id === 9 ? 1.074 : id === 11 ? 0.888 : exposed ? 0.986 : 0.917,
    pegDrop = id === 7 ? 0.028 : 0,
    short = id === 11 || id === 9 || id === 6 || id === 0 || id === 3;
  let wheels = [];
  const bars = group(body, 0, 0, -0.435),
    lowerFork = group(lean),
    swing = group(lean),
    steerHead = group(lean, 0, 0, -wheelbase);
  steerHead.add(lowerFork);
  lowerFork.position.z = wheelbase;
  const grips = group(bars, 0, 0, 0.435);

  for (let s of [-1, 1]) {
    const rear = s === 1,
      z = s * wheelbase,
      w = group(lean, 0, 0.306, z);
    wheels.push(w);
    const half = (rear ? b.rear : b.front) / 2000;
    // Rounded rubber shoulder, 17-inch rim, a hollow hub and individual Y spokes.
    let tyre = mesh(
      w,
      new T.TorusGeometry(
        0.259,
        0.047,
        [16, 12, 8, 6][lod],
        [60, 40, 26, 22][lod],
      ),
      rubber,
    );
    // Sport radial shoulders. Leave a slick centre strip on the race compound.
    if (detail) {
      const compound = rubber.clone();
      compound.onBeforeCompile = (shader) => {
        shader.vertexShader =
          "varying vec3 tread;\n" +
          shader.vertexShader.replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\ntread=position;",
          );
        shader.fragmentShader =
          "varying vec3 tread;\n" +
          shader.fragmentShader.replace(
            "#include <color_fragment>",
            `
        #include <color_fragment>
        float radius=length(tread.yz);
        float shoulder=abs(tread.x)/${half.toFixed(4)};
        float groove=atan(tread.z,tread.y)*4.4563384+0.82*shoulder+0.35*step(0.,tread.x);
        float aa=min(.49,fwidth(groove));
        float cut=1.-smoothstep(.033,.064+aa,abs(fract(groove)-.5));
        float pattern=cut*smoothstep(.14,.24,shoulder)*smoothstep(.266,.28,radius)*(1.-smoothstep(.14,.45,aa));
        diffuseColor.rgb*=1.-pattern*.86;
        diffuseColor.rgb*=1.+.34*smoothstep(.299,.306,radius);
        `,
          );
      };
      tyre.material = compound;
    }
    tyre.rotation.y = PI / 2;
    tyre.scale.z = half / 0.047;
    for (let sign of [-1, 1]) {
      const side = sign * half * 0.76;
      ring(w, rim, side, 0, 0, 0.215, 0.011);
      if (lod < 2 || [1, 12].includes(kit.part) || id === 3 || id === 6)
        ring(
          w,
          kit.part === 12 ? solid(0x83dcff) : kit.part === 1 ? gold : trim,
          side + sign * 0.009,
          0,
          0,
          0.219,
          0.0035,
        );
      if (detail) ring(w, rubber, sign * half * 0.946, 0, 0, 0.269, 0.0025);
      if (sign === 1 && (rear || id === 0 || id === 9)) continue;
      let radius = rear ? 0.117 : 0.155,
        offset = sign * (rear ? 0.096 : 0.061);
      ring(w, alloy, offset, 0, 0, radius - 0.016, 0.016).scale.z = 0.18;
      ring(w, steel, offset, 0, 0, radius - 0.039, 0.01);
      for (let n = 0; n < 6; n++) {
        let a = (n * PI) / 3;
        rod(
          w,
          steel,
          [offset, 0, 0],
          [
            offset,
            Math.cos(a) * (radius - 0.03),
            Math.sin(a) * (radius - 0.03),
          ],
          0.011,
        );
        if (detail)
          for (let j = 0; j < 6; j++) {
            let t = a + (j * PI) / 18;
            oval(
              w,
              black,
              offset + sign * 0.003,
              Math.cos(t) * (radius - 0.014),
              Math.sin(t) * (radius - 0.014),
              0.0016,
              0.003,
              0.003,
            );
          }
      }
    }
    for (let k = 0; k < 5 + (id % 3); k++) {
      let a = (k * 2 * PI) / (5 + (id % 3)),
        vertex = [0, 0.13 * Math.cos(a), 0.13 * Math.sin(a)];
      rod(w, rim, [0, 0, 0], vertex, 0.021, 0.014);
      if (lod >= 2)
        rod(
          w,
          rim,
          vertex,
          [0, 0.212 * Math.cos(a), 0.212 * Math.sin(a)],
          0.014,
        );
      else
        for (let h of [-1, 1])
          rod(
            w,
            rim,
            vertex,
            [0, 0.212 * Math.cos(a + h * 0.21), 0.212 * Math.sin(a + h * 0.21)],
            0.014,
            0.01,
          );
    }
    rod(w, alloy, [-0.115, 0, 0], [0.115, 0, 0], 0.029);
    if (detail) {
      if (rear) {
        ring(w, gold, -0.12, 0, 0, 0.094, 0.007).scale.z = 0.37;
        for (let i = 0; i < 32; i++) {
          const a = (i * PI) / 16;
          box(
            w,
            steel,
            -0.119,
            0.101 * Math.cos(a),
            0.101 * Math.sin(a),
            0.009,
            0.012,
            0.008,
          ).rotation.x = a;
        }
      }
      for (const side of [-1, 1]) {
        for (let i = 0; i < 6; i++) {
          const a = (i * PI) / 3,
            r = rear ? 0.066 : 0.089;
          rod(
            w,
            gold,
            [side * 0.065, r * Math.sin(a), r * Math.cos(a)],
            [side * (rear ? 0.099 : 0.069), r * Math.sin(a), r * Math.cos(a)],
            0.006,
            0.006,
            6,
          );
        }
      }
    }
    batch(w);
  }
  for (let s of [-1, 1]) {
    const x = s * 0.116;
    rod(swing, alloy, [x, 0.3, wheelbase], [x, 0.444, 0.115], 0.035, 0.067, 6);
    rod(
      swing,
      steel,
      [x, 0.319, wheelbase],
      [x, 0.442, 0.117],
      0.014,
      0.039,
      6,
    );
    rod(lowerFork, alloy, [x, 0.306, -wheelbase], [x, 0.75, -0.53], 0.019);
    rod(body, gold, [x, 0.55, -wheelbase + 0.095], [x, 0.961, -0.428], 0.028);
    rod(
      lowerFork,
      black,
      [x, 0.31, -wheelbase],
      [x, 0.415, -wheelbase + 0.036],
      0.033,
    );
    oval(
      lowerFork,
      id === 11 ? trim : gold,
      s * 0.075,
      0.342,
      -wheelbase + 0.133,
      0.023,
      0.065,
      0.032,
    );
    hose(
      body,
      black,
      0.008,
      [x, 0.38, -wheelbase + 0.15],
      [x * 1.3, 0.53, -0.61],
      [x, 0.766, -0.439],
      [s * 0.265, handle, -0.396],
    );
    const frame = id === 4 ? trim : steel;
    rod(
      body,
      frame,
      [s * 0.155, 0.45, 0.15],
      [s * 0.128, 0.836, -0.398],
      0.041,
      0.055,
      6,
    );
    rod(body, frame, [s * 0.155, 0.452, 0.15], [s * 0.125, 0.78, 0.548], 0.025);
    rod(
      body,
      frame,
      [s * 0.125, 0.78, 0.548],
      [s * 0.138, 0.68, -0.096],
      0.018,
    );
    if (id === 4)
      for (let j = 0; j < 3; j++)
        rod(
          body,
          trim,
          [s * 0.18, 0.48 + j * 0.082, 0.115 - j * 0.17],
          [s * 0.18, 0.66, 0.13 - j * 0.13],
          0.015,
        );
    rod(body, alloy, [s * 0.167, 0.407, 0.11], [s * 0.171, 0.49, 0.257], 0.016);
    rod(
      body,
      steel,
      [s * 0.16, 0.414, 0.175],
      [s * 0.275, 0.414, 0.175],
      0.014,
    );
    oval(body, black, s * 0.159, 0.412, 0, 0.047, 0.119, 0.13);
    ring(body, steel, s * 0.2, 0.412, 0, 0.078, 0.008);
    rod(
      grips,
      black,
      [s * 0.07, 0.918, -0.46],
      [s * 0.25, handle, -0.354],
      0.016,
    );
    rod(
      grips,
      rubber,
      [s * 0.224, handle, -0.37],
      [s * 0.343, handle, -0.343],
      0.021,
    );
    rod(
      grips,
      alloy,
      [s * 0.216, handle, -0.408],
      [s * 0.343, handle - 0.01, -0.411],
      0.006,
    );
    if ([7, 11].includes(kit.part))
      oval(
        body,
        kit.part === 11 ? metal(0xc76d42) : trim,
        s * 0.189,
        0.477 - pegDrop,
        0.238,
        0.015,
        0.064,
        0.053,
      );
  }
  rod(
    lowerFork,
    steel,
    [-0.103, 0.306, -wheelbase],
    [0.103, 0.306, -wheelbase],
    0.018,
  );
  rod(
    swing,
    steel,
    [-0.107, 0.306, wheelbase],
    [0.107, 0.306, wheelbase],
    0.019,
  );
  ring(swing, steel, -0.115, 0.306, wheelbase, 0.102, 0.008);
  for (let h of [-1, 1])
    rod(
      swing,
      black,
      [-0.115, 0.306 + 0.1 * h, wheelbase],
      [-0.115, 0.423 + h * 0.045, 0.08],
      0.007,
    );
  box(body, steel, 0, 0.492, -0.06, 0.302, 0.35, 0.39);
  for (let i = 0; i < 9; i++)
    box(body, alloy, 0, 0.468 + i * 0.022, -0.19, 0.33, 0.009, 0.182);
  for (let j = 0; j < b.cyl; j++) {
    let x = (j - (b.cyl - 1) / 2) * 0.058;
    hose(
      body,
      alloy,
      0.024,
      [x, 0.534, -0.28],
      [x, 0.38, -0.399],
      [x, 0.21, -0.28],
      [x, 0.18, 0.049],
      [0.14, 0.24, 0.21],
    );
  }
  for (let s of [-1, 1]) {
    rod(
      body,
      black,
      [s * 0.108, 0.48, 0.152],
      [s * 0.097, 0.743, 0.435],
      0.051,
    );
    rod(
      body,
      steel,
      [s * 0.11, 0.465, 0.136],
      [s * 0.132, 0.747, 0.281],
      0.025,
    );
    if (lod < 2)
      for (let i = 0; i < 7; i++)
        ring(
          body,
          gold,
          s * 0.125,
          0.536 + i * 0.021,
          0.195 + i * 0.012,
          0.031,
          0.006,
        ).rotation.set(1.1, 0, 0);
  }
  const can = (y, z) => {
    rod(body, steel, [0.19, y, 0.12], [0.215, y + 0.108, z], 0.038, 0.064);
    rod(
      body,
      alloy,
      [0.193, y + 0.012, 0.17],
      [0.214, y + 0.1, z - 0.031],
      0.046,
      0.066,
    );
    rod(
      body,
      black,
      [0.215, y + 0.105, z],
      [0.217, y + 0.11, z + 0.012],
      0.047,
    );
  };
  if (id !== 11)
    can(
      id === 10 ? 0.199 : id === 3 || id === 6 ? 0.405 : 0.249,
      id === 5 ? 0.42 : 0.565,
    );
  if (id === 2 || id === 8) {
    rod(body, steel, [-0.134, 0.2, -0.056], [-0.22, 0.32, 0.396], 0.026, 0.064);
    rod(
      body,
      alloy,
      [-0.143, 0.211, -0.032],
      [-0.22, 0.31, 0.374],
      0.03,
      0.054,
    );
    rod(body, black, [-0.22, 0.32, 0.39], [-0.225, 0.325, 0.402], 0.042);
    for (let j = 0; j < 4; j++)
      rod(
        body,
        gold,
        [-0.158 - j * 0.014, 0.235 + j * 0.019, 0.054 + j * 0.07],
        [-0.16 - j * 0.014, 0.237 + j * 0.019, 0.058 + j * 0.07],
        0.041 + j * 0.004,
      );
  }
  if (id === 4) can(0.406, 0.633);
  shell(
    id === 9 ? body : lowerFork,
    paint,
    [
      [
        id === 9 ? -0.972 : -0.956,
        id === 9 ? 0.728 : 0.51,
        id === 9 ? 0.756 : 0.529,
        0.015,
      ],
      [-0.838, id === 9 ? 0.741 : 0.594, id === 9 ? 0.784 : 0.647, 0.072],
      [-wheelbase, id === 9 ? 0.727 : 0.617, id === 9 ? 0.768 : 0.661, 0.084],
      [-0.52, 0.52, 0.591, 0.088],
      [-0.463, 0.436, 0.49, 0.072],
    ],
    0.9,
  );
  // Pressed tank, sculpted seat, tail cowl and central ram-air inlet.
  shell(
    body,
    paint,
    [
      [-0.421, 0.67, 0.84, 0.047],
      [-0.307, 0.602, 0.971, 0.189],
      [-0.095, 0.674, 1.025, 0.215],
      [0.066, 0.656, 0.918, 0.166],
      [0.146, 0.754, 0.807, 0.1],
    ],
    0.81,
  );
  oval(body, steel, 0, 1.022, -0.132, 0.063, 0.007, 0.063);
  shell(body, seat, [
    [0.024, 0.765, 0.808, 0.069],
    [0.14, 0.758, 0.808, 0.154],
    [0.317, 0.774, id === 9 ? 0.875 : 0.826, id === 9 ? 0.111 : 0.164],
    [0.48, 0.821, 0.907, 0.131],
    [0.59, 0.89, 0.91, 0.045],
  ]);
  const tail = short ? 0.794 : exposed ? 0.839 : 0.902;
  shell(body, paint, [
    [0.165, 0.714, 0.764, 0.037],
    [0.362, 0.718, 0.811, 0.153],
    [0.541, 0.774, 0.939, 0.169],
    [tail - 0.1, 0.876, 0.979, 0.131],
    [tail, 0.933, 0.961, 0.017],
  ]);
  shell(body, black, [
    [0.32, 0.699, 0.732, 0.061],
    [0.54, 0.743, 0.807, 0.158],
    [tail - 0.044, 0.879, 0.944, 0.111],
    [tail, 0.926, 0.951, 0.024],
  ]);
  oval(body, lamp, 0, 0.903, tail - 0.026, 0.119, 0.019, 0.034);
  if (kit.part === 2) oval(body, trim, 0, 1.016, -0.05, 0.061, 0.015, 0.126);
  if (!exposed) {
    shell(body, paint, [
      [-0.924, 0.789, 0.813, 0.097],
      [-0.815, 0.729, 0.89, 0.198],
      [-0.609, 0.674, 0.95, 0.26],
      [-0.454, 0.596, 0.939, 0.253],
      [-0.285, 0.52, 0.854, 0.213],
      [-0.134, 0.603, 0.755, 0.153],
    ]);
    shell(
      body,
      id === 7
        ? new T.MeshPhysicalMaterial({
            color: 0x86b1bc,
            roughness: 0.1,
            opacity: 0.51,
            transparent: true,
            side: T.DoubleSide,
            depthWrite: false,
          })
        : screen,
      [
        [-0.824, 0.873, 0.899, 0.094],
        [-0.731, 0.853, 0.974, 0.154],
        [-0.554, 0.892, 1.069, 0.167],
        [-0.431, 0.943, id === 7 ? 1.159 : 1.093, 0.153],
        [-0.413, id === 7 ? 1.155 : 1.083, id === 7 ? 1.171 : 1.092, 0.141],
      ],
      0.86,
    );
    const running = solid(0xd1f7ff);
    shell(
      body,
      black,
      [
        [-0.936, 0.784, 0.814, 0.063],
        [-0.91, 0.77, 0.822, 0.084],
        [-0.852, 0.742, 0.812, 0.102],
      ],
      0.43,
    );
    for (let side of [-1, 1]) {
      hose(
        body,
        black,
        0.006,
        [side * 0.151, 0.961, -0.645],
        [side * 0.167, 1.004, -0.534],
        [side * 0.14, id === 7 ? 1.152 : 1.081, -0.417],
      );
      stripe(body, black, side, [
        [0.064, 0.83, -0.927],
        [0.076, 0.772, -0.925],
        [0.138, 0.855, -0.891],
        [0.155, 0.766, -0.887],
        [0.203, 0.858, -0.811],
        [0.216, 0.781, -0.811],
        [0.236, 0.848, -0.739],
        [0.236, 0.816, -0.739],
        [0.25, 0.873, -0.657],
        [0.25, 0.859, -0.657],
      ]);
      hose(
        body,
        running,
        0.006,
        [side * 0.078, 0.797, -0.932],
        [side * 0.145, 0.801, -0.897],
        [side * 0.212, 0.822, -0.818],
        [side * 0.239, 0.841, -0.736],
      );
      hose(
        body,
        trim,
        0.007,
        [side * 0.071, 0.838, -0.914],
        [side * 0.14, 0.869, -0.882],
        [side * 0.202, 0.88, -0.8],
        [side * 0.248, 0.904, -0.657],
      );
      stripe(body, trim, side, [
        [0.249, 0.806, -0.698],
        [0.25, 0.781, -0.697],
        [0.269, 0.865, -0.588],
        [0.267, 0.76, -0.587],
        [0.27, 0.793, -0.477],
        [0.266, 0.749, -0.478],
        [0.241, 0.718, -0.389],
        [0.241, 0.708, -0.389],
      ]);
      for (let j = 0; j < 3; j++)
        rod(
          body,
          steel,
          [side * (0.014 + j * 0.019), 0.784, -0.936],
          [side * (0.014 + j * 0.019), 0.814, -0.936],
          0.002,
        );
    }
    shell(body, paint, [
      [-0.429, 0.364, 0.717, 0.181],
      [-0.359, 0.206, 0.777, 0.243],
      [-0.205, 0.153, 0.756, 0.247],
      [-0.059, 0.156, 0.593, 0.182],
      [0.137, 0.17, 0.205, 0.134],
    ]);
    for (let s of [-1, 1]) {
      stripe(body, trim, s, [
        [0.205, 0.846, -0.818],
        [0.205, 0.832, -0.818],
        [0.267, 0.788, -0.6],
        [0.267, 0.75, -0.6],
        [0.259, 0.726, -0.425],
        [0.259, 0.674, -0.425],
        [0.258, 0.72, -0.24],
        [0.258, 0.676, -0.24],
        [0.221, 0.75, -0.07],
        [0.221, 0.739, -0.07],
      ]);
      stripe(body, paint, s, [
        [0.246, 0.66, -0.396],
        [0.227, 0.334, -0.396],
        [0.256, 0.698, -0.306],
        [0.245, 0.209, -0.306],
        [0.253, 0.647, -0.176],
        [0.228, 0.163, -0.176],
        [0.214, 0.522, -0.092],
        [0.208, 0.166, -0.092],
        [0.195, 0.273, 0.038],
        [0.182, 0.172, 0.038],
      ]);
      stripe(body, black, s, [
        [0.257, 0.622, -0.353],
        [0.257, 0.612, -0.353],
        [0.263, 0.643, -0.298],
        [0.263, 0.408, -0.298],
        [0.259, 0.657, -0.211],
        [0.259, 0.574, -0.211],
        [0.247, 0.663, -0.138],
        [0.247, 0.644, -0.138],
      ]);
      stripe(body, black, s, [
        [0.245, 0.251, -0.326],
        [0.245, 0.221, -0.326],
        [0.254, 0.244, -0.214],
        [0.253, 0.157, -0.214],
        [0.218, 0.23, -0.074],
        [0.217, 0.158, -0.074],
        [0.19, 0.205, 0.15],
        [0.184, 0.164, 0.15],
      ]);
      stripe(body, trim, s, [
        [0.252, 0.265, -0.306],
        [0.252, 0.253, -0.306],
        [0.253, 0.275, -0.214],
        [0.253, 0.245, -0.214],
        [0.222, 0.235, -0.074],
        [0.221, 0.224, -0.074],
        [0.192, 0.212, 0.08],
        [0.191, 0.208, 0.08],
      ]);
      for (let n = 0; n < 3; n++)
        rod(
          body,
          steel,
          [s * 0.265, 0.477 + n * 0.051, -0.299],
          [s * 0.265, 0.514 + n * 0.039, -0.258],
          0.005,
        );
      for (let [x, y, z] of [
        [0.267, 0.73, -0.55],
        [0.259, 0.654, -0.349],
        [0.256, 0.295, -0.26],
        [0.216, 0.232, -0.07],
      ])
        oval(body, alloy, s * x, y, z, 0.005, 0.007, 0.007);
      for (let j = 0; j < 6; j++) {
        let a = (j * PI) / 3;
        oval(
          body,
          alloy,
          s * 0.208,
          0.412 + 0.061 * Math.sin(a),
          0.061 * Math.cos(a),
          0.006,
          0.007,
          0.007,
        );
      }
      rod(
        body,
        alloy,
        [s * 0.169, 0.499, 0.09],
        [s * 0.185, 0.43, 0.169],
        0.011,
      );
      rod(
        body,
        steel,
        [s * 0.201, 0.406, 0.208],
        [s * 0.191, 0.52, 0.273],
        0.013,
      );
    }
  } else if (id === 9) {
    shell(body, trim, [
      [-0.4, 0.323, 0.356, 0.091],
      [-0.213, 0.18, 0.295, 0.196],
      [0.102, 0.19, 0.251, 0.149],
    ]);
    for (let side of [-1, 1]) {
      stripe(body, paint, side, [
        [0.201, 0.826, -0.457],
        [0.197, 0.701, -0.457],
        [0.221, 0.91, -0.285],
        [0.214, 0.568, -0.285],
        [0.224, 0.935, -0.124],
        [0.221, 0.731, -0.124],
        [0.165, 0.844, 0.012],
        [0.165, 0.781, 0.012],
      ]);
      stripe(body, trim, side, [
        [0.212, 0.785, -0.451],
        [0.207, 0.734, -0.451],
        [0.233, 0.837, -0.286],
        [0.229, 0.712, -0.286],
        [0.23, 0.791, -0.125],
        [0.23, 0.773, -0.125],
      ]);
    }
  } else {
    shell(body, paint, [
      [-0.733, 0.689, 0.732, 0.067],
      [-0.633, 0.664, 0.863, 0.177],
      [-0.484, 0.678, 0.927, 0.17],
      [-0.419, 0.78, 0.89, 0.107],
    ]);
    box(body, screen, 0, 0.77, -0.707, 0.225, 0.092, 0.062);
    shell(body, trim, [
      [-0.387, 0.25, 0.364, 0.125],
      [-0.237, 0.14, 0.298, 0.209],
      [0.121, 0.183, 0.207, 0.153],
    ]);
    for (let s of [-1, 1])
      oval(body, trim, s * 0.187, 0.719, -0.27, 0.042, 0.11, 0.15);
  }
  for (let s of [-1, 1])
    stripe(body, trim, s, [
      [0.164, 0.76, 0.362],
      [0.164, 0.747, 0.362],
      [0.177, 0.841, 0.542],
      [0.177, 0.799, 0.542],
      [0.138, 0.946, tail - 0.1],
      [0.138, 0.909, tail - 0.1],
      [0.059, 0.953, tail - 0.019],
      [0.059, 0.944, tail - 0.019],
    ]);
  // Separate radiator fins, carbon lower panels, chain links, foot controls and alloy fasteners.
  const carbon = metal(0x20272c, 0.54, 0.36),
    slate = metal(
      id === 6 ? 0x22246f : id === 7 ? 0x344652 : 0x161d23,
      0.52,
      0.28,
    );
  if (detail) {
    for (let j = 0; j < 12; j++) {
      const z = 0.124 + j * 0.049;
      rod(
        body,
        steel,
        [-0.121, 0.462 - j * 0.004, z],
        [-0.121, 0.462 - j * 0.004, z + 0.035],
        0.009,
      );
      rod(
        body,
        alloy,
        [-0.127, 0.463 - j * 0.004, z],
        [-0.113, 0.463 - j * 0.004, z],
        0.005,
      );
    }
    for (let j = 0; j < 12; j++)
      box(body, steel, 0, 0.43 + j * 0.016, -0.407, 0.284, 0.009, 0.018);
    for (let i = 0; i < 18; i++) {
      let a = (Math.PI * i) / 9;
      rod(
        body,
        alloy,
        [-0.119, 0.306 + 0.084 * Math.sin(a), wheelbase + 0.084 * Math.cos(a)],
        [-0.125, 0.306 + 0.084 * Math.sin(a), wheelbase + 0.084 * Math.cos(a)],
        0.006,
      );
    }
  }
  for (let side of [-1, 1]) {
    let l = side;
    // A narrow light strip along the swept tail.
    hose(
      body,
      lamp,
      0.009,
      [l * 0.029, 0.918, tail - 0.006],
      [l * 0.109, 0.907, tail - 0.058],
      [l * 0.127, 0.894, tail - 0.13],
    );
    if (!exposed) {
      stripe(body, slate, l, [
        [0.247, 0.365, -0.355],
        [0.245, 0.216, -0.355],
        [0.258, 0.317, -0.233],
        [0.254, 0.152, -0.233],
        [0.234, 0.272, -0.09],
        [0.232, 0.151, -0.09],
        [0.199, 0.244, 0.053],
        [0.179, 0.164, 0.053],
        [0.156, 0.206, 0.157],
        [0.154, 0.181, 0.157],
      ]);
      hose(
        body,
        trim,
        0.005,
        [l * 0.249, 0.363, -0.354],
        [l * 0.259, 0.318, -0.233],
        [l * 0.236, 0.272, -0.09],
        [l * 0.199, 0.245, 0.05],
      );
      hose(
        body,
        carbon,
        0.006,
        [l * 0.239, 0.704, -0.717],
        [l * 0.259, 0.669, -0.539],
        [l * 0.239, 0.628, -0.392],
      );
      for (let j = 0; j < 3; j++)
        stripe(body, slate, l, [
          [0.264, 0.59 - j * 0.046, -0.389],
          [0.264, 0.581 - j * 0.046, -0.389],
          [0.267, 0.569 - j * 0.046, -0.319],
          [0.267, 0.546 - j * 0.046, -0.319],
        ]);
      if (id === 8)
        stripe(body, carbon, l, [
          [0.21, 0.753, -0.772],
          [0.213, 0.728, -0.769],
          [0.383, 0.664, -0.565],
          [0.38, 0.648, -0.565],
          [0.244, 0.666, -0.449],
          [0.241, 0.644, -0.449],
        ]);
    }
    if (id === 7 || id === 8)
      hose(
        body,
        alloy,
        0.027,
        [l * 0.18, 0.39, 0.14],
        [l * 0.202, 0.662, -0.144],
        [l * 0.14, 0.804, -0.391],
      );
    if (kit.part === 17)
      rod(
        body,
        solid(0x53f9df),
        [l * 0.116, 0.576, -wheelbase + 0.107],
        [l * 0.116, 0.621, -wheelbase + 0.127],
        0.031,
      );
    if (kit.part === 15)
      rod(
        body,
        metal(0xc36f44, 0.8, 0.24),
        [l * 0.205, 0.289, 0.298],
        [l * 0.22, 0.339, 0.448],
        0.06,
      );
    if (kit.part === 10)
      rod(
        body,
        alloy,
        [l * 0.224, handle, -0.416],
        [l * 0.349, handle, -0.414],
        0.011,
      );
    if (kit.part === 13)
      hose(
        body,
        solid(0xff9727),
        0.012,
        [l * 0.16, 0.818, 0.531],
        [l * 0.145, 0.888, tail - 0.12],
        [l * 0.067, 0.94, tail - 0.02],
      );
    if (kit.part === 22)
      hose(
        body,
        alloy,
        0.011,
        [l * 0.068, 0.982, -0.297],
        [l * 0.132, 0.959, -0.123],
        [l * 0.084, 0.898, 0.074],
      );
    if (detail) {
      for (let k = 0; k < 8; k++) {
        const a = (k * PI) / 4;
        rod(
          body,
          alloy,
          [l * 0.193, 0.406 + 0.088 * Math.sin(a), 0.09 * Math.cos(a)],
          [l * 0.211, 0.406 + 0.088 * Math.sin(a), 0.09 * Math.cos(a)],
          0.005,
          0.006,
          6,
        );
      }
      for (let j = 0; j < 9; j++)
        rod(
          body,
          steel,
          [l * (0.192 + j * 0.009), 0.413 - pegDrop, 0.177],
          [l * (0.197 + j * 0.009), 0.413 - pegDrop, 0.177],
          0.017,
        );
      hose(
        body,
        black,
        0.006,
        [l * 0.277, handle, -0.349],
        [l * 0.187, 0.868, -0.321],
        [l * 0.158, 0.696, -0.365],
        [l * 0.142, 0.42, -0.559],
      );
    }
  }
  // Model-specific chassis, bodywork, exhausts and brake hardware.
  if (id === 9) {
    shell(
      body,
      paint,
      [
        [-0.68, 0.804, 0.987, 0.098],
        [-0.644, 0.769, 1.093, 0.153],
        [-0.542, 0.781, 1.064, 0.161],
        [-0.496, 0.8, 0.961, 0.112],
      ],
      0.42,
    );
    box(body, black, 0, 0.927, -0.673, 0.19, 0.112, 0.024);
    box(body, solid(0xffffda), 0, 0.934, -0.687, 0.144, 0.044, 0.008);
  }
  if (id === 10) {
    box(body, carbon, 0, 0.885, 0.851, 0.231, 0.083, 0.085);
    for (let n = -4; n <= 4; n++)
      box(body, steel, n * 0.022, 0.887, 0.896, 0.005, 0.054, 0.012);
  }
  for (let side of [-1, 1]) {
    const x = side * 0.128;
    if (id === 9) {
      rod(
        lowerFork,
        trim,
        [x, 0.309, -wheelbase],
        [x, 0.648, -0.602],
        0.034,
        0.042,
        8,
      );
      rod(
        body,
        trim,
        [side * 0.159, 0.431, 0.125],
        [side * 0.151, 0.795, -0.361],
        0.03,
      );
      rod(
        body,
        trim,
        [side * 0.159, 0.431, 0.125],
        [side * 0.155, 0.772, 0.034],
        0.023,
      );
      rod(swing, black, [x, 0.317, wheelbase], [x, 0.503, 0.164], 0.025);
      box(grips, trim, side * 0.302, handle, -0.43, 0.161, 0.064, 0.031);
    }
    if (id === 10) {
      for (let h of [0.697, 0.751])
        stripe(body, carbon, side, [
          [0.202, h, -0.786],
          [0.212, h - 0.018, -0.782],
          [0.377, h - 0.042, -0.65],
          [0.371, h - 0.063, -0.656],
          [0.365, h - 0.047, -0.58],
          [0.338, h - 0.064, -0.58],
          [0.233, h, -0.472],
          [0.235, h - 0.011, -0.47],
        ]);
      rod(
        swing,
        alloy,
        [x, 0.314, wheelbase],
        [x, 0.57, 0.143],
        0.027,
        0.046,
        8,
      );
      rod(swing, alloy, [x, 0.394, 0.463], [x, 0.491, 0.385], 0.021);
      hose(
        body,
        steel,
        0.038,
        [side * 0.145, 0.54, 0.224],
        [side * 0.197, 0.721, -0.08],
        [side * 0.163, 0.853, -0.361],
      );
    }
    if (id === 11) {
      stripe(body, carbon, side, [
        [0.246, 0.868, -0.681],
        [0.244, 0.812, -0.685],
        [0.275, 0.841, -0.576],
        [0.272, 0.682, -0.572],
        [0.279, 0.763, -0.405],
        [0.269, 0.581, -0.414],
        [0.236, 0.65, -0.292],
        [0.227, 0.587, -0.302],
      ]);
      for (let j = 0; j < 4; j++)
        rod(
          body,
          steel,
          [side * 0.274, 0.718 + j * 0.029, -0.571],
          [side * 0.28, 0.671 + j * 0.024, -0.451],
          0.005,
        );
      rod(
        swing,
        carbon,
        [x, 0.307, wheelbase],
        [x, 0.414, 0.108],
        0.042,
        0.082,
        7,
      );
      rod(body, carbon, [x, 0.447, 0.28], [x, 0.755, 0.5], 0.038);
      hose(
        body,
        steel,
        0.032,
        [x, 0.226, 0.138],
        [x, 0.383, 0.293],
        [x, 0.655, 0.407],
        [side * 0.069, 0.726, 0.589],
      );
      rod(
        body,
        alloy,
        [side * 0.073, 0.724, 0.493],
        [side * 0.075, 0.806, 0.808],
        0.049,
        0.063,
      );
      rod(
        body,
        black,
        [side * 0.075, 0.807, 0.809],
        [side * 0.075, 0.81, 0.823],
        0.052,
      );
      for (let j = 0; j < 6; j++)
        rod(
          body,
          gold,
          [side * 0.075, 0.749 + j * 0.008, 0.609 + j * 0.03],
          [side * 0.075, 0.75 + j * 0.008, 0.616 + j * 0.03],
          0.059,
        );
    }
    if (id >= 9)
      for (let j = 0; j < 3; j++)
        oval(
          lowerFork,
          id === 9 ? steel : id === 10 ? trim : gold,
          side * 0.093,
          0.315 + j * 0.026,
          -wheelbase + 0.136,
          0.018,
          0.019,
          0.022,
        );
    if (detail) {
      for (let j = 0; j < 6; j++)
        rod(
          body,
          alloy,
          [side * 0.186, 0.421 + j * 0.027, 0.148],
          [side * 0.193, 0.424 + j * 0.027, 0.199],
          0.004,
        );
      hose(
        body,
        trim,
        0.005,
        [side * 0.151, 0.821, 0.357],
        [side * 0.164, 0.915, 0.558],
        [side * 0.11, 0.96, tail - 0.088],
      );
    }
  }

  if (detail) {
    finish(seat, 2);
    finish(alloy, 0);
    finish(carbon, 1);
    finish(steel, 0);
    const thread = kit.part === 26 ? metal(0xb74a26) : steel;
    // Recessed fuel filler, machined lock ring and hex bolts.
    for (let j = 0; j < 8; j++) {
      const a = (j * PI) / 4,
        x = 0.051 * Math.cos(a),
        z = -0.132 + 0.051 * Math.sin(a);
      rod(body, black, [x, 1.027, z], [x, 1.03, z], 0.0055, 0.0055, 6);
      rod(body, alloy, [x, 1.03, z], [x, 1.031, z], 0.0033, 0.0033, 6);
    }
    oval(body, black, 0, 1.029, -0.132, 0.039, 0.002, 0.039);
    oval(body, alloy, 0, 1.031, -0.132, 0.036, 0.002, 0.036);
    box(body, steel, 0, 1.034, -0.135, 0.013, 0.003, 0.033);
    for (const s of [-1, 1]) {
      for (let n = 0; n < 2; n++)
        hose(
          grips,
          n ? steel : black,
          0.004,
          [s * (0.215 + n * 0.018), handle - 0.007, -0.364],
          [s * 0.2, handle - 0.045, -0.48 - n * 0.026],
          [s * 0.095, 0.772, -0.538],
          [s * 0.116, 0.559, -0.59],
        );
      for (let j = 0; j < 16; j++) {
        const z = 0.17 + j * 0.009;
        rod(
          body,
          thread,
          [s * (id === 9 ? 0.13 : 0.149), 0.804 + j * 0.0009, z],
          [s * (id === 9 ? 0.13 : 0.149), 0.804 + j * 0.0009, z + 0.0058],
          0.0028,
        );
      }
      for (const [x, y, z] of [
        [0.163, 0.846, 0.527],
        [0.205, 0.848, -0.103],
        [0.187, 0.819, -0.3],
      ]) {
        rod(body, black, [s * (x - 0.012), y, z], [s * x, y, z], 0.009);
        rod(
          body,
          alloy,
          [s * x, y, z],
          [s * (x + 0.002), y, z],
          0.006,
          0.006,
          6,
        );
      }
    }
  }
  if (kit.part === 26)
    hose(
      body,
      metal(0xce6336),
      0.004,
      [-0.13, 0.809, 0.228],
      [0, 0.811, 0.24],
      [0.13, 0.809, 0.228],
    );
  if (kit.part === 31)
    shell(body, carbon, [
      [0.384, 0.795, 0.839, 0.145],
      [0.52, 0.867, 0.965, 0.166],
      [tail - 0.09, 0.94, 0.993, 0.115],
      [tail, 0.94, 0.969, 0.024],
    ]);
  if (kit.part === 25 || kit.part === 32 || kit.part === 29)
    for (const s of [-1, 1]) {
      const ribbon = kit.part === 29 ? metal(0x51d7e3) : trim;
      hose(
        body,
        ribbon,
        0.009,
        [s * 0.101, 0.918, 0.074],
        [s * 0.191, 0.936, -0.089],
        [s * 0.178, 0.89, -0.258],
        [s * 0.14, 0.855, -0.34],
      );
      if (kit.part !== 29)
        hose(
          body,
          ribbon,
          0.008,
          [s * 0.145, 0.786, 0.369],
          [s * 0.169, 0.862, 0.54],
          [s * 0.132, 0.92, tail - 0.11],
          [s * 0.021, 0.951, tail],
        );
    }
  batch(grips);
  batch(swing);
  batch(lowerFork);
  if (detail) {
    // An undertray, recessed LED lens and hinged rear-set plates.
    shell(body, carbon, [
      [tail - 0.245, 0.795, 0.832, 0.084],
      [tail - 0.15, 0.82, 0.884, 0.116],
      [tail - 0.044, 0.876, 0.896, 0.09],
      [tail - 0.022, 0.891, 0.9, 0.045],
    ]);
    for (let s of [-1, 1]) {
      for (let j = 0; j < 6; j++) {
        const x = 0.018 + j * 0.013;
        oval(
          body,
          lamp,
          s * x,
          0.914 - x * 0.078,
          tail + 0.006 - x * 0.27,
          0.0055,
          0.01,
          0.007,
        );
      }
      for (let j = 0; j < 3; j++) {
        const z = 0.074 + j * 0.049;
        rod(
          body,
          steel,
          [s * 0.19, 0.417 + j * 0.023, z],
          [s * 0.201, 0.417 + j * 0.023, z],
          0.016,
          0.016,
          8,
        );
        rod(
          body,
          alloy,
          [s * 0.201, 0.417 + j * 0.023, z],
          [s * 0.204, 0.417 + j * 0.023, z],
          0.008,
          0.008,
          6,
        );
      }
      if (!exposed) {
        // Two-tone chevrons above the sill with a narrow polished edge.
        stripe(body, trim, s, [
          [0.258, 0.33, -0.324],
          [0.258, 0.313, -0.324],
          [0.26, 0.308, -0.251],
          [0.26, 0.276, -0.251],
          [0.25, 0.295, -0.178],
          [0.25, 0.267, -0.178],
          [0.222, 0.318, -0.088],
          [0.222, 0.309, -0.088],
        ]);
        stripe(body, alloy, s, [
          [0.258, 0.306, -0.324],
          [0.258, 0.3, -0.324],
          [0.26, 0.268, -0.251],
          [0.26, 0.26, -0.251],
          [0.25, 0.26, -0.178],
          [0.25, 0.254, -0.178],
        ]);
      }
    }
  }
  batch(body);
  if (detail && !exposed && typeof document !== "undefined") {
    // Racing number on the lower fairing. Use a single texture on both sides.
    const art = document.createElement("canvas");
    art.width = 384;
    art.height = 256;
    const ctx = art.getContext("2d");
    ctx.transform(1, 0, -0.2, 1, 44, 0);
    ctx.fillStyle = "#0b131d";
    ctx.fillRect(28, 9, 318, 230);
    ctx.fillStyle = "#" + trim.color.getHexString();
    ctx.fillRect(28, 9, 17, 230);
    ctx.fillStyle = "#f5f7fa";
    ctx.textAlign = "center";
    ctx.font = "900 202px sans-serif";
    ctx.fillText(String(id + 1).padStart(2, "0"), 194, 174, 282);
    ctx.font = "900 38px sans-serif";
    ctx.fillText("MOTACORN", 195, 218, 276);
    const map = new T.CanvasTexture(art);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    const graphic = new T.MeshStandardMaterial({
      map,
      roughness: 0.32,
      alphaTest: 0.4,
    });
    for (const side of [-1, 1]) {
      const tag = mesh(
        body,
        new T.PlaneGeometry(0.145, 0.095),
        graphic,
        side * 0.259,
        0.386,
        -0.229,
      );
      tag.rotation.set(0, (side * PI) / 2, -side * 0.014, "ZYX");
    }
  }
  let torso,
    helmet,
    arms = [];
  if (withRider) {
    const suit = metal(
      kit.part === 28
        ? 0xf7f6ee
        : kit.part === 14
          ? 0x166047
          : kit.part === 8
            ? 0x265fc9
            : kit.suit || 0x19242e,
      0.08,
      0.54,
    );
    if (detail) finish(suit, 2);
    torso = group(lean, 0, 0.895, 0.24);
    oval(torso, suit, 0, 0.02, 0.014, 0.171, 0.125, 0.194);
    oval(torso, suit, 0, 0.206, -0.209, 0.197, 0.148, 0.325).rotation.x = 0.66;
    oval(torso, black, 0, 0.299, -0.14, 0.12, 0.058, 0.212).rotation.x = 0.68;
    for (let i = 0; i < 3; i++)
      rod(
        torso,
        i === 0 ? trim : alloy,
        [-0.075, 0.297 + i * 0.033, -0.047 - i * 0.042],
        [0.075, 0.297 + i * 0.033, -0.047 - i * 0.042],
        0.008,
      );
    for (let i = 0; i < 4; i++)
      oval(
        torso,
        black,
        0,
        0.079 + i * 0.014,
        0.134 - i * 0.009,
        0.092,
        0.01,
        0.021,
      );
    for (let s of [-1, 1]) {
      oval(torso, paint, 0.136 * s, 0.297, -0.328, 0.103, 0.106, 0.127);
      hose(
        torso,
        trim,
        0.015,
        [s * 0.158, 0.09, 0.04],
        [s * 0.181, 0.23, -0.074],
        [s * 0.205, 0.324, -0.237],
        [s * 0.157, 0.389, -0.32],
      );
      const joint = group(lean),
        boot =
          kit.part === 23
            ? metal(0xd39647)
            : kit.part === 5
              ? metal(0xedf1f6)
              : black;
      const hand = group(joint),
        gloves =
          kit.part === 21
            ? metal(0x068686)
            : kit.part === 4
              ? metal(0xd22929)
              : black;
      oval(hand, gloves, 0, 0, 0, 0.061, 0.049, 0.059);
      for (let digit = 0; digit < 4; digit++)
        oval(
          hand,
          steel,
          (digit - 1.5) * 0.02,
          0.033,
          -0.024,
          0.011,
          0.018,
          0.023,
        );
      if (detail) {
        oval(hand, carbon, 0, 0.043, 0.004, 0.048, 0.014, 0.032);
        oval(hand, trim, s * 0.043, 0.025, 0.017, 0.012, 0.013, 0.032);
        oval(hand, gloves, -s * 0.049, -0.021, -0.003, 0.025, 0.026, 0.042);
      }
      batch(hand);
      const knee = group(joint),
        elbow = group(joint);
      oval(knee, suit, 0, 0, 0, 0.092, 0.095, 0.094);
      oval(
        knee,
        kit.part === 18 ? metal(0x318dda) : carbon,
        s * 0.062,
        0,
        -0.028,
        0.039,
        0.066,
        0.061,
      );
      oval(knee, trim, s * 0.086, -0.018, -0.026, 0.016, 0.032, 0.044);
      batch(knee);
      oval(elbow, black, 0, 0, 0, 0.071, 0.07, 0.07);
      oval(elbow, trim, s * 0.049, 0.001, -0.01, 0.028, 0.05, 0.054);
      for (let n = 0; n < 3; n++)
        oval(
          elbow,
          steel,
          s * 0.072,
          0.016 * n - 0.016,
          -0.014,
          0.007,
          0.004,
          0.028,
        );
      batch(elbow);
      const shoe = group(joint);
      const ankle = V(s * 0.222, 0.476 - pegDrop, 0.205);
      oval(shoe, boot, s * 0.225, 0.456 - pegDrop, 0.149, 0.068, 0.059, 0.133);
      oval(
        shoe,
        carbon,
        s * 0.228,
        0.419 - pegDrop,
        0.146,
        0.071,
        0.022,
        0.131,
      );
      oval(shoe, trim, s * 0.268, 0.473 - pegDrop, 0.192, 0.018, 0.033, 0.055);
      oval(shoe, steel, s * 0.243, 0.46 - pegDrop, 0.058, 0.052, 0.034, 0.055);
      if (detail) {
        for (let i = 0; i < 3; i++)
          oval(
            shoe,
            carbon,
            s * 0.227,
            0.498 + i * 0.007 - pegDrop,
            0.119 + i * 0.02,
            0.057,
            0.011,
            0.012,
          );
        oval(
          shoe,
          carbon,
          s * 0.282,
          0.459 - pegDrop,
          0.218,
          0.018,
          0.043,
          0.047,
        );
        oval(
          shoe,
          alloy,
          s * 0.299,
          0.459 - pegDrop,
          0.218,
          0.006,
          0.019,
          0.02,
        );
      }
      batch(shoe);
      const limb = (mat, a, b) =>
        rod(joint, mat, [0, 0, 0], [0, 1, 0], a, b, 14);
      // Model the protection over biceps, forearm, thigh and calf along
      // the same joint axes that track the bars, hips, pegs and sliders.
      function section(mat, profile) {
        // Accordion stretch panels protect the bent joint. Fold amplitude
        // decreases towards each stitched edge of the panel.
        if (detail) {
          const expanded = [];
          for (let j = 0; j < profile.length; j++) {
            const [u, r] = profile[j];
            expanded.push([u, r]);
            if (j === 2) {
              const [next, rad] = profile[j + 1];
              for (let k = 1; k < 10; k++) {
                const x = k / 10;
                expanded.push([
                  u + (next - u) * x,
                  r +
                    (rad - r) * x +
                    (k % 2 ? 0.004 : -0.0007) * Math.sin(x * PI),
                ]);
              }
            }
          }
          profile = expanded;
        }
        const points = profile.map(([u, r]) => new T.Vector2(r, u - 0.5));
        return mesh(
          joint,
          new T.LatheGeometry(points, [22, 12, 6, 5][lod]),
          mat,
        );
      }
      const upper = section(suit, [
          [0, 0.081],
          [0.22, 0.092],
          [0.48, 0.089],
          [0.8, 0.073],
          [1, 0.068],
        ]),
        sleeve = section(suit, [
          [0, 0.066],
          [0.24, 0.075],
          [0.49, 0.064],
          [0.78, 0.05],
          [1, 0.044],
        ]),
        thigh = section(suit, [
          [0, 0.108],
          [0.21, 0.119],
          [0.56, 0.109],
          [0.83, 0.09],
          [1, 0.082],
        ]),
        shin = section(boot, [
          [0, 0.056],
          [0.19, 0.061],
          [0.38, 0.072],
          [0.68, 0.089],
          [0.83, 0.086],
          [1, 0.074],
        ]),
        cuff = limb(trim, 0.069, 0.067),
        stripe = limb(trim, 0.012, 0.011);
      arms.push({
        s,
        upper,
        sleeve,
        thigh,
        shin,
        ankle,
        shoe,
        knee,
        elbow,
        hand,
        cuff,
        stripe,
        armStripe: limb(trim, 0.01, 0.008),
        band: limb(alloy, 0.078, 0.077),
      });
      hose(
        torso,
        alloy,
        0.005,
        [s * 0.136, 0.139, 0.036],
        [s * 0.142, 0.255, -0.086],
        [s * 0.127, 0.345, -0.19],
      );
      oval(torso, black, s * 0.177, 0.31, -0.31, 0.072, 0.074, 0.082);
    }
    rod(torso, suit, [0, 0.3, -0.313], [0, 0.446, -0.432], 0.123, 0.091);
    helmet = group(torso, 0, 0.449, -0.46);
    const lid =
      kit.part === 24 ? gold : kit.part === 16 ? metal(0xc23033) : paint;
    const shield = detail
      ? new T.MeshPhysicalMaterial({
          color: 0x132938,
          metalness: 0.74,
          roughness: 0.13,
          clearcoat: 1,
          clearcoatRoughness: 0.065,
          iridescence: 0.57,
          iridescenceIOR: 1.45,
          side: T.DoubleSide,
        })
      : metal(0x112b3a, 0.73, 0.09);
    // Closed chin bar and swept visor follow the curve of the brow.
    const crown = [
      [-0.192, -0.108, -0.055, 0.045],
      [-0.156, -0.125, 0.082, 0.09],
      [-0.089, -0.133, 0.137, 0.133],
      [0.013, -0.118, 0.159, 0.145],
      [0.096, -0.094, 0.13, 0.121],
      [0.164, -0.052, 0.072, 0.06],
      [0.175, -0.022, 0.038, 0.004],
    ];
    shell(helmet, lid, crown, 0.82);
    const crownPath = new T.CatmullRomCurve3(
      crown.map(([z, y, h]) => V(z, y, h)),
      false,
      "catmullrom",
      0.34,
    );
    const crownWidth = new T.CatmullRomCurve3(
      crown.map((r) => V(r[3], 0, 0)),
      false,
      "catmullrom",
      0.34,
    );
    shell(
      helmet,
      shield,
      [
        [-0.201, -0.045, 0.044, 0.007],
        [-0.19, -0.051, 0.062, 0.072],
        [-0.145, -0.048, 0.074, 0.115],
        [-0.092, -0.037, 0.073, 0.139],
        [-0.024, -0.01, 0.042, 0.149],
        [0.01, 0.001, 0.022, 0.138],
      ],
      0.77,
    );
    shell(helmet, lid, [
      [-0.209, -0.109, -0.069, 0.019],
      [-0.196, -0.128, -0.05, 0.071],
      [-0.141, -0.137, -0.044, 0.115],
      [-0.08, -0.126, -0.023, 0.136],
      [0.018, -0.091, -0.032, 0.126],
    ]);
    box(helmet, carbon, 0, -0.091, -0.206, 0.071, 0.026, 0.008);
    for (let s of [-1, 1]) {
      hose(
        helmet,
        trim,
        0.006,
        [0, -0.119, -0.207],
        [s * 0.074, -0.123, -0.192],
        [s * 0.113, -0.093, -0.149],
        [s * 0.139, -0.058, -0.057],
      );
      hose(
        helmet,
        black,
        0.006,
        [s * 0.072, 0.129, -0.071],
        [s * 0.091, 0.128, -0.018],
        [s * 0.112, 0.092, 0.049],
      );
      hose(
        helmet,
        alloy,
        0.002,
        [0, 0.063, -0.189],
        [s * 0.09, 0.068, -0.168],
        [s * 0.132, 0.065, -0.101],
      );
    }
    oval(helmet, trim, 0, 0.123, 0.014, 0.039, 0.04, 0.117);
    oval(helmet, black, 0, -0.098, 0.065, 0.102, 0.083, 0.094);
    for (let s of [-1, 1]) {
      hose(
        helmet,
        trim,
        0.009,
        [s * 0.024, 0.143, -0.058],
        [s * 0.096, 0.092, 0.055],
        [s * 0.068, 0.003, 0.153],
        [s * 0.01, -0.038, 0.174],
      );
      oval(helmet, black, s * 0.14, 0, 0.009, 0.009, 0.03, 0.03);
    }
    oval(helmet, black, 0, -0.077, 0.125, 0.084, 0.018, 0.035);
    for (let side of [-1, 1]) {
      hose(
        helmet,
        black,
        0.007,
        [side * 0.114, -0.016, 0.105],
        [side * 0.078, -0.04, 0.141],
        [0, -0.045, 0.168],
      );
      hose(
        helmet,
        trim,
        0.005,
        [side * 0.118, 0.038, 0.092],
        [side * 0.092, 0.078, 0.116],
        [side * 0.042, 0.134, 0.075],
      );
      oval(helmet, alloy, side * 0.144, 0, 0.006, 0.009, 0.014, 0.014);
    }
    oval(helmet, carbon, 0, 0.032, 0.164, 0.083, 0.015, 0.026);
    // Ribbed leather, shoulder edge binding and a flexible spine protector.
    for (let side of [-1, 1]) {
      for (let j = 0; j < 6; j++)
        hose(
          torso,
          black,
          0.005,
          [side * 0.081, 0.095 + j * 0.014, 0.109 - j * 0.012],
          [side * 0.134, 0.119 + j * 0.014, 0.048 - j * 0.012],
          [side * 0.159, 0.12 + j * 0.014, 0.008 - j * 0.012],
        );
      hose(
        torso,
        alloy,
        0.004,
        [side * 0.077, 0.316, -0.062],
        [side * 0.086, 0.39, -0.16],
        [side * 0.099, 0.434, -0.237],
      );
    }

    if (detail) {
      const reflector = metal(0xe3e5db, 0.32, 0.3);
      for (const s of [-1, 1]) {
        // Elongated shoulder sliders, perforated vents and piped suit seams.
        oval(
          torso,
          carbon,
          s * 0.207,
          0.327,
          -0.327,
          0.045,
          0.074,
          0.094,
        ).rotation.x = 0.47;
        hose(
          torso,
          reflector,
          0.005,
          [s * 0.217, 0.358, -0.39],
          [s * 0.247, 0.347, -0.334],
          [s * 0.245, 0.303, -0.27],
        );
        hose(
          torso,
          trim,
          0.005,
          [s * 0.085, 0.184, 0.043],
          [s * 0.121, 0.273, -0.055],
          [s * 0.154, 0.363, -0.183],
          [s * 0.134, 0.406, -0.276],
        );
        for (let j = 0; j < 4; j++)
          oval(
            helmet,
            carbon,
            s * (0.027 + 0.014 * j),
            0.06,
            0.143 - 0.004 * j,
            0.004,
            0.012,
            0.012,
          );
        hose(
          helmet,
          kit.part === 30 ? metal(0xa3b0c4) : reflector,
          0.003,
          [s * 0.03, 0.141, -0.059],
          [s * 0.09, 0.116, 0.01],
          [s * 0.118, 0.049, 0.086],
          [s * 0.088, -0.005, 0.145],
        );
        oval(helmet, black, s * 0.035, 0.148, -0.043, 0.015, 0.011, 0.04);
        if (kit.part === 30)
          hose(
            helmet,
            metal(0xa3b0c4),
            0.005,
            [0, -0.048, -0.197],
            [s * 0.08, -0.052, -0.163],
            [s * 0.137, -0.036, -0.058],
          );
      }
      oval(helmet, trim, 0, 0.042, 0.154, 0.074, 0.007, 0.018);
      for (let i = 0; i < 4; i++)
        oval(
          torso,
          i === 0 ? trim : carbon,
          0,
          0.16 + i * 0.03,
          0.077 - i * 0.029,
          0.075,
          0.013,
          0.023,
        );
    }
    for (const side of [-1, 1]) {
      // Swept crown vents, temple paint and the trailing aero lip.
      const paintLine = [],
        edgeLine = [];
      const slices = lod < 2 ? 25 : 6;
      for (let i = 0; i <= slices; i++) {
        const u = i / slices,
          t = (1.55 + 3.57 * u) / 6;
        const { x: z, y, z: top } = crownPath.getPoint(t);
        const radius = crownWidth.getPoint(t).x;
        const point = (a, h) => [
          (radius + h) * Math.pow(Math.cos(a), 0.82),
          (y + top) / 2 + ((top - y) / 2 + h) * Math.pow(Math.sin(a), 0.82),
          z,
        ];
        const a = 1.02 - 0.57 * u;
        paintLine.push(point(a, 0.003), point(a + 0.23 - 0.14 * u, 0.003));
        edgeLine.push(point(a - 0.08, 0.003), point(a, 0.003));
      }
      stripe(helmet, trim, side, paintLine);
      stripe(helmet, carbon, side, edgeLine);
      if (detail) {
        oval(
          helmet,
          carbon,
          side * 0.065,
          0.142,
          0.016,
          0.017,
          0.011,
          0.058,
        ).rotation.z = -side * 0.43;
        oval(
          helmet,
          steel,
          side * 0.058,
          0.151,
          0.002,
          0.005,
          0.004,
          0.037,
        ).rotation.z = -side * 0.43;
        // Leather stretch ribs across the outside of the hip.
        for (let i = 0; i < 5; i++)
          oval(
            torso,
            black,
            side * 0.158,
            0.032 + i * 0.012,
            0.034 - i * 0.011,
            0.019,
            0.008,
            0.067,
          ).rotation.x = 0.25;
        oval(
          torso,
          carbon,
          side * 0.173,
          0.372,
          -0.315,
          0.065,
          0.036,
          0.08,
        ).rotation.z = -side * 0.48;
        oval(
          torso,
          trim,
          side * 0.192,
          0.386,
          -0.31,
          0.033,
          0.009,
          0.048,
        ).rotation.z = -side * 0.48;
      }
    }
    shell(helmet, carbon, [
      [0.09, 0.105, 0.112, 0.104],
      [0.15, 0.071, 0.081, 0.096],
      [0.191, 0.06, 0.069, 0.067],
    ]);
    oval(torso, suit, 0, 0.108, -0.043, 0.172, 0.135, 0.191).rotation.x = 0.57;
    // A fitted aerodynamic hump and contrasting ribs follow the spine.
    shell(torso, suit, [
      [-0.34, 0.39, 0.412, 0.031],
      [-0.26, 0.366, 0.451, 0.092],
      [-0.185, 0.339, 0.428, 0.105],
      [-0.083, 0.261, 0.326, 0.094],
      [0.004, 0.218, 0.249, 0.056],
    ]);
    for (const s of [-1, 1]) {
      stripe(torso, trim, s, [
        [0.018, 0.416, -0.336],
        [0.035, 0.416, -0.336],
        [0.054, 0.452, -0.267],
        [0.082, 0.438, -0.267],
        [0.069, 0.421, -0.181],
        [0.099, 0.404, -0.181],
        [0.077, 0.325, -0.084],
        [0.092, 0.318, -0.084],
        [0.048, 0.246, 0.003],
        [0.056, 0.24, 0.003],
      ]);
      if (detail) {
        for (let j = 0; j < 5; j++) {
          const v = j * 0.014;
          rod(
            torso,
            carbon,
            [s * 0.034, 0.43 - v, -0.198 + v],
            [s * 0.058, 0.427 - v, -0.198 + v],
            0.0035,
          );
        }
        // Wrap each knee slider in an inset abrasion plate.
        const slider = arms.find((a) => a.s === s).knee;
        oval(slider, steel, s * 0.088, 0.006, -0.03, 0.014, 0.049, 0.05);
        oval(slider, trim, s * 0.098, 0.006, -0.035, 0.009, 0.043, 0.039);
        for (let j = -1; j <= 1; j++)
          rod(
            slider,
            black,
            [s * 0.107, j * 0.013, -0.055],
            [s * 0.107, j * 0.013, -0.023],
            0.0021,
          );
      }
    }
    batch(torso);
    batch(helmet);
  }
  batch(lean);
  const axis = V(0, 1, 0),
    link = V(),
    gripTransform = new T.Matrix4();
  const shoulder = V(),
    palm = V(),
    joint = V(),
    hip = V(),
    knee = V(),
    u = V(),
    v = V(),
    delta = V();
  function connect(o, a, b) {
    const dir = link.copy(b).sub(a);
    o.position.copy(a).lerp(b, 0.5);
    o.scale.y = dir.length();
    o.quaternion.setFromUnitVectors(axis, dir.normalize());
  }
  return {
    root,
    lean,
    body,
    wheels,
    wear,
    bars,
    grips,
    torso,
    arms,
    lamp,
    update(p, roll) {
      lean.rotation.z = -p.lean;
      const lift = p.lift || 0,
        front = (p.frontHeight || 0) + lift,
        rear = p.rearHeight || 0,
        shock = p.shock || 0;
      // Tyre centre displacement compensates for the rounded tyre leaning across the contact patch.
      const footprint =
        Math.hypot(
          0.047 * Math.cos(p.lean),
          b.rear * 0.0005 * Math.sin(p.lean),
        ) -
        0.047 * Math.cos(p.lean);
      lean.position.y = footprint;
      body.position.y = (front + rear - p.fork - shock) * 0.5;
      body.rotation.x = (front - rear - p.fork + shock) / b.base;
      const steering = -(p.steering || 0);
      bars.rotation.y = steering;
      steerHead.rotation.y = steering;
      steerHead.position.y = front;
      swing.rotation.x = shock / (wheelbase - 0.115);
      swing.position.y = rear + swing.rotation.x * wheelbase;
      wheels[0].position.y =
        0.306 +
        front +
        (Math.hypot(
          0.047 * Math.cos(p.lean),
          b.front * 0.0005 * Math.sin(p.lean),
        ) -
          Math.hypot(
            0.047 * Math.cos(p.lean),
            b.rear * 0.0005 * Math.sin(p.lean),
          )) /
          Math.cos(p.lean);
      wheels[1].position.y = 0.306 + rear;
      wheels[0].rotation.order = "YXZ";
      wheels[0].rotation.y = steering;
      if (p.impact)
        wear.value.set(
          p.impact.left,
          p.impact.right,
          p.impact.nose,
          p.impact.tail,
        );
      for (let w of wheels) w.rotation.x = -roll;
      lamp.color.set(p.brake ? 0xff7452 : 0xed1514);
      if (torso) {
        const brakeDive = T.MathUtils.clamp((p.fork || 0) * 10, 0, 1);
        const tuck = p.posture || 0,
          bank = p.lean,
          load = p.compression || 0;
        torso.rotation.x =
          (id === 9
            ? 0.305
            : id === 11
              ? -0.067
              : exposed
                ? 0.19
                : id === 7
                  ? 0.09
                  : 0.022) +
          -tuck * (id === 9 ? 0.24 : 0.167) +
          p.fork * 1.3;
        torso.rotation.z = -bank * (0.115 + 0.083 * tuck);
        torso.position.set(
          bank * (0.108 + 0.035 * tuck),
          0.898 + body.position.y - Math.abs(bank) * 0.018,
          0.246 -
            tuck * 0.044 -
            p.fork * 0.65 +
            load * 0.019 +
            brakeDive * 0.014,
        );
        helmet.rotation.x =
          -torso.rotation.x * 0.88 +
          (p.calm ? 0 : Math.sin(roll * 0.32) * 0.012 + shock * 0.44);
        helmet.rotation.z = bank * 0.62;
        const sight = p.calm
          ? 0
          : T.MathUtils.clamp(
              (p.approach || 0) * (p.v || 0) * 0.32,
              -0.19,
              0.19,
            );
        helmet.rotation.y = -bank * 0.36 - (p.steering || 0) * 0.35 - sight;
        helmet.rotation.x += load * 0.042;
        torso.rotation.x += load * 0.065;
        torso.rotation.y = -0.075 * bank;
        torso.updateMatrix();
        body.updateMatrix();
        bars.updateMatrix();
        grips.updateMatrix();
        gripTransform
          .copy(body.matrix)
          .multiply(bars.matrix)
          .multiply(grips.matrix);
        for (const a of arms) {
          const s = a.s,
            inside = Math.max(0, s * bank);
          shoulder.set(s * 0.185, 0.293, -0.324).applyMatrix4(torso.matrix);
          palm
            .set(s * 0.281, handle + 0.016, -0.35)
            .applyMatrix4(gripTransform);
          joint
            .copy(shoulder)
            .lerp(palm, 0.5)
            .add(
              delta.set(
                s * (0.072 + 0.074 * inside + 0.021 * brakeDive),
                -0.099 + 0.026 * tuck + 0.027 * brakeDive,
                0.055,
              ),
            );
          a.hand.position.copy(palm);
          a.elbow.position.copy(joint);
          connect(a.upper, shoulder, joint);
          connect(a.sleeve, joint, palm);
          connect(
            a.armStripe,
            u.copy(shoulder).add(delta.set(s * 0.095, 0, 0)),
            v.copy(joint).add(delta.set(s * 0.077, 0, 0)),
          );
          connect(
            a.band,
            u.copy(shoulder).lerp(joint, 0.76),
            v.copy(shoulder).lerp(joint, 0.8),
          );
          connect(
            a.cuff,
            u.copy(joint).lerp(palm, 0.41),
            v.copy(joint).lerp(palm, 0.49),
          );
          hip.set(s * 0.095, 0.004, -0.008).applyMatrix4(torso.matrix);
          knee.set(
            s * (0.266 + 0.133 * inside),
            0.62 - 0.079 * inside - load * 0.009,
            -0.086 + inside * 0.048,
          );
          a.knee.position.copy(knee);
          connect(a.thigh, hip, knee);
          a.shoe.position.copy(body.position);
          a.shoe.rotation.x = body.rotation.x;
          connect(a.shin, u.copy(a.ankle).applyMatrix4(body.matrix), knee);
          connect(
            a.stripe,
            u.copy(hip).add(delta.set(s * 0.103, 0.012, 0.014)),
            v.copy(knee).add(delta.set(s * 0.078, 0.022, 0.034)),
          );
        }
      }
    },
  };
}
