import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { V, part, box, rod } from "./gp-cars.js";
import { lap } from "./gp-model.js";

// Leave the other shoulder open to the water. Fade the land into the
// reservoir at the viaducts instead of ending a cliff abruptly in mid-air.
export const stations = [110, 442, 878];
export const uphill = (id) => (id % 2 ? 1 : -1);
const spans = [
  [
    [350, 399],
    [788, 844],
  ],
  [
    [430, 527],
    [1086, 1160],
  ],
  [
    [312, 422],
    [658, 802],
    [1172, 1332],
  ],
  [
    [539, 698],
    [1190, 1341],
    [1665, 1730],
  ],
];
function shore(d, id) {
  const gap = Math.min(...spans[id].map(([a, b]) => Math.max(a - d, d - b)));
  return T.MathUtils.smoothstep(gap, -12, 29);
}
export function bankHeight(d, id) {
  return (
    shore(d, id) *
    ([1.85, 3.1, 0.85, 0.48][id] +
      [0.66, 1.3, 0.45, 0.08][id] *
        Math.sin((d / lap) * Math.round(lap * 0.0075) * 2 * Math.PI))
  );
}

export function banks(scene, assets, point, id) {
  const s = uphill(id),
    batches = new Map();
  // All faces share the same distance samples, including the last/first join.
  function section(d) {
    const t = (2 * Math.PI * d) / lap;
    const h = bankHeight(d, id),
      f = shore(d, id),
      offset = 0.68 * Math.sin(39 * t) + 0.28 * Math.cos(75 * t);
    const at = (x, y) => point(d, s * x, y);
    const ledge = 11.9 + offset;
    const row = [
      point(d, -s * 8.12, -0.06),
      point(d, -s * 7.34, -0.016),
      at(7.34, -0.016),
      at(8.12, -0.06),
      at(ledge, -0.21),
      at(ledge + 0.17, h),
      at(14, h - 0.04),
    ];
    const free = frontage(d, id);
    const top =
      ([5, 13, 23, 0][id] +
        [2, 4, 11, 0][id] * Math.sin(t * 5) +
        1.65 * Math.sin(17 * t) +
        offset) *
      f;
    for (let k = 1; k <= 7; k++) {
      const noise =
        0.49 * Math.sin(117 * t + k) + 0.82 * Math.sin(t * 39 + k * 0.3);
      const rise = [0, 0.09, 0.24, 0.29, 0.56, 0.61, 0.94, 1][k];
      row.push(
        at(
          14 + k * 1.28 + noise,
          h -
            0.04 +
            rise * top * (free + (1 - free) * T.MathUtils.smoothstep(k, 5, 7)) +
            noise * 0.5,
        ),
      );
    }
    row.push(at(28, -13));
    return row;
  }
  function ribbon(key, a, b, c, e, u, v, y, z, scale) {
    if (!batches.has(key)) batches.set(key, { pos: [], uv: [] });
    const { pos, uv } = batches.get(key);
    for (const p of [a, b, c, b, e, c]) pos.push(p.x, p.y, p.z);
    // Project vertical faces by their real height, including the far bank
    // seen from the opposite side of the water.
    if (scale) {
      for (const p of [a, b, c, b, e, c])
        uv.push(
          p === a || p === b ? u : v,
          p.y / scale + (p === a || p === c ? y : z),
        );
    } else uv.push(u, y, u, z, v, y, u, z, v, z, v, y);
  }
  let prev = section(0);
  for (let d = 0; d < lap; d += 2) {
    const next = section(d + 2);
    for (let j = 0; j < prev.length - 1; j++) {
      if (j === 1) continue;
      const cliff = j >= 6 && id !== 3;
      const wall = j === 4 || (j > 4 && id === 3);
      const key = wall
        ? "stone"
        : cliff
          ? id === 2
            ? "sandstone"
            : "granite"
          : "ground";
      const scale = cliff ? (id === 2 ? 27 : 13) : wall ? 4 : 5;
      const v = cliff ? (j - 6) * 0.06 : 0;
      const h = cliff ? 0.06 : wall ? 0.024 : 0.73;
      ribbon(
        key,
        prev[j],
        prev[j + 1],
        next[j],
        next[j + 1],
        d / scale,
        (d + 2) / scale,
        v,
        v + h,
        cliff || wall ? scale : 0,
      );
    }
    prev = next;
  }
  for (const [key, { pos, uv }] of batches) {
    const map = assets[key];
    map.wrapS = map.wrapT = T.MirroredRepeatWrapping;
    map.anisotropy = 4;
    const geom = new T.BufferGeometry();
    geom.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geom.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geom.computeVertexNormals();
    const base = new T.MeshLambertMaterial({
      map,
      side: T.DoubleSide,
      color:
        key === "ground"
          ? [0xbfd18c, 0xbfcd9d, 0xffbb92, 0x777785][id]
          : 0xffffff,
    });
    const mesh = part(scene, geom, base);
    mesh.castShadow = mesh.receiveShadow = true;
  }
}

const plots = [
  [44, 72, 156, 246, 275, 463, 567, 681, 758, 889, 981, 1035, 1144],
  [56, 135, 265, 365, 565, 736, 853, 989, 1197, 1366],
  [51, 82, 284, 447, 537, 851, 955, 1067, 1126, 1390, 1552],
  [
    36, 64, 92, 163, 261, 291, 321, 373, 456, 739, 817, 868, 928, 958, 1037,
    1138, 1164, 1368, 1440, 1470, 1543, 1631, 1755,
  ],
];

export function frontage(d, id) {
  const distance = Math.min(
    ...plots[id].map((p) => Math.min(Math.abs(d - p), lap - Math.abs(d - p))),
  );
  return T.MathUtils.smoothstep(distance, 10, 24);
}
export function landmarks(scene, root, id, point, mat, assets) {
  const dark = mat(0x23272c),
    wood = mat(0x593828),
    cream = mat(0xefe7d4);
  const light = (color) =>
    new T.MeshBasicMaterial({ color, side: T.DoubleSide });
  const led = light(0xf6faff),
    lamp = light(0xffc578);
  const faces = [],
    map = assets[["villa", "lodge", "workshop", "warehouse"][id]];
  map.anisotropy = 8;
  // Build the textured facades as volumes, with overhanging roofs and piers.
  // Only the mapped shells need their own UV-preserving batch.
  function building(p, yaw, w, h, depth, style = id) {
    const group = new T.Group();
    group.position.copy(p);
    group.rotation.y = yaw;
    group.updateMatrix();
    const shell = new T.BoxGeometry(w, h, depth);
    shell.translate(0, h / 2, 0);
    shell.applyMatrix4(group.matrix);
    faces.push(shell);
    const roof = [mat(0x994528), mat(0x514f4c), mat(0x783b27), dark][style];
    box(group, mat(0x6e6358), 0, -1.36, 0, w + 0.3, 2.76, depth + 0.32);
    box(group, dark, 0, h, 0, w + 0.53, 0.26, depth + 0.72);
    if (style < 2) {
      const pitch = style === 1 ? 0.46 : 0.22;
      const rise = (w / 2) * Math.tan(pitch);
      const tri = new T.BufferGeometry().setFromPoints([
        V(-w / 2, h, 0),
        V(0, h + rise, 0),
        V(w / 2, h, 0),
      ]);
      tri.computeVertexNormals();
      for (const sign of [-1, 1]) {
        part(
          group,
          tri.clone(),
          style ? wood : cream,
          0,
          0,
          (sign * depth) / 2,
        );
        box(
          group,
          roof,
          sign * w * 0.25,
          h + rise * 0.5,
          0,
          (w * 0.5 + 1.2) / Math.cos(pitch),
          0.32,
          depth + 1.5,
        ).rotation.z = -sign * pitch;
        box(
          group,
          style ? wood : cream,
          sign * w * 0.25,
          h + rise * 0.5,
          depth / 2 + 0.76,
          (w * 0.5 + 1.2) / Math.cos(pitch),
          0.22,
          0.16,
        ).rotation.z = -sign * pitch;
      }
      box(
        group,
        mat(0x796455),
        -w * 0.29,
        h + rise * 0.5,
        0,
        0.92,
        rise + 1.6,
        0.93,
      );
    }
    const level = style === 2 ? h * 0.68 : h * 0.49;
    const trim = [cream, wood, dark, dark][style];
    box(group, trim, 0, level, depth / 2 + 0.56, w + 0.6, 0.21, 1.43);
    for (let n = 0; n <= 4; n++) {
      const x = (n / 4 - 0.5) * w;
      box(group, trim, x, level / 2, depth / 2 + 1, 0.18, level, 0.18);
      if (style === 3)
        box(group, lamp, x, level * 0.69, depth / 2 + 1.12, 0.21, 0.47, 0.16);
    }
    if (style < 2)
      for (const y of [0.41, 0.97])
        box(group, dark, 0, level + y, depth / 2 + 1.23, w, 0.063, 0.07);
    if (style === 3)
      box(group, lamp, 0, h - 0.27, depth / 2 + 0.1, w, 0.072, 0.1);
    for (const obj of [...group.children]) {
      obj.applyMatrix4(group.matrix);
      root.add(obj);
    }
  }
  for (const d of plots[id]) {
    const side = uphill(id),
      normal = point(d, -side).sub(point(d));
    const p = point(d, side * 18.2, bankHeight(d, id) - 0.12);
    building(
      p,
      Math.atan2(normal.x, normal.z),
      [17, 13, 20, 21][id] + 2 * Math.sin(d),
      [8, 7, 6, 10][id] + Math.sin(d * 3),
      9,
    );
  }
  if (id === 0)
    for (const d of stations) {
      const p = point(d - 7, 34, 0.33);
      building(p, d * 0.31, 7.2, 3.9, 5);
    }
  const front = part(
    scene,
    mergeGeometries(faces),
    new T.MeshBasicMaterial({ map }),
  );
  front.castShadow = true;

  if (id === 1) {
    for (const d of [115, 365, 739, 1015, 1355]) {
      const a = point(d - 27, -39, 14),
        b = point(d + 11, 14, 22);
      for (const foot of [a, b]) {
        rod(root, dark, V(foot.x, -5, foot.z), foot, 0.41, 8, 0.23);
        box(root, dark, foot.x, foot.y, foot.z, 1, 1, 5);
      }
      for (const z of [-2, 2]) {
        const start = a.clone().add(V(0, 0, z)),
          end = b.clone().add(V(0, 0, z));
        rod(root, dark, start, end, 0.048, 5);
        for (const u of [0.19, 0.67]) {
          const top = start.clone().lerp(end, u + 0.052 * z),
            c = top.clone().add(V(0, -2.45, 0));
          rod(root, dark, top, c, 0.069, 5);
          box(root, mat(0xb32816), ...c.toArray(), 2.36, 1.96, 1.94, 0.19);
          box(root, mat(0x183044), c.x, c.y + 0.17, c.z, 2.41, 1.12, 2, 0.12);
          box(root, cream, c.x, c.y + 1, c.z, 2.45, 0.18, 2.09);
        }
      }
    }
  }
  if (id === 3) {
    const steel = mat(0x505866);
    for (let d = 0; d < lap; d += 20) {
      const cold = d % 40 === 0,
        x = cold ? -7.99 : 8.14;
      const a = point(d, x, -0.23),
        b = point(d, x, cold ? 9.3 : 5.2);
      rod(root, steel, a, b, 0.126, 8, 0.081);
      const lampHead = new T.Group();
      lampHead.position.copy(b);
      const n = point(d - 1).sub(point(d));
      lampHead.rotation.y = Math.atan2(n.x, n.z) + (cold ? 0.63 : -0.8);
      lampHead.rotation.x = 0.37;
      if (cold) {
        box(lampHead, dark, 0, 0, 0, 1.96, 1.23, 0.19);
        for (let j = -2; j < 3; j++)
          for (let k = -1; k < 2; k++)
            box(lampHead, led, j * 0.38, k * 0.39, 0.109, 0.315, 0.323, 0.06);
      } else {
        box(lampHead, steel, 0, 0, 0, 0.62, 0.14, 0.59);
        box(lampHead, lamp, 0, -0.3, 0, 0.39, 0.57, 0.38);
      }
      lampHead.updateMatrix();
      for (const obj of [...lampHead.children]) {
        obj.applyMatrix4(lampHead.matrix);
        root.add(obj);
      }
    }
    // A high crossing above the waterfront. The lowest girder clears the race gantry.
    const centre = point(162, 0, 12);
    const span = (u, v, z = 0) => centre.clone().add(V(u, v, z));
    box(root, steel, ...centre.toArray(), 527, 2, 12);
    for (const z of [-5.7, 5.7]) {
      rod(root, led, span(-263, 1, z), span(263, 1, z), 0.13);
      for (const u of [-72, 52, 180, -199]) {
        const top = span(u, 39, z * 0.28);
        rod(root, cream, span(u, 0, z), top, 1.71, 8, 0.74);
        rod(root, led, span(u, 0, z + Math.sign(z) * 1.47), top, 0.19, 6);
        rod(root, steel, span(u, -31, z), span(u, -0.75, z), 2.12);
        for (let k = 1; k <= 8; k++)
          for (const sign of [-1, 1])
            rod(
              root,
              led,
              span(u, 21 + 2 * k, z * 0.33),
              span(u + sign * (7 + 7 * k), 1, z),
              0.086,
              4,
            );
      }
    }
  }
}
