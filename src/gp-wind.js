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
