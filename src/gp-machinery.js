import * as T from "three";
import { batch, box, rod, V, part, surface } from "./gp-parts.js";

// One set of draw calls per type. Each pod has its own upright transform,
// independent of the wheel's rotation or the slope of a suspension cable.
export function animated(root, name, group, count, pose) {
  batch(group);
  const surfaces = group.children.map(({ geometry, material }) => {
    const mesh = new T.InstancedMesh(geometry, material, count);
    mesh.name = name;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled = false;
    root.add(mesh);
    return mesh;
  });
  const frame = new T.Object3D();
  const update = (seconds) => {
    for (let i = 0; i < count; i++) {
      pose(frame, seconds, i);
      frame.updateMatrix();
      for (const mesh of surfaces) mesh.setMatrixAt(i, frame.matrix);
    }
    for (const mesh of surfaces) mesh.instanceMatrix.needsUpdate = true;
  };
  (root.userData.machines ??= []).push(update);
  update(0);
}
export function cableCars(root, lines, mat) {
  const model = new T.Group();
  const silver = mat(0xbac2c6),
    paint = mat(0xc73b19),
    glass = mat(0x182f45);
  rod(model, mat(0x273140), V(0, 0, 0), V(0, -1.78, 0), 0.083);
  box(model, silver, 0, -0.07, 0, 1.38, 0.27, 0.26);
  box(model, paint, 0, -3.48, 0, 3.08, 0.76, 2.36, 0.16);
  box(model, glass, 0, -2.52, 0, 3.04, 1.31, 2.28, 0.12);
  box(model, silver, 0, -1.81, 0, 3.22, 0.21, 2.49, 0.086);
  for (const s of [-1, 1]) {
    box(model, silver, s * 0.713, -2.57, 0, 0.084, 1.38, 2.32);
    box(model, paint, s * 1.45, -2.57, 0, 0.088, 1.38, 2.31);
    box(model, silver, 0, -3.22, s * 1.18, 2.99, 0.06, 0.048);
  }
  animated(root, "Cable car", model, lines.length, (g, time, i) => {
    const { at, heading } = lines[i];
    const angle = time * 0.111 + Math.floor(i / 2) * 0.91 + (i % 2) * Math.PI;
    const t = 0.5 + 0.465 * Math.cos(angle);
    g.position.copy(at(t));
    g.rotation.set(
      0.022 * Math.sin(angle * 3),
      heading,
      0.013 * Math.sin(angle * 2),
      "YXZ",
    );
  });
}
export function windFarm(root, hubs, chalk, copper, steel) {
  const rotor = new T.Group();
  for (let j = 0; j < 3; j++) {
    const a = (j * Math.PI * 2) / 3;
    const blade = (r, w) => [
      r * Math.cos(a) - w * Math.sin(a),
      r * Math.sin(a) + w * Math.cos(a),
      w * 0.45,
    ];
    const rows = [
      [0, 0.62],
      [5, 1.31],
      [17, 0.73],
      [24, 0.38],
      [27, 0.08],
    ].map(([r, w]) => [blade(r, -w), blade(r, w)]);
    surface(rotor, chalk, rows.slice(0, -1));
    surface(rotor, copper, rows.slice(-2));
  }
  part(rotor, new T.SphereGeometry(1.41, 12, 8), steel);
  animated(root, "Rotor", rotor, hubs.length, (g, t, i) => {
    g.position.copy(hubs[i]);
    g.rotation.z = i * 2.431 - t * (1.04 + 0.055 * Math.sin(i * 4));
  });
}
export function observation(root, centres, steel, ice, rose, chalk, ink, lamp) {
  const wheel = new T.Group(),
    pods = new T.Group();
  const angle = (i) => (i * Math.PI) / 16;
  const polar = (i, z) =>
    V(28 * Math.cos(angle(i)), 28 * Math.sin(angle(i)), z);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 32; j++) {
      rod(
        wheel,
        side > 0 ? rose : ice,
        polar(j, 2 * side),
        polar(j + 1, 2 * side),
        0.25,
      );
      rod(wheel, chalk, V(), polar(j, side * 2), 0.067);
      rod(wheel, steel, polar(j, side * 2), polar(j + 1, -side * 2), 0.105);
    }
  }
  part(wheel, new T.SphereGeometry(2.8, 16, 8), lamp);
  box(pods, ink, 0, -0.65, 0, 2.64, 2.89, 3.6, 0.34);
  box(pods, ice, 0, -0.36, 0, 2.68, 1.18, 3.67, 0.113);
  box(pods, rose, 0, -1.71, 0, 2.64, 0.17, 3.63);
  for (const x of [-0.62, 0.62]) box(pods, ink, x, -0.36, 0, 0.091, 1.32, 3.69);
  const spin = (t) => (t * Math.PI) / 73;
  animated(root, "Wheel rim", wheel, centres.length, (g, t, i) => {
    g.position.copy(centres[i]);
    g.rotation.z = spin(t);
  });
  animated(root, "Observation pod", pods, centres.length * 32, (g, t, i) => {
    const a = angle(i % 32) + spin(t);
    g.position
      .set(28 * Math.cos(a), 28 * Math.sin(a), 0)
      .add(centres[Math.floor(i / 32)]);
  });
}
