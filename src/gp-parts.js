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
