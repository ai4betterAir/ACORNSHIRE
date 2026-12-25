export const parts = ["Deck", "Ramp", "Fan", "Ring", "Checkpoint", "Arch"];
export const items = ["Helmet", "Scarf", "Outfit", "Pack", "Kite"];
export const dyes = [
  "#ffae08",
  "#007777",
  "#d73520",
  "#933da4",
  "#1966b2",
  "#ffedd0",
];
export const shades = ["Gold", "Teal", "Coral", "Plum", "Blue", "Ivory"];
export const games = ["Beacon Flight", "Island Relay", "Treasure Hunt"];
export const aliases = [
  "Indigo",
  "Moss",
  "Sunny",
  "Fern",
  "Maple",
  "Cobalt",
  "Poppy",
  "Cedar",
  "Wattle",
  "Reef",
  "Sky",
  "Pine",
];
export const starter = () => [
  [5, 10, 0, 0],
  [5, 9, 1, 0],
  [5, 8, 3, 0],
  [6, 6, 2, 0],
  [6, 5, 3, 0],
  [5, 3, 3, 0],
  [5, 2, 0, 0],
  [5, 1, 5, 0],
];
export const fresh = () => ({
  look: [1, 0, 1, 0, 2],
  course: starter(),
  favs: [],
  wins: [0, 0, 0],
  decor: 0,
  best: [0, 0, 0],
});
export function validCourse(c) {
  return (
    Array.isArray(c) &&
    c.length <= 24 &&
    c.every(
      (row) =>
        Array.isArray(row) &&
        row.length === 4 &&
        row.every(
          (v, i) => Number.isInteger(v) && v >= 0 && v < [12, 12, 6, 4][i],
        ),
    ) &&
    new Set(c.map(([x, z]) => x + 12 * z)).size === c.length
  );
}
export function validLook(l) {
  return (
    Array.isArray(l) &&
    l.length === 5 &&
    l.every((x) => Number.isInteger(x) && x >= 0 && x < 6)
  );
}
export function flightRoute(mode, course) {
  if (mode === 3 || mode === 1)
    return course
      .map(([x, z, type, rot]) => ({
        x: (x - 5.5) * 2.2,
        d: 18 + (11 - z) * 10,
        type,
        rot,
      }))
      .sort((a, b) => a.d - b.d);
  return (
    mode === 2
      ? [0, -3, -5, 2, 5, 0, -4, 3, 4]
      : [0, 1.6, -1.6, -4, 4, 2.8, -4, 0]
  ).map((x, i) => ({ x, d: 20 + 15 * i, type: 3, rot: 0 }));
}
export const exitDistance = (mode) => [145, 145, 158, 145][mode];
export function newFlight(mode, course, wind = false) {
  return {
    mode,
    route: flightRoute(mode, course),
    d: 0,
    x: 0,
    y: 0,
    velocity: 0,
    wind,
    boost: wind ? 2.5 : 0,
    count: 0,
    age: 0,
    finished: false,
    earned: false,
  };
}
// Heading is always towards the beacon. Steering changes lateral speed.
// The normal path is reachable without a lift. Gliding higher earns wind.
export function advance(f, dt, steer, lift) {
  if (f.finished) return [];
  const events = [];
  f.age += dt;
  f.velocity += (steer * 8 - f.velocity) * (1 - Math.exp(-9 * dt));
  f.x = Math.min(14, Math.max(-14, f.x + dt * f.velocity));
  f.y = Math.min(3, Math.max(0, f.y + dt * (lift ? 3.4 : -2.6)));
  f.d += dt * (f.boost > 0 ? 11.5 : 8);
  f.boost = Math.max(0, f.boost - dt);
  for (const gate of f.route) {
    if (gate.passed || gate.d > f.d) continue;
    gate.passed = true;
    if (Math.abs(gate.x - f.x) > (gate.type === 3 ? 2.15 : 2.5)) continue;
    gate.hit = true;
    if (gate.type === 3 || gate.type === 5) {
      f.count++;
      if (f.y > 1.25 || gate.type === 5) f.earned = true;
    } else if (gate.type === 2 || gate.type === 1) {
      f.boost = 1.6;
      f.y = Math.max(f.y, 1.5);
    } else if (gate.type === 4) {
      f.earned = true;
    } else {
      f.boost = 0.65;
    }
    events.push(gate.type);
  }
  f.finished = f.d >= exitDistance(f.mode);
  return events;
}
