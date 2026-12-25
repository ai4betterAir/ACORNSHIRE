import {
  group,
  box,
  cyl,
  oval,
  bar,
  hoop,
  bake,
  V,
  courier,
  fabric,
} from "./world.js";
import { dressed } from "./locker.js";
const cream = "#fff2cf",
  dark = "#183449",
  gold = "#ffb719",
  metal = "#899698",
  leather = "#713517";
const { PI, sin, cos } = Math,
  tau = PI * 2;
export const smokeColour = (wear) =>
  wear.trail === "amber" ? "#ffaf18" : "#6be6ff";
// Local origin is the midpoint between the main wheels. Forward is -Z.
export function aircraft(scene, wear, look, preview = false) {
  const root = group(scene),
    body = group(root),
    twin = wear.aircraft === "kestrel",
    bi = wear.aircraft === "biplane";
  const paint = bi ? "#008c88" : twin ? "#275ba2" : "#e7471b",
    accent = bi ? "#fa6222" : twin ? "#ffd044" : "#008986";
  const half = twin ? 6.4 : bi ? 4.7 : 5.7;
  const propellers = [],
    ailerons = [],
    wheels = [];
  // Tapered shell with contrasting fuselage stripes and an open cockpit.
  const section = (u, v) => {
    const z = u * 7.26 - 2.94,
      r = 0.81 * (1 - 0.78 * u ** 1.46);
    return V(r * cos(tau * v), 1.69 + u * 0.27 + r * sin(tau * v) * 1.04, z);
  };
  for (const [lo, hi, c] of [
    [0, 0.055, paint],
    [0.055, 0.083, cream],
    [0.083, 0.097, gold],
    [0.097, 0.403, paint],
    [0.403, 0.417, gold],
    [0.417, 0.445, cream],
    [0.445, 0.54, paint],
    [0.54, 0.97, cream],
    [0.97, 1, paint],
  ])
    fabric(
      body,
      c,
      (u, v) => section(u, lo + (hi - lo) * v),
      24,
      Math.max(4, Math.ceil((hi - lo) * 48)),
    );
  oval(body, paint, 0, 1.95, 4.27, 0.2, 0.2, 0.38);
  const radial = (x, z, r, l, c) => {
    const m = cyl(body, c, x, 1.68, z, r, r, l, 32);
    m.rotation.x = PI / 2;
    return m;
  };
  if (twin) oval(body, paint, 0, 1.68, -2.91, 0.81, 0.84, 1.2);
  for (const x of twin ? [-2.39, 2.39] : [0]) {
    const r = twin ? 0.57 : 0.81,
      z = twin ? -2.41 : -3.23;
    if (twin) oval(body, paint, x, 1.68, -1, 0.59, 0.61, 2.2);
    radial(x, z + 0.28, r, 0.66, paint);
    radial(x, z + 0.47, r + 0.03, 0.1, gold);
    radial(x, z - 0.03, r + 0.045, 0.17, metal);
    radial(x, z - 0.133, r * 0.92, 0.055, dark);
    for (let i = 0; i < 10; i++)
      box(
        body,
        metal,
        x + cos((i * tau) / 10) * r * 0.62,
        1.68 + sin((i * tau) / 10) * r * 0.62,
        z - 0.171,
        0.09,
        0.11,
        0.075,
      );
    const spinner = group(root, x, 1.68, z - 0.24);
    oval(spinner, gold, 0, 0, -0.105, 0.32, 0.32, 0.41);
    const count =
      wear.engine === "speed" ? 4 : wear.engine === "torque" ? 3 : 2;
    for (let j = 0; j < count; j++) {
      const blade = group(spinner);
      blade.rotation.z = (j * tau) / count + 0.44;
      oval(blade, dark, 0, 0.81, 0, 0.118, 0.65, 0.044).rotation.y = 0.42;
      oval(blade, gold, 0, 1.4, 0, 0.078, 0.099, 0.04);
    }
    bake(spinner);
    propellers.push(spinner);
  }
  oval(body, leather, 0, 2.28, 0.05, 0.62, 0.23, 1.02);
  oval(body, dark, 0, 2.34, 0.02, 0.547, 0.206, 0.91);
  const windshield = oval(body, "#8de8ef", 0, 2.56, -0.73, 0.55, 0.52, 0.28);
  windshield.material.transparent = true;
  windshield.material.opacity = 0.6;
  hoop(body, metal, 0, 2.56, -0.72, 0.53, 0.036);
  const pilot = courier(root, dressed(look, wear), false);
  pilot.root.scale.setScalar(0.87);
  pilot.root.position.set(0, 1.52, 0.11);
  pilot.arms.forEach((a) => (a.rotation.x = 1.1));
  const tips = [];
  for (const side of [-1, 1]) {
    for (const upper of bi ? [false, true] : [false]) {
      const h = upper ? 3.39 : 1.35;
      const point = (u, v) => {
        const angle = v * tau,
          span = half * u,
          profile = 1 - 0.28 * u ** 2 - 0.23 * u ** 18;
        return V(
          side * span,
          h +
            span * 0.062 +
            profile * (0.137 * sin(angle) - 0.046 * cos(angle)),
          (upper ? -0.8 : -0.46) +
            u * u * 0.44 +
            profile * cos(angle) * (bi ? 0.85 : 1.14),
        );
      };
      for (const [a, b, c] of [
        [0, 0.656, paint],
        [0.656, 0.694, gold],
        [0.694, 0.76, paint],
        [0.76, 0.826, cream],
        [0.826, 0.866, paint],
        [0.866, 0.908, cream],
        [0.908, 1, accent],
      ]) {
        fabric(body, c, (u, v) => point(a + u * (b - a), v), 6, 18);
      }
      const tip = point(1, 0.25);
      oval(
        body,
        accent,
        tip.x,
        tip.y - 0.069,
        tip.z,
        0.19,
        0.098,
        bi ? 0.43 : 0.57,
      );
      oval(
        body,
        side < 0 ? "#ff2300" : "#54f797",
        side * (half + 0.17),
        tip.y,
        tip.z,
        0.084,
      );
      for (const u of [0.2, 0.36, 0.52, 0.62]) {
        bar(body, gold, point(u, 0.08), point(u, 0.4), 0.013);
      }
      if (!upper) {
        tips.push(tip);
        const flap = group(root, side * half * 0.683, h + half * 0.043, 0.61);
        box(
          flap,
          wear.foil === "sport" ? gold : paint,
          0,
          0,
          0,
          half * 0.48,
          0.096,
          0.38,
          0.042,
        ).rotation.z = side * 0.06;
        ailerons.push(flap);
        if (wear.foil === "lift")
          bar(body, cream, point(0.27, 0.46), point(0.94, 0.46), 0.087);
      }
    }
    if (bi) {
      for (const z of [-0.84, 0.16])
        bar(
          body,
          dark,
          V(side * 3.36, 1.51, z),
          V(side * 3.36, 3.65, z - 0.29),
          0.072,
        );
      bar(
        body,
        metal,
        V(side * 0.49, 1.51, 0),
        V(side * 3.36, 3.65, -0.27),
        0.022,
      );
      bar(
        body,
        metal,
        V(side * 0.39, 2, -1),
        V(side * 1.11, 3.4, -1.07),
        0.049,
      );
    }
    const wheel = group(root, side * 1.27, 0.43, -0.93);
    bar(body, dark, V(side * 0.37, 1.53, -0.25), wheel.position, 0.082);
    bar(body, metal, V(side * 0.62, 1.41, -1.44), wheel.position, 0.062);
    for (const [r, z, c] of [
      [0.43, 0.22, dark],
      [0.284, 0.24, metal],
      [0.16, 0.26, gold],
    ])
      cyl(wheel, c, 0, 0, 0, r, r, z, 22).rotation.z = PI / 2;
    bake(wheel);
    wheels.push(wheel);
    oval(body, paint, side * 0.92, 1.9, 3.65, 1.23, 0.096, 0.65);
    oval(body, cream, side * 1.62, 1.93, 3.71, 0.2, 0.082, 0.5);
    if (preview && wear.trail !== "clear")
      bar(
        body,
        smokeColour(wear),
        tips.at(-1),
        tips
          .at(-1)
          .clone()
          .add(V(0, 0, 3)),
        0.11,
      );
  }
  oval(body, accent, 0, 2.45, 3.94, 0.108, 1.03, 0.62).rotation.x = 0.3;
  oval(body, gold, 0, 2.58, 3.91, 0.124, 0.42, 0.25).rotation.x = 0.5;
  bar(body, dark, V(0, 1.87, 3.54), V(0, 0.24, 3.79), 0.052);
  cyl(body, dark, 0, 0.213, 3.79, 0.213, 0.213, 0.18).rotation.z = PI / 2;
  bake(body);
  function animate(p, t, land) {
    for (const m of propellers) m.rotation.z = t * 31 + p.power * 12;
    for (const m of wheels) m.rotation.x = (-t * p.v) / 0.43;
    ailerons.forEach(
      (a, i) =>
        (a.rotation.x = (i ? 1 : -1) * p.bank * 0.34 + (land ? 0.48 : 0)),
    );
    pilot.ribbon.rotation.y = 0.35 * sin(t * 8);
  }
  return { root, animate, tips };
}
