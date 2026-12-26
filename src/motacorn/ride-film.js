import { conditions } from "./conditions.js";
// Read-only samples at ten per second. Replaying never steps the simulation
// or runs the finish/award code. Retain the latest eight minutes on long rides.
const fields = [
  "d",
  "x",
  "lean",
  "lat",
  "v",
  "roll",
  "rpm",
  "posture",
  "fork",
  "shock",
  "steering",
  "slip",
  "lift",
  "damage",
  "water",
  "tyreTemp",
  "brakeTemp",
];
export function capture(g) {
  return {
    tick: g.ticks,
    states: g.riders.map((p) => {
      const state = {};
      for (const k of fields) state[k] = p[k] || 0;
      state.gear = p.gear;
      state.brake = p.brake;
      state.fade = p.fade;
      state.done = p.done;
      state.impact = { ...p.impact };
      state.compound = p.compound;
      return state;
    }),
  };
}
export function sample(g, frames) {
  if (g.ticks % 6 && !g.p.done) return;
  frames.push(capture(g));
  if (frames.length > 4801) frames.splice(0, 300);
}
export function seek(g, frames, tick) {
  let lo = 0,
    hi = frames.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (frames[mid].tick <= tick) lo = mid;
    else hi = mid;
  }
  const a = frames[lo],
    b = frames[hi];
  const f = Math.min(
    1,
    Math.max(0, (tick - a.tick) / Math.max(1, b.tick - a.tick)),
  );
  g.ticks = tick;
  g.sky = conditions(g.config.weather, tick, g.config.seed);
  g.riders.forEach((p, i) => {
    const start = a.states[i],
      end = b.states[i];
    Object.assign(p, f < 1 ? start : end);
    if (Math.abs(end.d - start.d) < 15)
      for (const k of fields) p[k] = start[k] + f * (end[k] - start[k]);
    p.prevD = p.d;
    p.prevX = p.x;
    p.prevLean = p.lean;
  });
}
export function trialKey(g) {
  const c = g.config;
  return [
    "v2",
    g.track.id,
    c.bike,
    c.weather,
    c.time,
    c.tyre,
    c.assist,
    c.traction,
    c.cruise,
    c.seed,
  ].join(".");
}
export function makeGhost(g, frames) {
  if (
    !g.config.trial ||
    !g.p.done ||
    g.p.hits ||
    g.p.penalty ||
    g.p.sectors !== 4 ||
    frames[0]?.tick !== 0
  )
    return null;
  return {
    ms: g.p.ms,
    path: frames.map(({ tick, states: [p] }) => [
      tick,
      Math.round(p.d * 100),
      Math.round(p.x * 100),
      Math.round(p.lean * 1000),
      Math.round(p.posture * 100),
    ]),
  };
}
export function validGhost(o, length) {
  return (
    o &&
    Number.isFinite(o.ms) &&
    o.ms > 0 &&
    Array.isArray(o.path) &&
    o.path.length > 2 &&
    o.path.length <= 4801 &&
    o.path[0]?.[0] === 0 &&
    o.path.at(-1)?.[1] === length * 100 &&
    o.path.every(
      (v, i) =>
        Array.isArray(v) &&
        v.length === 5 &&
        v.every(Number.isSafeInteger) &&
        (i === o.path.length - 1
          ? v[0] > (i - 1) * 6 && v[0] <= i * 6
          : v[0] === i * 6) &&
        v[1] >= 0 &&
        v[1] <= length * 100 &&
        Math.abs(v[2]) < 1000 &&
        Math.abs(v[3]) < 1200,
    )
  );
}
export function ghostPosition(ghost, tick) {
  const path = ghost?.path;
  if (!path || tick > path.at(-1)[0]) return null;
  const i = Math.min(Math.floor(tick / 6), path.length - 2),
    a = path[i],
    b = path[i + 1],
    f = (tick - a[0]) / Math.max(1, b[0] - a[0]);
  const get = (k) => a[k] + (b[k] - a[k]) * f;
  return {
    d: get(1) / 100,
    x: get(2) / 100,
    lean: get(3) / 1000,
    posture: get(4) / 100,
  };
}
