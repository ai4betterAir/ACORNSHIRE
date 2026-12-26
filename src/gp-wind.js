import * as T from "three";
import { lap } from "./gp-model.js";
import { bankHeight, uphill } from "./gp-landmarks.js";
import { reserved } from "./gp-venues.js";

// A clump is a spiral of folded, tapered blades. One buffer serves a whole
// verge. Only the tips bend. World-space wind keeps adjacent plants in phase.
function tuft(broad) {
  const positions = [],
    tones = [];
  const at = (a, r, h, w) => [
    r * Math.cos(a) - w * Math.sin(a),
    h,
    r * Math.sin(a) + w * Math.cos(a),
  ];
  function tri(a, b, c, k) {
    for (const p of [a, b, c]) {
      positions.push(...p);
      const t = (0.39 + 0.85 * p[1]) * k;
      tones.push(t, t, t * 0.89);
    }
  }
  for (let n = 0; n < (broad ? 36 : 22); n++) {
    const a = n * 2.39996,
      r = Math.sqrt((n + 0.5) / (broad ? 36 : 22));
    const high = 0.98 - 0.48 * r + 0.21 * Math.sin(a * 4);
    const w = broad ? 0.075 : 0.028;
    const foot = at(a, r * 0.27, 0, 0),
      left = at(a, r * 0.56, high * 0.67, w),
      ridge = at(a, r * 0.52, high * 0.71, 0),
      right = at(a, r * 0.56, high * 0.67, -w),
      tip = at(a, r * 0.94, high, 0);
    tri(foot, left, ridge, 0.84);
    tri(foot, ridge, right, 1.11);
    tri(ridge, left, tip, 0.98);
    tri(ridge, tip, right, 1.23);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(tones, 3));
  g.computeVertexNormals();
  return g;
}
export function wind(material, clock, amount) {
  const previous = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + "-gust-" + amount;
  material.onBeforeCompile = function (s, renderer) {
    previous.call(this, s, renderer);
    s.uniforms.gust = clock;
    s.vertexShader =
      "uniform float gust;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
   #include <begin_vertex>
   float phase=dot(instanceMatrix[3].xz,vec2(.24,.087));
   float tipWeight=${amount < 0.1 ? "pow(clamp(position.y+.5,0.,1.),2.)" : "position.y*position.y"};
   transformed.x+=${amount.toFixed(3)}*tipWeight*(sin(phase+gust*1.74)+.37*sin(gust*3.73+phase*2.));
   `,
      );
  };
}
export function verge(scene, point, id, route, clock) {
  const small = [],
    large = [];
  const colours = [
    [0x89a542, 0x587734, 0x98b657],
    [0x9a952e, 0x799257, 0xaf8128],
    [0xd4a355, 0x937439, 0x98904d],
    [0x326652, 0x365843, 0x456b56],
  ][id];
  for (let d = 0; d < lap; d += 2) {
    if (reserved(route, d) || bankHeight(d, id, route) < 0.39) continue;
    const mix = Math.sin(d * 0.173) + 0.42 * Math.cos(d * 3.7);
    if (mix < -0.67) continue;
    for (let j = 0; j < 3; j++) {
      const seed = d * 1.761 + j * 2.38,
        b = j === 2;
      const h = (b ? 0.97 : 0.57) + 0.24 * mix + 0.14 * Math.sin(seed);
      const x = uphill(id) * ((b ? 9.85 : 8.84) + 0.3 * Math.sin(seed * 3));
      const m = new T.Matrix4().makeRotationY(seed);
      m.scale(new T.Vector3(h * (b ? 0.95 : 0.72), h * 1.32, h * 0.76));
      m.setPosition(point(d + j * 0.68, x, -0.11));
      (b ? large : small).push([
        m,
        new T.Color(colours[(d + j) % 3]).multiplyScalar(
          0.83 + 0.21 * Math.cos(seed),
        ),
      ]);
    }
  }
  for (const group of [small, large]) {
    if (!group.length) continue;
    const m = new T.MeshLambertMaterial({
      vertexColors: true,
      side: T.DoubleSide,
    });
    wind(m, clock, 0.175);
    const mesh = new T.InstancedMesh(tuft(group === large), m, group.length);
    group.forEach(([matrix, color], i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, color);
    });
    mesh.name = group === large ? "Roadside shrubs" : "Grass";
    mesh.receiveShadow = true;
    scene.add(mesh);
  }
}

// Build folded, shaded petals and seed heads in small drifts instead of a
// repeated flat flower texture. Groups stay on the landward verge.
export function wildflowers(scene, point, id, route, clock) {
  const positions = [],
    tones = [];
  const palette = [
    [0xffd382, 0xff816e, 0xfff3df],
    [0xf4b143, 0xf4da78, 0xe46d3b],
    [0xf5de97, 0xe49848, 0xe7c37a],
    [0xbba8ec, 0x7385bd, 0x80b5c0],
  ][id];
  function tri(a, b, c, color) {
    positions.push(...a, ...b, ...c);
    for (const factor of [0.65, 1, 0.86])
      tones.push(...new T.Color(color).multiplyScalar(factor).toArray());
  }
  for (let j = 0; j < 10; j++) {
    const x = 0.75 * Math.cos(2.4 * j),
      z = 0.52 * Math.sin(3.8 * j),
      h = 0.56 + 0.36 * Math.sin(j * 1.3) ** 2;
    const centre = [x, h, z],
      leaf = [x + 0.18, h * 0.78, z + 0.05];
    tri([x - 0.02, 0, z], [x + 0.025, 0, z], centre, 0x59733b);
    tri([x, h * 0.34, z], leaf, [x + 0.06, h * 0.52, z + 0.04], 0x89a045);
    const petal = (a, r, dy) => [
      x + Math.cos(a) * r,
      h + dy,
      z + Math.sin(a) * r,
    ];
    for (let k = 0; k < 5; k++) {
      const a = k * 1.257 + j;
      tri(
        centre,
        petal(a, 0.087, 0.03),
        petal(a + 0.91, 0.102, 0.058),
        palette[j % 3],
      );
      tri(
        centre,
        petal(a + 0.91, 0.102, 0.058),
        petal(a + 0.35, 0.069, 0.096),
        palette[(j + 1) % 3],
      );
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(tones, 3));
  g.computeVertexNormals();
  const mat = new T.MeshLambertMaterial({
    side: T.DoubleSide,
    vertexColors: true,
  });
  wind(mat, clock, 0.14);
  const instances = [];
  for (let d = 7; d < lap - 3; d += 4) {
    if (
      reserved(route, d) ||
      bankHeight(d, id, route) < 0.45 ||
      Math.sin(0.172 * d) + Math.cos(0.059 * d) < (id === 2 ? 0.56 : 0)
    )
      continue;
    for (let j = 0; j < 3; j++) {
      const phase = d * 1.237 + j * 1.72;
      const m = new T.Matrix4().makeRotationY(phase);
      m.scale(new T.Vector3(0.82, 1.16 + 0.28 * Math.sin(phase), 0.76));
      m.setPosition(
        point(
          d + j * 1.18,
          uphill(id) * (9.35 + 0.64 * Math.cos(phase)),
          -0.14,
        ),
      );
      instances.push(m);
    }
  }
  if (!instances.length) {
    g.dispose();
    mat.dispose();
    return;
  }
  const mesh = new T.InstancedMesh(g, mat, instances.length);
  mesh.name = "Wildflowers";
  mesh.receiveShadow = true;
  instances.forEach((m, i) => mesh.setMatrixAt(i, m));
  scene.add(mesh);
}
