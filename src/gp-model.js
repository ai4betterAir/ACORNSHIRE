import { pitStep, guidePastLane } from "./gp-endurance.js";
import { tyres, contactPatch } from "./gp-tyres.js";
import { runningGear, damage, slideStep } from "./gp-slide.js";
import { chassis, contacts, travel, suspension } from "./gp-dynamics.js";
import { circuits } from "./gp-tour.js";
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
  { name: "Solara RS", type: "Open speedster", max: 54, acc: 12, grip: 1.08 },
  {
    name: "Ridgeline X",
    type: "4×4 rally truck",
    max: 48,
    acc: 14,
    grip: 1.31,
  },
  { name: "Vortex P1", type: "Track prototype", max: 60, acc: 8, grip: 0.93 },
  {
    name: "Sable V8",
    type: "Heritage fastback",
    max: 56,
    acc: 11.5,
    grip: 0.97,
  },
  { name: "Tern XR", type: "Rally estate", max: 51, acc: 13.4, grip: 1.24 },
  {
    name: "Lucent LM",
    type: "Endurance prototype",
    max: 61,
    acc: 8.8,
    grip: 0.95,
  },
  { name: "Brisa GT", type: "Grand tourer", max: 58, acc: 10.8, grip: 1.06 },
  {
    name: "Torren RX",
    type: "All-terrain rally",
    max: 52,
    acc: 13.6,
    grip: 1.19,
  },
  {
    name: "Velune X",
    type: "Ground-effect racer",
    max: 63,
    acc: 9.6,
    grip: 0.96,
  },
];
export const paint = [
  "#be1026",
  "#1262c8",
  "#ffb91c",
  "#007774",
  "#e2e5eb",
  "#812894",
  "#ff591b",
  "#90cc22",
  "#14dce5",
  "#c42367",
  "#ffda31",
  "#a694ff",
];
export let lap = 1200,
  finish = lap * 2;
export let pads = [
  [88, -3],
  [271, 3],
  [492, -2.8],
  [698, 3],
  [901, -3],
  [1082, 2.5],
];
const originalPads = pads;
export function course(id, laps = 2) {
  lap = circuits[id].length;
  finish = lap * laps;
  pads =
    id === 0
      ? originalPads
      : originalPads.map(([m, x], i) => [
          Math.round(((m + i * 4) * lap) / 1200),
          x * (id % 2 ? -1 : 1),
        ]);
}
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
    boosts: 0,
    hits: 0,
    throttle: 0,
    slip: 0,
    accel: 0,
    draft: 0,
    contacts: 0,
    contact: 0,
    suspension: suspension(),
    gear: runningGear(),
    tyres: tyres(),
    peak: 0,
    splits: [],
    lapBoosts: [],
    lastBoosts: 0,
    last: 0,
    fastest: Infinity,
    passLane: 0,
    passUntil: -Infinity,
  };
}
// Arcade scale. Tyres share a finite budget between braking, accelerating
// and cornering. Mist has less moisture than rain but a shorter sight line.
export const surfaces = {
  Clear: { grip: 1, drive: 1, stop: 1, sight: 115, pace: 1 },
  Rain: { grip: 0.72, drive: 0.81, stop: 0.71, sight: 83, pace: 0.916 },
  Mist: { grip: 0.91, drive: 0.95, stop: 0.91, sight: 58, pace: 0.962 },
  Dust: { grip: 0.81, drive: 0.86, stop: 0.82, sight: 75, pace: 0.944 },
};
export const rivals = [
  {
    name: "Apex",
    pace: 48.8,
    line: 1.1,
    vision: 1,
    attack: 0.95,
    pads: [0, 2, 3, 5],
  },
  {
    name: "Comet",
    pace: 47.5,
    line: -1.9,
    vision: 0.84,
    attack: 1.12,
    pads: [1, 2, 4],
  },
  {
    name: "Reef",
    pace: 44.6,
    line: 2.3,
    vision: 1.1,
    attack: 0.86,
    pads: [0, 3, 4],
  },
];
export function difficulty(n, skill = "Club") {
  return n < 0
    ? ({ Rookie: -10, Club: 0, Expert: 7 }[skill] ?? 0)
    : n < 8
      ? -8 + n * 1.3
      : n < 16
        ? -4 + (n - 8) * 1.35
        : n < 24
          ? 1.6 + (n - 16) * 0.65
          : 2.4 + (n - 24) * 0.56;
}
function traction(p, road) {
  return (
    road.grip *
    p.suspension.load *
    p.tyres.grip *
    (1 + (cars[p.car].grip - 1) * 0.55) *
    (Math.abs(p.x) > 5.19 ? 0.8 : 1)
  );
}
export function cornerSpeed(p, turn, road) {
  return Math.sqrt((31 * traction(p, road)) / Math.max(0.001, Math.abs(turn)));
}
// Estimate a safe entry speed by working backwards from the approaching apex.
export function approach(p, road, bend, vision = 1) {
  let speed = 72,
    curve = 0,
    distance = 0;
  const horizon = Math.min(road.sight, 14 + p.v * 1.72 * vision);
  for (let offset = 0; offset <= horizon; offset += 9) {
    const k = bend(p.d + offset),
      v = cornerSpeed(p, k, road);
    const allowed = Math.sqrt(
      v * v + 2 * 14 * road.stop * Math.max(0, offset - p.v * 0.19),
    );
    if (allowed < speed) {
      speed = allowed;
      curve = k;
      distance = offset;
    }
  }
  return { speed, curve, distance };
}
export function slipstream(p, field) {
  if (p.v < 16) return 0;
  let pull = 0;
  for (const o of field) {
    const gap = o.d - p.d;
    if (o.done || gap < 4.6 || gap > 22) continue;
    pull = Math.max(
      pull,
      (1 - Math.abs(o.x - p.x) / 1.65) * (1 - (gap - 4.6) / 17.4),
    );
  }
  return pull;
}
export function advance(
  p,
  input,
  bend,
  dt,
  elapsed,
  road = surfaces.Clear,
  grade = 0,
  draft = 0,
) {
  if (p.done) return;
  contactPatch(p, road, bend, dt, cars[p.car].max, lap);
  const spec = cars[p.car],
    speed = p.v,
    grip = traction(p, road);
  p.draft = draft;
  p.contact = Math.max(0, p.contact - dt);
  p.boost = Math.max(0, p.boost - dt);
  p.hit = Math.max(0, p.hit - dt);
  p.brake = !!input.brake;
  if (p.brake) p.boost = 0;
  const steer = input.steer ?? Number(!!input.right) - Number(!!input.left);
  p.turn +=
    (steer - p.turn) * (1 - Math.exp(-dt * (12 - speed * 0.085) * road.grip));
  const slipAngle = slideStep(p, input, bend, grip, dt, chassis[p.car][0]);
  if (p.gear.pressure > 0.1) p.boost = 0;
  const limit = cornerSpeed(p, bend, road);
  const demand = speed / limit;
  const use = clamp(0.59 * demand * demand + 0.18 * Math.abs(p.turn), 0, 0.93);
  const reserve = Math.sqrt(1 - use * use);
  const cap = p.boost ? 65 : spec.max * road.pace * (input.gas ? 1 : 0.6);
  // Progressive throttle, rolling loss, air resistance and the pitch of the road.
  const target = input.gas || p.boost ? 1 : 0.59;
  p.throttle = p.brake
    ? 0
    : p.throttle + (target - p.throttle) * (1 - Math.exp(-dt * 10));
  const drag = 0.34 + speed * speed * 0.00131 * (1 - 0.55 * draft);
  const power =
    spec.acc *
      p.throttle *
      (p.tyres.shift > 0 ? 0.48 : 1) *
      (1 - (0.16 * speed) / spec.max) +
    (p.boost ? 11 : 0) +
    draft * 1.55;
  const push = Math.min(power, (p.boost ? 24 : 14) * road.drive * reserve);
  const brake =
    (1 - 0.32 * p.tyres.plane) *
    20.5 *
    road.stop *
    (1 - p.tyres.fade) *
    (0.42 + 0.58 * reserve);
  const slide = clamp((demand - 1) * 1.4, 0, 1);
  const kerb = Math.abs(p.x) > 5.19;
  const accel =
    (p.brake ? -brake : speed > cap + 0.01 ? -4.8 : push) -
    drag -
    grade * 9.81 -
    slide * 9 -
    slipAngle * (input.gas ? 9 : 15) -
    Math.max(0, p.gear.damage - 0.48) * speed * 0.058 -
    (kerb ? 2.65 : 0);
  p.v = clamp(
    speed + (p.hit > 0 ? Math.min(-3, accel) : accel) * dt,
    0,
    Math.max(speed, cap),
  );
  p.accel = (p.v - speed) / dt;
  p.slip = Math.max(slide, slipAngle);
  p.peak = Math.max(p.peak, Math.round(p.v * 3.6));
  const drift = clamp(
    (-bend * speed * speed * (0.063 + 0.039 * slide)) / grip,
    -8,
    8,
  );
  const authority = (1 - 0.39 * slide) * (p.brake ? 0.81 : 1);
  const centre =
    Math.abs(steer) < 0.01 ? clamp(p.x * (speed < 35 ? 0.89 : 0.43), -4, 4) : 0;
  const desired =
    (p.turn * 9.9 * grip * authority - centre) * Math.min(1, p.v / 7) + drift;
  p.dx +=
    (desired * (1 - slipAngle * 0.63) + 3.1 * p.gear.yaw - p.dx) *
    (1 - Math.exp(-dt * 7.8 * grip * (1 - slipAngle * 0.74)));
  p.x += p.dx * dt;
  if (Math.abs(p.x) > 5.8) {
    if (!p.hit) {
      const sideways = Math.abs(p.dx);
      p.v *= clamp(
        0.965 - 0.049 * sideways - (0.25 * sideways) / Math.max(12, speed),
        0.49,
        0.935,
      );
      p.suspension.yawRate += Math.sign(p.x) * Math.min(1.8, sideways * 0.28);
      damage(
        p,
        p.x > 0 ? 3 : 2,
        sideways + speed * 0.115,
        Math.max(-1.13, Math.min(1.13, p.gear.yaw * Math.sign(p.x) * 4 - 0.45)),
      );
      p.hits++;
      p.hit = 0.29 + 0.06 * Math.min(9, sideways);
    }
    p.x = Math.sign(p.x) * 5.64;
    p.dx = -Math.sign(p.x) * Math.min(4, 1.9 + Math.abs(p.dx) * 0.22);
    p.boost = 0;
  }
  const before = p.d;
  p.d += dt * (p.v + speed) * 0.5;
  for (const [m, x] of pads) {
    const pad = m + Math.floor(before / lap) * lap;
    if (before < pad && p.d >= pad && Math.abs(x - p.x) < 1.85) {
      if (!p.brake && !input.drift) p.boost = 2.15;
      p.boosts++;
    }
  }
  const line = (p.splits.length + 1) * lap;
  if (p.d >= line) {
    const stamp = elapsed - (p.d - line) / Math.max(0.1, (speed + p.v) * 0.5);
    const duration = stamp - p.last;
    p.splits.push(duration);
    p.lapBoosts.push(p.boosts - p.lastBoosts);
    p.lastBoosts = p.boosts;
    p.fastest = Math.min(p.fastest, duration);
    p.last = stamp;
    if (p.d >= finish) {
      p.done = stamp;
      p.d = finish;
      p.v = 0;
    }
  }
}
// CPU drivers steer, lift and brake through the same inputs as human drivers.
// Reconsider a passing lane only after the current manoeuvre has had time to work.
export function bot(
  p,
  i,
  k,
  skill = 0,
  road = surfaces.Clear,
  bend = () => k,
  field = [],
) {
  const style = rivals[i],
    plan = approach(p, road, bend, style.vision);
  const at = ((p.d % lap) + lap) % lap;
  const next = pads.findIndex(([m]) => m > at);
  const pad = next < 0 ? 0 : next,
    remaining = pads[pad][0] - at + (next < 0 ? lap : 0);
  const inside = clamp(bend(p.d + 9) * 115, -2.65, 2.65);
  let target = style.line * 0.58 + inside;
  if (plan.distance > 30)
    target = style.line * 0.42 - Math.sign(plan.curve) * 2.3;
  if (
    remaining < 62 &&
    (style.pads.includes(pad) || (skill > 2 && i === 0)) &&
    plan.speed > 24
  )
    target = pads[pad][1];
  // In long events, grid opponents race within the selected car's top-speed class.
  const groupMax = lap >= 1880 && field.length ? cars[field[0].car].max : 65;
  let pace =
    Math.min(style.pace + skill, cars[p.car].max, groupMax - 1) * road.pace;
  let leader = null,
    gap = Infinity;
  for (const other of field) {
    if (other === p || other.done) continue;
    const ahead = other.d - p.d;
    if (
      ahead > 0 &&
      ahead < gap &&
      ahead < 22 &&
      Math.abs(other.x - p.x) < 2.45
    ) {
      leader = other;
      gap = ahead;
    }
  }
  if (leader && p.d >= p.passUntil && (p.v > leader.v - 0.8 || gap < 10)) {
    const lanes = [leader.x - 2.93, leader.x + 2.93].filter(
      (x) =>
        Math.abs(x) < 4.83 &&
        !field.some(
          (o) =>
            o !== p &&
            !o.done &&
            Math.abs(o.d - p.d) < 13 &&
            Math.abs(x - o.x) < 2.32,
        ),
    );
    if (lanes.length) {
      p.passLane = lanes.sort(
        (a, b) => Math.abs(target - a) - Math.abs(target - b),
      )[0];
      p.passUntil = p.d + Math.max(25, p.v * 1.24);
    } else pace = Math.min(pace, Math.max(0, leader.v + (gap - 8) * 0.73));
  }
  if (p.d < p.passUntil) target = p.passLane;
  // Avoid cutting back across a car that is still alongside.
  for (const o of field) {
    if (
      o === p ||
      o.done ||
      Math.abs(o.d - p.d) > 5.3 ||
      Math.abs(o.x - target) > 2.42
    )
      continue;
    target = clamp(o.x + (p.x >= o.x ? 2.55 : -2.55), -4.85, 4.85);
  }
  const offset =
    target - p.x - p.dx * 0.23 + (k * p.v * p.v * 0.016) / road.grip;
  const safe = plan.speed * (style.attack + 0.17 + skill * 0.026);
  const desired = Math.min(pace, safe);
  const braking = p.v > safe + 2.1 || (leader && gap < 7 && p.v > pace + 2);
  return {
    steer: clamp(offset * 0.56, -1, 1),
    gas: !braking && p.v < desired,
    brake: braking,
  };
}
// Sample the entire field before integrating so that neither split-screen
// driver gets an advantage from being updated first.
export function raceStep(
  players,
  inputs,
  bend,
  grade,
  dt,
  elapsed,
  road,
  skill,
  online = false,
) {
  const active = online ? players.slice(0, 1) : players;
  const decisions = active.map(
    (p, i) => inputs[i] || bot(p, i - 1, bend(p.d), skill, road, bend, players),
  );
  const serving = active.map((p) => pitStep(p, road, dt));
  if (!online)
    contacts(
      serving.some(Boolean) ? active.filter((p, i) => !serving[i]) : active,
      lap,
      dt,
    );
  const wakes = active.map((p) => (online ? 0 : slipstream(p, players)));
  active.forEach((p, i) => {
    if (serving[i]) return;
    advance(
      p,
      decisions[i],
      bend(p.d),
      dt,
      elapsed,
      road,
      grade(p.d),
      wakes[i],
    );
    if (p.pit) guidePastLane(p, lap);
    travel(p, bend(p.d), dt, (grade(p.d + 2) - grade(p.d - 2)) / 4);
  });
}
