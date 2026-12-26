import { leafLight, plantGroups } from "./gp-botany.js";
import { verge, wind, wildflowers } from "./gp-wind.js";
import * as T from "three";
import { V } from "./gp-parts.js";
import { lap } from "./gp-model.js";
import { bankHeight, frontage, uphill, stations } from "./gp-landmarks.js";

// Use real limbs for the foreground silhouettes. The leaf clusters cross at
// several angles so passing a trunk does not turn the entire tree with the car.
import { reserved } from "./gp-venues.js";
export function grove(scene, assets, point, id, trees, route) {
  const trunks = [],
    crowns = [],
    rocks = [];
  const up = V(0, 1, 0),
    s = uphill(id);
  let seed = 17475 + id;
  const random = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const vary = (a, b) => a + random() * (b - a);
  function place(group, p, size, q, color) {
    group.push([new T.Matrix4().compose(p, q, size), color]);
  }
  const yaw = (a) => new T.Quaternion().setFromAxisAngle(up, a);
  function wood(a, b, r) {
    const v = b.clone().sub(a);
    place(
      trunks,
      a.clone().lerp(b, 0.5),
      V(r, v.length() + 0.04, r),
      new T.Quaternion().setFromUnitVectors(up, v.normalize()),
      new T.Color(0x594135).multiplyScalar(vary(0.69, 1.35)),
    );
  }
  function leaves(p, w, h, angle, tint) {
    for (const a of [angle, angle + 1.571])
      place(crowns, p, V(w, h, 1), yaw(a), tint);
  }
  function tree(d, x, y, h) {
    const base = point(d, x, y);
    const lean = point(d, 0, y).sub(base).normalize();
    const lift = (height, offset = 0) =>
      base
        .clone()
        .addScaledVector(lean, offset)
        .addScaledVector(up, height * h);
    const tint = new T.Color(
      [0xd3e2af, 0xd3e1cb, 0xffd49e, 0x998468][id],
    ).multiplyScalar(vary(0.58, 1.08));
    if (id === 1) {
      wood(base, lift(0.91), 0.02 * h);
      // Branch whorls break up the fir silhouette at grazing angles.
      for (let j = 0; j < 9; j++) {
        const a = d + j * 2.4,
          y = 0.24 + 0.064 * j;
        const end = lift(y - 0.045).addScaledVector(
          V(Math.sin(a), 0, Math.cos(a)),
          Math.min(Math.abs(x) - 7.47, h * (0.22 - 0.015 * j)),
        );
        wood(lift(y), end, h * (0.007 - j * 0.00044));
        leaves(
          end,
          h * (0.25 - j * 0.013),
          h * 0.174,
          a,
          tint.clone().multiplyScalar(0.8 + 0.042 * j),
        );
      }
      leaves(lift(0.5), h * 0.57, h, random() * 3, tint);
    } else {
      const knee = lift(0.26, 0.48);
      wood(base, knee, 0.037 * h);
      for (let j = 0; j < 5; j++) {
        const angle = j * 2.4 + d;
        const direction = V(Math.cos(angle), 0, Math.sin(angle));
        const fork = lift(vary(0.42, 0.54), 0.74).addScaledVector(
          direction,
          h * 0.145,
        );
        const tip = lift(vary(0.54, 0.73), 0.93).addScaledVector(
          direction,
          h * 0.255,
        );
        wood(knee, fork, h * 0.022);
        wood(fork, tip, h * 0.013);
        const side = tip
          .clone()
          .addScaledVector(V(-direction.z, 0.53, direction.x), h * 0.123);
        wood(fork, side, h * 0.007);
        leaves(
          side,
          h * 0.274,
          h * 0.192,
          angle + 1.23,
          tint.clone().multiplyScalar(1.21),
        );
        leaves(
          tip,
          h * vary(0.47, 0.65),
          h * vary(0.42, 0.62),
          angle,
          tint.clone().multiplyScalar(vary(0.79, 1.1)),
        );
      }
    }
    trees.push([d, x, h * 0.7, h * 0.46]);
  }
  function rock(p, r, h) {
    const q = yaw(random() * 6.28);
    q.multiply(
      new T.Quaternion().setFromAxisAngle(V(0, 0, 1), vary(-0.52, 0.52)),
    );
    place(
      rocks,
      p,
      V(r, h, r * vary(0.64, 1.14)),
      q,
      new T.Color(id === 2 ? 0xffcba5 : 0xe5ddd0).multiplyScalar(
        vary(0.56, 1.14),
      ),
    );
  }
  for (let d = 0; d < lap; d += 4) {
    if (reserved(route, d)) continue;
    const h = bankHeight(d, id, route);
    if (h < 0.37) continue;
    if (id === 1) {
      if (d % 24 === 0 && frontage(d, id) > 0.42)
        tree(d, 10.9, -0.46, vary(9, 14));
      if (d % 12 === 0 && frontage(d, id) > 0.28)
        tree(d, 22, h + vary(-2, 0), vary(14, 21));
      if (d % 84 === 8) tree(d, -8.05, -0.68, vary(8, 13));
    } else if (
      (id === 0 && d % 44 === 8) ||
      (id === 2 && d % 40 === 0) ||
      (id === 3 && d % 40 === 8)
    ) {
      tree(
        d,
        s * vary(9.85, 10.7),
        -0.25,
        id === 2 ? vary(6, 9) : vary(9.8, 13.8),
      );
    }
    if (id !== 3 && random() > 0.26) {
      const r = vary(0.35, 1.32);
      rock(
        point(d, s * (9.69 + 0.6 * random()), -0.27),
        r,
        r * vary(0.6, 1.21),
      );
      if (frontage(d, id) > 0.4) {
        rock(point(d + 1, s * 14, h - 0.2), vary(1.62, 3.12), vary(0.91, 3.3));
        rock(
          point(d + 2, s * 11.68, -0.36),
          vary(0.62, 1.26),
          vary(0.72, 1.79),
        );
      }
    }
  }
  if (id === 0 && route?.biome == null) {
    for (const d of [...stations, 442, 878]) {
      const core = point(d, 34);
      for (let j = 0; j < 48; j++) {
        const angle = 2.4 * j,
          r = vary(7, 15.8);
        rock(
          V(
            core.x + r * Math.cos(angle),
            -3.85,
            core.z + r * 0.84 * Math.sin(angle),
          ),
          vary(2.7, 4.4),
          vary(2.1, 4.4) + (16 - r) * 0.47,
        );
      }
    }
  }
  function build(list, g, m) {
    const inst = new T.InstancedMesh(g, m, list.length);
    list.forEach(([matrix, color], i) => {
      inst.setMatrixAt(i, matrix);
      inst.setColorAt(i, color);
    });
    inst.castShadow = true;
    inst.receiveShadow = true;
    scene.add(inst);
  }
  // Secondary growth behind the guardrail. Use instancing so each tree
  // variety adds no extra draw calls, and leave garages and crossings clear.
  for (let d = 6; d < lap; d += 8) {
    if (
      reserved(route, d, 4) ||
      bankHeight(d, id, route) < 0.5 ||
      frontage(d, id) < 0.15
    )
      continue;
    const t = d + vary(-1.4, 1.4),
      base = point(t, s * vary(8.5, 9.6), 0.05);
    const green = new T.Color([0x89b768, 0x94ac76, 0xc4a672, 0x829870][id]);
    if (route?.scene === "ember") green.set(0xec993c);
    for (let i = 0; i < 3; i++) {
      const bush = base
        .clone()
        .add(V(vary(-0.49, 0.49), vary(0.1, 0.74), vary(-0.62, 0.62)));
      leaves(
        bush,
        vary(1.35, 2.41),
        vary(1.23, 2.62),
        vary(0, 3.14),
        green.clone().multiplyScalar(vary(0.64, 1.23)),
      );
    }
    if (d % 32 === 6 && id !== 3 && frontage(d, id) > 0.4)
      tree(
        t,
        s * vary(12.3, 14.2),
        bankHeight(t, id, route) * 0.57 - 0.5,
        vary(5.25, 8.2),
      );
  }
  const bark = new T.MeshLambertMaterial();
  bark.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying vec3 localBark;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nlocalBark=position;",
      );
    shader.fragmentShader =
      "varying vec3 localBark;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
     #include <color_fragment>
     float theta=atan(localBark.x,localBark.z);
     float groove=sin(theta*27.+1.23*sin(localBark.y*15.+theta*3.));
     diffuseColor.rgb*=.86+.17*groove+.088*sin(theta*77.+localBark.y*17.)+.25*localBark.y;
   `,
      );
  };
  build(trunks, new T.CylinderGeometry(0.56, 1, 1, 9), bark);
  const canopy = new T.PlaneGeometry(1, 1, 4, 4);
  const p = canopy.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i);
    p.setZ(
      i,
      0.11 - 0.48 * (x * x + 0.67 * y * y) + 0.036 * Math.sin(31 * x + 8 * y),
    );
  }
  canopy.computeVertexNormals();
  const uv = canopy.attributes.uv;
  const start = [0.315, 0, 0.36, 0.315][id];
  for (let j = 0; j < uv.count; j++)
    uv.setY(j, start + (1 - start) * uv.getY(j));
  const leaf = new T.MeshBasicMaterial({
    map: assets[["plane", "fir", "juniper", "plane"][id]],
    side: T.DoubleSide,
    alphaTest: 0.46,
    alphaToCoverage: true,
  });
  leaf.onBeforeCompile = (s) => {
    leafLight(s, scene);
    s.uniforms.evening = scene.userData.lamps ??= { value: 0 };
    s.fragmentShader =
      "uniform float evening;\n" +
      s.fragmentShader.replace(
        "#include <alphatest_fragment>",
        `
      float feather=smoothstep(.0,.19,(vMapUv.y-${start.toFixed(3)})/(1.-${start.toFixed(3)}));
      vec2 ellipse=vec2(vMapUv.x-.5,(vMapUv.y-(.5+.5*${start.toFixed(3)}))/(1.-${start.toFixed(3)}));
      float edge=length(ellipse)+.11*(.21-diffuseColor.g)+.026*sin(vMapUv.x*62.);
      diffuseColor.a*=feather*${id === 1 ? "1." : "(1.-smoothstep(.4,.55,edge))"};
      float crown=smoothstep(.2,.92,vMapUv.y);
      diffuseColor.rgb*=.45+.67*crown;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.88,.91,.99),evening);
      diffuseColor.rgb+=vec3(.092,.075,.018)*crown*(1.-evening)*smoothstep(.29,.62,diffuseColor.g);
      #include <alphatest_fragment>`,
      );
  };
  const clock = (scene.userData.gust ??= { value: 0 });
  const ground = [];
  for (let d = 3; d < lap; d += 5) {
    if (reserved(route, d, 3) || bankHeight(d, id, route) < 0.38) continue;
    if (Math.cos(d * 0.29) < -0.56) continue;
    for (let k = 0; k < 3; k++) {
      const t = d + k * 0.91;
      const h = vary(0.62, 1.37);
      const tint = new T.Color(
        route?.scene === "ember" ? 0xf0af5f : 0xd9ebbf,
      ).multiplyScalar(vary(0.64, 1.23));
      ground.push([point(t, s * vary(8.45, 9.08), -0.035), h, t * 0.37, tint]);
    }
  }
  plantGroups(scene, ground, id, clock);
  wind(leaf, clock, 0.022);
  build(crowns, canopy, leaf);
  verge(scene, point, id, route, clock);
  wildflowers(scene, point, id, route, clock);
  if (rocks.length) {
    const g = new T.IcosahedronGeometry(1, 1),
      pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i),
        z = pos.getZ(i);
      const r = 1 + 0.16 * Math.sin(5 * x + 2 * y) * Math.cos(z * 8);
      pos.setXYZ(i, x * r, Math.min(0.69, y * r), z * r);
    }
    g.computeVertexNormals();
    build(
      rocks,
      g,
      new T.MeshLambertMaterial({ map: assets.granite || assets.sandstone }),
    );
  }
}
