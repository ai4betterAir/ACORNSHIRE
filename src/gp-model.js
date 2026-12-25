// Distances in metres, time in seconds. Positive x is the driver's right.
export const cars = [
  { name: "Marlin GT", type: "All-round coupé", max: 53, acc: 11, grip: 1.02 },
  {
    name: "Kestrel R",
    type: "Agile rally hatch",
    max: 49,
    acc: 13,
    grip: 1.22,
  },
  { name: "Skyrill S", type: "Long-tail racer", max: 57, acc: 9, grip: 0.88 },
];
export const paint = [
  "#f63718",
  "#1c85ff",
  "#ffc124",
  "#00ceaa",
  "#daefff",
  "#9b42ed",
];
export const lap = 1200,
  finish = lap * 2;
export const pads = [
  [88, -3],
  [271, 3],
  [492, -2.8],
  [698, 3],
  [901, -3],
  [1082, 2.5],
];
export const clamp = (x, l, h) => Math.max(l, Math.min(h, x));
export function driver(car, color, side) {
  return {
    car,
    color,
    x: side ? 2.6 : -2.6,
    d: 0,
    v: 0,
    dx: 0,
    boost: 0,
    hit: 0,
    turn: 0,
    done: 0,
    brake: false,
  };
}
// Steering assist follows the general direction of the road. At speed,
// centrifugal drift pushes the car outwards through tighter bends.
export function advance(p, input, bend, dt, elapsed) {
  if (p.done) return;
  const spec = cars[p.car],
    speed = p.v;
  p.boost = Math.max(0, p.boost - dt);
  p.hit = Math.max(0, p.hit - dt);
  p.brake = input.brake;
  let cap = p.boost ? 65 : spec.max * (input.gas ? 1 : 0.6);
  const a = p.brake
    ? -25
    : p.v > cap
      ? -9
      : spec.acc * (1 - (0.42 * p.v) / cap) + (p.boost ? 11 : 0);
  p.v = clamp(p.v + a * dt, 0, a > 0 ? cap : 65);
  const steer = Number(input.right) - Number(input.left);
  p.turn += (steer - p.turn) * Math.min(1, dt * 9);
  const drift = clamp((-bend * p.v * p.v * 0.092) / spec.grip, -6.4, 6.4);
  p.dx +=
    (p.turn * 9.6 * spec.grip * Math.min(1, p.v / 7) +
      drift -
      (steer === 0 ? Math.min(1, p.v / 6) * p.x * (p.v < 35 ? 0.8 : 0.39) : 0) -
      p.dx) *
    Math.min(1, dt * 7);
  p.x += p.dx * dt;
  if (Math.abs(p.x) > 5.8) {
    if (!p.hit) p.v *= 0.64;
    p.x = Math.sign(p.x) * 5.64;
    p.dx = -Math.sign(p.x) * 5;
    if (!p.hit) p.hit = 0.65;
    p.boost = 0;
  }
  const before = p.d;
  p.d += dt * (p.v + speed) * 0.5;
  for (const [m, x] of pads) {
    const pad = m + Math.floor(before / lap) * lap;
    if (before < pad && p.d >= pad && Math.abs(x - p.x) < 1.85) p.boost = 2.15;
  }
  if (p.d >= finish) {
    p.done = elapsed - (p.d - finish) / Math.max(0.1, p.v);
    p.d = finish;
    p.v = 0;
  }
}
export function bot(p, i, bend) {
  const at = p.d % lap,
    next = pads.find(([m]) => m >= at);
  const m = next?.[0];
  const target =
    next &&
    next[0] - at < 65 &&
    (i === 0 ? m !== 271 && m !== 901 : i === 1 && m === 492)
      ? next[1]
      : [1.3, -2, 3][i] + Math.sin(p.d * 0.022 + i) * 1.1;
  const diff = target - p.x - p.dx * 0.18 + bend * p.v * p.v * 0.018;
  return {
    left: diff < -0.32,
    right: diff > 0.32,
    gas: p.v < [44, 40, 36][i] - Math.min(7, Math.abs(bend) * 190),
    brake: false,
  };
}
