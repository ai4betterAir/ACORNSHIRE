import { group, box, cyl, oval, hoop, bake, V, courier, bar } from "./world.js";
import { dressed } from "./locker.js";
const gold = "#ffb71b",
  black = "#132637",
  rubber = "#192027",
  steel = "#75818a",
  white = "#fff3ce",
  red = "#e72712";
const { PI, cos, sin } = Math;
export function crate(g, x, y, z) {
  const c = group(g, x, y, z);
  box(c, "#995432", 0, 0, 0, 1.34, 0.82, 0.76, 0.045);
  for (let side of [-1, 1]) {
    box(c, gold, side * 0.43, 0, 0, 0.094, 0.86, 0.78);
    box(c, white, 0, 0, side * 0.391, 0.44, 0.35, 0.03);
  }
  bake(c);
  return c;
}
function tyre(parent, x, z, wear) {
  const hub = group(parent, x, 0.59, z),
    wheel = group(hub),
    s = Math.sign(x);
  const width = wear.tread === "paddle" ? 0.61 : 0.48;
  for (const [r, w, c] of [
    [0.545, width, rubber],
    [0.35, width + 0.03, black],
    [0.31, width + 0.06, steel],
    [0.236, width + 0.08, black],
    [0.122, width + 0.12, gold],
  ])
    cyl(wheel, c, 0, 0, 0, r, r, w, 28).rotation.z = PI / 2;
  for (let i = 0; i < 18; i++) {
    const a = (i * PI) / 9;
    const m = box(
      wheel,
      wear.tread === "stone" ? "#44474a" : "#262f35",
      0,
      cos(a) * 0.551,
      sin(a) * 0.551,
      width + 0.026,
      0.105,
      wear.tread === "paddle" ? 0.07 : 0.125,
    );
    m.rotation.set(
      a,
      wear.tread === "stone" ? (i % 2 ? 0.35 : -0.35) : 0.08,
      0,
    );
    if (i % 3 === 0)
      cyl(
        wheel,
        white,
        s * (width * 0.5 + 0.054),
        0.186 * cos(a),
        0.186 * sin(a),
        0.029,
        0.029,
        0.052,
        6,
      ).rotation.z = PI / 2;
  }
  bake(wheel);
  return { hub, wheel, x, z };
}
export function truck(parent, w, look) {
  const root = group(parent),
    body = group(root),
    frame = group(body),
    wheels = [];
  const large = w.rig === "hauler",
    sport = w.rig === "viper",
    color = large ? "#08817b" : sport ? "#e74b21" : "#ffa818";
  const back = large ? 3.41 : 2.18,
    front = large ? -2.74 : -2.23,
    span = large ? 1.37 : 1.26;
  const cabin = large ? -0.68 : 0,
    top = large ? 3.05 : sport ? 2.58 : 2.87;
  const block = (c, x, y, z, W, H, D, r = 0) =>
    box(frame, c, x, y, z, W, H, D, r);
  block(black, 0, 0.76, (back + front) * 0.5, 1.97, 0.39, back - front, 0.08);
  block(color, 0, 1.12, cabin, 2.16, 0.57, 3.89, 0.11);
  block(color, 0, 1.49, cabin - 1.49, 2.16, 0.37, 1.21, 0.12);
  block(white, 0, 1.68, cabin - 1.49, 0.57, 0.036, 1.08);
  block(black, 0, 1.12, front + 0.083, 2.19, 0.73, 0.25, 0.1);
  for (let i = -3; i <= 3; i++)
    block(steel, i * 0.17, 1.2, front - 0.055, 0.063, 0.36, 0.07);
  for (const z of [front, back]) {
    block(black, 0, 0.83, z, 2.61, 0.25, 0.28, 0.054);
    block(steel, 0, 0.7, z, 1.31, 0.23, 0.32, 0.045);
  }
  if (!sport) block(color, 0, top, cabin + 0.08, 2.25, 0.17, 1.98, 0.09);
  const glass = block(
    "#83d4df",
    0,
    2.07,
    cabin - 0.83,
    1.91,
    top - 1.67,
    0.055,
  );
  glass.material.transparent = true;
  glass.material.opacity = 0.32;
  glass.rotation.x = -0.17;
  for (const side of [-1, 1]) {
    const x = side * span;
    for (const z of large ? [-1.78, 1.07, 2.44] : [-1.4, 1.39]) {
      wheels.push(tyre(root, x, z, w));
      block(black, x, 1.29, z, 0.62, 0.172, 1.4, 0.065);
      bar(
        frame,
        w.shocks === "raceKit" ? red : w.shocks === "comfort" ? gold : steel,
        V(x, 0.61, z),
        V(x * 0.68, 1.47, z + 0.26),
        0.089,
      );
    }
    bar(
      frame,
      black,
      V(side, 1.32, cabin - 1.01),
      V(side, top, cabin - 0.71),
      0.073,
    );
    bar(
      frame,
      black,
      V(side, 1.3, cabin + 1.01),
      V(side, top, cabin + 0.85),
      0.083,
    );
    bar(
      frame,
      black,
      V(side, top, cabin - 0.71),
      V(side, top, cabin + 0.85),
      0.071,
    );
    bar(
      frame,
      black,
      V(side, top, cabin + 0.85),
      V(side, 1.4, back - 0.25),
      0.083,
    );
    block(color, side * 1.046, 1.45, cabin, 0.161, 0.42, 1.75, 0.045);
    block(white, side * 1.14, 1.417, cabin, 0.032, 0.105, 1.68);
    block(black, side * 1.142, 1.52, cabin + 0.4, 0.045, 0.061, 0.27);
    block(black, side * 1.29, 2.02, cabin - 0.76, 0.363, 0.261, 0.154, 0.053);
    block(steel, side * 1.18, 0.64, cabin, 0.33, 0.131, 1.393);
    cyl(
      frame,
      white,
      side * 0.837,
      1.22,
      front - 0.044,
      0.204,
      0.204,
      0.092,
      22,
    ).rotation.x = PI / 2;
    block(red, side * 0.97, 1.19, back, 0.223, 0.37, 0.084, 0.027);
    block(white, side * 0.97, 1.29, back + 0.055, 0.183, 0.062, 0.029);
    block(
      color,
      side * 1.039,
      1.29,
      (back + cabin + 1) / 2,
      0.142,
      0.55,
      back - cabin - 1,
    );
    block(black, side * 0.48, 1.23, cabin + 0.212, 0.7, 0.28, 0.83, 0.074);
    block(black, side * 0.48, 1.63, cabin + 0.59, 0.67, 0.99, 0.2, 0.079);
  }
  block(color, 0, 1.21, back - 0.1, 2.22, 0.54, 0.164, 0.05);
  block(black, 0, 1.22, back + 0.011, 0.74, 0.31, 0.061);
  for (let i = -2; i <= 2; i++)
    block(gold, i * 0.113, 1.21, back + 0.049, 0.06, 0.163, 0.021);
  block(black, 0, top, cabin - 0.73, 2.17, 0.159, 0.146);
  block(black, 0, top, cabin + 0.817, 2.17, 0.14, 0.14);
  block(black, 0, top + 0.145, cabin - 0.561, 1.73, 0.166, 0.22, 0.042);
  for (let i = -4; i <= 4; i++)
    block(white, i * 0.172, top + 0.146, cabin - 0.679, 0.132, 0.108, 0.026);
  if (large) {
    for (let side of [-1, 1])
      cyl(frame, steel, side * 0.907, 2.03, 0.583, 0.116, 0.116, 2.59);
  } else {
    const spare = tyre(body, 0, back + 0.19, w);
    spare.hub.rotation.y = PI / 2;
    spare.hub.position.y = 1.56;
  }
  const reel =
    w.cable === "auto" ? gold : w.cable === "steel" ? steel : "#a54327";
  cyl(frame, reel, 0, 1, front - 0.176, 0.154, 0.154, 0.69).rotation.z = PI / 2;
  hoop(frame, gold, 0, 0.86, front - 0.33, 0.112, 0.036);
  const rider = courier(body, dressed(look, w), false);
  rider.root.scale.setScalar(0.72);
  rider.root.position.set(-0.425, 0.945, cabin);
  rider.arms.forEach((a) => (a.rotation.x = 1.08));
  rider.legs.forEach((a) => (a.rotation.x = 1.35));
  const cargo = crate(body, 0, 1.85, large ? 1.84 : 1.39);
  cargo.visible = false;
  bake(frame);
  return { root, body, cargo, wheels, back, front };
}
export function trailer(parent, w) {
  const root = group(parent),
    base = group(root);
  box(base, black, 0, 0.94, 0, 2.32, 0.25, 3.06, 0.05);
  box(base, "#eda718", 0, 1.7, 0, 2.017, 1.47, 2.62, 0.093);
  for (const s of [-1, 1]) {
    bar(base, steel, V(s * 0.95, 0.94, -1.45), V(0, 0.93, -2.96), 0.079);
    box(base, red, s * 0.873, 1, 1.547, 0.24, 0.146, 0.049);
    for (let i = 0; i < 7; i++)
      box(base, black, s * 1.016, 1.395 + i * 0.11, 0.362, 0.044, 0.058, 1.39);
  }
  for (let i = 0; i < 7; i++)
    box(base, black, 0, 1.39 + i * 0.11, 1.324, 1.41, 0.057, 0.05);
  bake(base);
  const wheels = [-1, 1].map((k) => tyre(root, k * 1.171, 0.31, w));
  return { root, wheels };
}
