import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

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
    if (!m.isMesh || m.isInstancedMesh) continue;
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

export function surface(parent, mat, rows, cap = false) {
  const g = new T.BufferGeometry(),
    n = rows[0].length,
    idx = [];
  for (let i = 1; i < rows.length; i++)
    for (let j = 1; j < n; j++) {
      const k = i * n + j;
      idx.push(k - n - 1, k - n, k, k - n - 1, k, k - 1);
    }
  if (cap)
    for (const offset of [0, (rows.length - 1) * n])
      for (let i = 1; i < n - 1; i++)
        idx.push(offset, offset + i, offset + i + 1);
  g.setAttribute("position", new T.Float32BufferAttribute(rows.flat(2), 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return part(parent, g, mat);
}
export function loft(rows, steps = 4) {
  const out = [];
  for (let i = 0; i < rows.length - 1; i++)
    for (let j = 0; j < steps; j++) {
      const t = j / steps;
      out.push(
        rows[i].map((b, k) => {
          const a = rows[Math.max(i - 1, 0)][k],
            c = rows[i + 1][k],
            d = rows[Math.min(i + 2, rows.length - 1)][k];
          return (
            b +
            0.5 *
              t *
              (c -
                a +
                t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)))
          );
        }),
      );
    }
  return [...out, rows.at(-1)];
}
export function path(parent, m, points, r, steps = 12) {
  const arc = new T.CatmullRomCurve3(points.map((p) => V(...p)));
  part(parent, new T.TubeGeometry(arc, steps, r, 6, false), m);
}
export function mirror(half) {
  return [
    ...half
      .slice(1)
      .reverse()
      .map(([x, y, z]) => [-x, y, z]),
    ...half,
  ];
}
