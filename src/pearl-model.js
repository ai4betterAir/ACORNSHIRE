import { clamp, delta } from "./valley-model.js";
const { sin, cos, atan2, hypot, abs, min, max, exp } = Math;
export const fleet = {
  sprat: { speed: 13, accel: 5.1, helm: 1.64, lift: 5, drift: 1 },
  swiftfin: { speed: 18, accel: 6, helm: 1.46, lift: 5.3, drift: 1.1 },
  limpet: { speed: 11.6, accel: 4.4, helm: 1.9, lift: 6.2, drift: 0.34 },
};
export const names = [
  "First descent",
  "Reef survey",
  "Lost signal",
  "Kelp passage",
  "Wreck recovery",
  "Vent research",
  "Power the lab",
  "Pearl vault",
  "Current sprint",
  "Safe harbour",
];
export const floor = (x, z) =>
  -43 +
  23 * Math.tanh((z - 15) * 0.01) +
  2.2 * sin(x * 0.065) * cos(z * 0.051) +
  1.4 * sin(0.079 * z + 0.027 * x) +
  0.48 * sin(0.27 * x + 0.134 * z);
const mark = (id, x, z, clearance, title, action = "") => ({
  id,
  x,
  z,
  y: floor(x, z) + clearance,
  title,
  action,
});
export const start = mark(0, -115, 149, 10, "Moonpool");
export const route = [
  mark(0, -129, 108, 9, "Dive through the gold ring"),
  mark(0, -134, 64, 8, "Reach the reef shelf"),
  mark(1, -161, 23, 9, "Follow the butterflyfish"),
  mark(1, -180, -19, 7, "Frame the coral garden", "Take photo"),
  mark(2, -169, -57, 10, "Descend past the ridge"),
  mark(2, -146, -101, 8, "Decode the buoy signal", "Scan buoy"),
  mark(3, -115, -138, 10, "Enter the kelp forest"),
  mark(3, -71, -160, 7, "Pass the kelp gate"),
  mark(3, -26, -153, 9, "Follow the marker lights"),
  mark(4, 14, -138, 7, "Locate the research wreck"),
  mark(4, 49, -129, 6, "Recover the power cell", "Lift cell"),
  mark(5, 92, -143, 7, "Approach the vents"),
  mark(5, 132, -134, 8, "Sample the warm plume", "Fill vial"),
  mark(6, 153, -95, 12, "Follow the supply line"),
  mark(6, 165, -58, 9, "Deliver the cell and sample", "Power lab"),
  mark(7, 138, -12, 9, "Enter the stone arch"),
  mark(7, 112, 32, 7, "Unlock the pearl receiver", "Scan vault"),
  mark(8, 124, 72, 8, "Line up for a 40-second race", "Start sprint"),
  mark(8, 145, 118, 7, "Cross the east channel"),
  mark(8, 105, 156, 10, "Climb to the high ring"),
  mark(8, 55, 169, 6, "Dive towards the sand"),
  mark(8, 7, 145, 11, "Beat the clock at the gate"),
  mark(9, -54, 135, 7, "Follow the docking lights"),
  mark(9, start.x, start.z, 10, "Return to the moonpool", "Dock"),
];
export const race = 17,
  limit = 40;
export const done = (s) => s.index === route.length;
export const goal = (s) => (s.free ? null : route[s.index]);
export const racing = (s) => !s.free && s.index > race && goal(s)?.id === 8;
export const cargo = (s) => !s.free && s.index >= 11 && s.index <= 14;
export const sample = (s) => !s.free && s.index >= 13 && s.index <= 14;
export const distance = (a, b) => hypot(a.x - b.x, a.y - b.y, a.z - b.z);
export const heading = (a, b) => atan2(b.x - a.x, a.z - b.z);
export const flow = (x, z, time) => ({
  x: 1.15 * sin(z * 0.036 + 0.36 * time) + 0.58,
  z: 0.85 * cos(x * 0.036 + time * 0.27),
});
export const ready = (s) =>
  !!goal(s)?.action &&
  distance(s.p, goal(s)) <= 6.8 &&
  abs(s.p.v) < 1.6 &&
  abs(s.p.vy) < 1.4;
// Static columns keep both the physical centreline and camera approach clear.
export const cliffs = [
  [-154, 118, 14, 31],
  [-91, 61, 18, 29],
  [-195, 56, 17, 38],
  [-124, -5, 22, 41],
  [-218, -33, 18, 38],
  [-194, -119, 16, 36],
  [-82, -92, 24, 49],
  [-50, -203, 22, 53],
  [-13, -94, 22, 39],
  [55, -175, 17, 47],
  [92, -72, 22, 44],
  [182, -175, 27, 48],
  [208, -65, 19, 48],
  [88, -14, 16, 28],
  [170, 38, 16, 35],
  [72, 75, 20, 34],
  [186, 142, 18, 32],
  [65, 215, 22, 36],
  [-13, 95, 20, 28],
  [-67, 184, 16, 25],
  [-125, 199, 18, 22],
  [0, 0, 38, 54],
];
// The moonpool, laboratory pods and wreck share coordinates with their scenery.
const pods = [14, 23].flatMap((i) => {
  const a = route[i],
    x = a.x + (i === 14 ? 12 : 0),
    z = a.z + (i === 14 ? 7 : 15);
  return [-8, 0, 8].map((dx) => ({
    x: x + dx,
    z,
    top: floor(x, z) + (dx ? 12 : 15),
  }));
});
export function blocked(x, y, z) {
  if (abs(x) > 219 || abs(z) > 211) return true;
  if (pods.some((q) => y < q.top && hypot(x - q.x, z - q.z) < 5.8)) return true;
  const a = route[10],
    dx = x - a.x - 4,
    dz = z - a.z + 11;
  if (
    abs(dx * cos(0.26) - dz * sin(0.26)) < 12.8 &&
    abs(dx * sin(0.26) + dz * cos(0.26)) < 5.2 &&
    y < floor(a.x + 4, a.z - 11) + 7.8
  )
    return true;
  return cliffs.some(
    ([a, b, r, h]) => hypot(x - a, z - b) < r + 2 && y < floor(a, b) + h + 1,
  );
}
export function fresh(old = {}) {
  const index = Number.isInteger(old.index)
    ? clamp(old.index, 0, route.length)
    : 0;
  const s = {
    index,
    cleared: max(
      route[index]?.id ?? 10,
      Number.isInteger(old.cleared) ? clamp(old.cleared, 0, 10) : 0,
    ),
    best:
      Number.isFinite(old.best) && old.best > 0 && old.best <= limit
        ? old.best
        : 0,
    free: false,
    clock: 0,
  };
  recover(s);
  return s;
}
export function recover(s, notice = "") {
  if (racing(s)) s.index = race;
  const g = goal(s),
    a = g && s.index ? route[s.index - 1] : start;
  s.p = {
    x: a.x,
    y: a.y,
    z: a.z,
    h: heading(a, g || route[0]),
    v: 0,
    vy: 0,
    pitch: 0,
    roll: 0,
    turn: 0,
    blocked: false,
  };
  s.scan = null;
  s.time = 0;
  s.notice = notice;
  s.dirty = true;
}
export function explore(s, toggle) {
  if (racing(s)) s.index = race;
  s.free = toggle;
  recover(s);
}
function advance(s) {
  const g = goal(s);
  if (g.action) {
    s.p.v = 0;
    s.p.vy = 0;
  }
  s.index++;
  s.dirty = true;
  const next = route[s.index]?.id ?? 10;
  if (next !== g.id) {
    if (g.id === 8) s.best = s.best ? min(s.best, s.time) : s.time;
    s.prize = { id: g.id, first: s.cleared < next };
    s.cleared = max(s.cleared, next);
  }
}
export function act(s, w) {
  if (!ready(s) || s.scan) return false;
  const g = goal(s);
  if (g.id === 2 || g.id === 7) {
    const tones = g.id === 2 ? [2, 1, 3] : [3, 1, 2, 1];
    if (w.sonar === "decoder") tones.pop();
    s.scan = { tones, at: 0, error: false };
    return true;
  }
  advance(s);
  return true;
}
export function echo(s, tone) {
  const a = s.scan;
  if (!a) return false;
  if (tone !== a.tones[a.at]) {
    a.at = 0;
    a.error = true;
    return false;
  }
  a.error = false;
  if (++a.at === a.tones.length) {
    s.scan = null;
    advance(s);
  }
  return true;
}
const relax = (v, b, k, dt) => v + (b - v) * (1 - exp(-k * dt));
export function step(s, input, w, dt) {
  if (!s.free && done(s)) return;
  s.clock += dt;
  if (s.scan) return;
  if (racing(s) && (s.time += dt) > limit) {
    recover(s, "Time up · Try the sprint again");
    return;
  }
  const g = goal(s),
    p = s.p,
    m = fleet[w.sub] || fleet.sprat;
  const guided =
    g && input.guide && input.thrust >= 0 && !input.turn && !input.lift;
  const flowHere = flow(p.x, p.z, s.clock);
  const drift = m.drift * (w.jet === "anchorJet" ? 0.32 : 1);
  const dx = flowHere.x * drift,
    dz = flowHere.z * drift;
  const error = guided ? delta(heading(p, g) - p.h) : 0;
  const d = guided ? hypot(p.x - g.x, p.z - g.z) : Infinity;
  const turn = guided ? clamp(error * 3, -1, 1) : input.turn;
  p.turn = relax(p.turn, turn, 6, dt);
  p.h = delta(p.h + p.turn * m.helm * dt);
  const top =
    m.speed * (w.jet === "turboJet" ? 1.18 : 1) * (cargo(s) ? 0.86 : 1);
  let target = input.thrust * (input.thrust < 0 ? 5 : top);
  if (guided) {
    if (g.action) target = min(target, max(0, (d - 2.4) * 0.84));
    if (abs(error) > 0.59) target = min(target, 2);
    if (abs(g.y - p.y) > d * 0.6) target = min(target, 3);
  }
  p.v = relax(
    p.v,
    target,
    abs(target) > abs(p.v) ? (m.accel / top) * 2 : 2.3,
    dt,
  );
  const rate = m.lift * (w.tank === "fastTank" ? 1.43 : 1);
  const vy = guided
    ? clamp((g.y - p.y) * 1.18, -rate, rate) *
      min(1, input.thrust + abs(p.v) * 0.2)
    : (input.lift || 0) * rate;
  p.vy = relax(p.vy, vy, w.tank === "trimTank" ? 7 : 3, dt);
  const damping = guided ? 0 : min(1, abs(p.v) * 0.4 + abs(p.vy) * 0.2);
  const x = p.x + (sin(p.h) * p.v + dx * damping) * dt,
    z = p.z + (-cos(p.h) * p.v + dz * damping) * dt;
  const bottom = floor(x, z) + 2.25,
    y = clamp(p.y + p.vy * dt, bottom, -2.7);
  if (y === bottom || y === -2.7) p.vy = 0;
  p.blocked = blocked(x, y, z);
  if (p.blocked) p.v = 0;
  else {
    p.x = x;
    p.z = z;
    p.y = y;
  }
  p.pitch = relax(p.pitch, p.vy * 0.058, 3.2, dt);
  p.roll = relax(p.roll, p.turn * min(1, abs(p.v) / 10) * 0.31, 3.8, dt);
  if (g && !g.action && distance(p, g) < (w.sonar === "broad" ? 7.5 : 6.1))
    advance(s);
}
