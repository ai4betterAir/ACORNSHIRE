import {
  group,
  box,
  oval,
  cyl,
  hoop,
  bake,
  glow,
  courier,
  V,
  bar,
} from "./world.js";
import { dressed } from "./locker.js";
const brass = "#ffc03a",
  metal = "#607988",
  dark = "#092a43",
  cream = "#fff5d7",
  sea = "#28fff2",
  red = "#ff4e39";
const { PI, cos, sin } = Math;
export function submersible(parent, w, look) {
  const root = group(parent),
    hull = group(root),
    rotors = [];
  const racer = w.sub === "swiftfin",
    research = w.sub === "limpet";
  const paint = racer ? "#fc5032" : research ? "#09b4aa" : "#ffae13";
  const length = racer ? 2.65 : research ? 2.1 : 2.33,
    width = research ? 1.43 : 1.21;
  const ring = (g, x, y, z, r, c, t = 0.076) => hoop(g, c, x, y, z, r, t);
  oval(hull, paint, 0, 1.48, 0.18, width, 1.11, length);
  oval(hull, dark, 0, 1.16, 0.37, width * 1.008, 0.98, length * 0.92);
  oval(hull, cream, 0, 1.48, 0.19, width * 1.017, 0.88, length * 0.98);
  for (const z of [-0.64, 0.62]) {
    const hoop = ring(hull, 0, 1.47, z, 1.06, dark, 0.07);
    hoop.scale.x = width * 0.93;
  }
  const shell = oval(hull, "#50c8eb", 0, 1.74, -1.06, 1.03, 1.04, 1.32);
  shell.material.transparent = true;
  shell.material.opacity = 0.37;
  shell.material.roughness = 0.09;
  shell.material.depthWrite = false;
  ring(hull, 0, 1.72, -1.1, 1.02, dark, 0.102);
  ring(hull, 0, 1.72, -1.19, 1.02, brass, 0.045);
  const pilot = courier(root, dressed(look, w), false);
  pilot.root.scale.setScalar(0.57);
  pilot.root.position.set(0, 1.1, -1.49);
  pilot.arms.forEach((a) => (a.rotation.x = 1.08));
  pilot.legs.forEach((a) => (a.rotation.x = 1.35));
  box(hull, dark, 0, 1.21, -1.96, 1.28, 0.2, 0.32, 0.05);
  cyl(hull, metal, 0, 2.63, 0.14, 0.5, 0.66, 0.21, 24);
  cyl(hull, paint, 0, 2.77, 0.14, 0.4, 0.47, 0.13, 24);
  const sensor =
    w.sonar === "decoder" ? brass : w.sonar === "broad" ? sea : cream;
  cyl(hull, dark, 0, 3.01, 0.2, 0.08, 0.1, 0.53);
  cyl(
    hull,
    sensor,
    0,
    3.26,
    0.2,
    w.sonar === "broad" ? 0.58 : 0.35,
    0.31,
    0.12,
  );
  const blades = w.jet === "turboJet" ? 6 : w.jet === "anchorJet" ? 5 : 4;
  function turbine(x, y, z, r) {
    ring(hull, x, y, z, r, dark, 0.135);
    ring(hull, x, y, z + 0.095, r, metal, 0.074);
    ring(
      hull,
      x,
      y,
      z + 0.142,
      r * 0.915,
      w.jet === "turboJet" ? red : sea,
      0.032,
    );
    const spinner = group(root, x, y, z);
    for (let j = 0; j < blades; j++) {
      const blade = group(spinner);
      blade.rotation.z = (2 * PI * j) / blades;
      const m = box(
        blade,
        brass,
        0,
        r * 0.5,
        0,
        r * 0.38,
        r * 0.75,
        0.088,
        0.028,
      );
      m.rotation.y = 0.49;
    }
    oval(spinner, metal, 0, 0, 0.08, r * 0.31, r * 0.31, 0.22);
    bake(spinner);
    rotors.push(spinner);
  }
  if (!research) turbine(0, 1.49, length + 0.12, racer ? 0.59 : 0.75);
  for (const k of [-1, 1]) {
    const x = k * (width + 0.1);
    const fin = box(
      hull,
      paint,
      x,
      1.35,
      0.86,
      racer ? 2.29 : 1.24,
      0.14,
      racer ? 1.44 : 1.81,
      0.053,
    );
    fin.rotation.y = k * (racer ? 0.59 : 0.19);
    if (research) {
      oval(hull, dark, x, 1.5, 1.31, 0.54, 0.56, 0.95);
      turbine(x, 1.51, 2.02, 0.52);
    }
    const tankColor =
      w.tank === "fastTank" ? red : w.tank === "trimTank" ? sea : cream;
    oval(hull, tankColor, x, 0.96, 0, 0.32, 0.32, 1.59);
    for (const a of [-0.68, 0.68]) ring(hull, x, 0.96, a, 0.31, dark, 0.04);
    for (const z of [-1.11, 1.31])
      bar(hull, metal, V(k * 0.67, 0.29, z), V(k * 0.86, 0.89, z), 0.072);
    box(hull, dark, k * 0.69, 0.23, 0.22, 0.22, 0.21, 3.71, 0.071);
    box(hull, paint, k * 0.69, 0.26, 0.16, 0.232, 0.06, 3.03);
    const f = box(
      hull,
      paint,
      k * 0.46,
      2.17,
      1.55,
      0.135,
      racer ? 1.48 : 1.02,
      0.92,
      0.05,
    );
    f.rotation.z = -0.36 * k;
    f.rotation.x = 0.35;
    box(hull, cream, k * 0.64, 2.48, 1.78, 0.16, 0.13, 0.76).rotation.z =
      -0.36 * k;
    for (const [z, c] of [
      [-1.53, cream],
      [1.54, k > 0 ? sea : red],
    ]) {
      const a = group(hull, k * 0.91, 1.56, z);
      cyl(a, dark, 0, 0, 0, 0.216, 0.216, 0.37).rotation.x = PI / 2;
      oval(a, c, 0, 0, 0.19 * Math.sign(z), 0.16, 0.16, 0.08);
      glow(root, k * 0.91, 1.56, z + 0.25 * Math.sign(z), 0.9, c, 0.83);
    }
    if (research) {
      bar(hull, metal, V(x, 0.92, -0.98), V(x, 0.65, -2.43), 0.096);
      box(hull, brass, x, 0.63, -2.52, 0.31, 0.37, 0.42, 0.068);
    }
  }
  for (let i = 0; i < 10; i++) {
    const a = (PI * i) / 5;
    oval(hull, cream, 1.04 * cos(a), 1.72 + 1.04 * sin(a), -1.22, 0.055);
  }
  bake(hull);
  const cell = group(root, 0, 2.37, 1.37);
  box(cell, dark, 0, 0, 0, 0.85, 0.69, 0.84, 0.09);
  for (let j = -1; j <= 1; j++)
    box(cell, brass, 0.22 * j, 0, 0.436, 0.118, 0.44, 0.052);
  const vial = group(root, 0.85, 2.28, 0.66);
  cyl(vial, sea, 0, 0, 0, 0.19, 0.19, 0.79);
  cyl(vial, dark, 0, 0.43, 0, 0.21, 0.21, 0.13);
  vial.visible = cell.visible = false;
  return { root, rotors, cell, vial };
}
