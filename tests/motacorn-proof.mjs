// Reproducible scripted runs. Each tuple stores the tick and the input bitmask
// (GO 1, tuck 2, left 4, right 8), without any position or speed edits.
import {
  events,
  race,
  circuit,
  step,
  score,
  record,
  bikes,
} from "../src/motacorn/model.js";
import assert from "node:assert/strict";
const routes = Array.from({ length: 12 }, (_, i) => circuit(i));
function drive(e, bike) {
  const g = race(routes[e.track], { ...e, bike, assist: true }),
    p = g.p,
    inputs = [];
  for (let mask = 0; !p.done && g.ticks < 60 * 350;) {
    let n = 3 + (p.x > -0.65 ? 4 : p.x < -1.2 ? 8 : 0);
    if (n !== mask) {
      inputs.push([g.ticks, n]);
      mask = n;
    }
    step(g, { go: true, tuck: true, left: n === 7, right: n === 11 });
  }
  return { p, inputs };
}
const log = [];
let profile = { won: 0, best: {} };
for (const [i, e] of events.entries()) {
  const results = {};
  for (const b of new Set([
    2,
    e.loan ?? 2,
    ...(e.fast || e.limit || e.peak ? [0, 11] : []),
  ])) {
    const { p, inputs } = drive(e, b);
    results[b] = {
      name: bikes[b].name,
      ms: p.ms,
      lap: p.fastest,
      place: p.place,
      peak: Math.floor(p.peak * 10) / 10,
      strikes: p.hits,
      exits: p.byLap,
      miss: score(e, p),
      inputs,
    };
    if (!score(e, p) && profile.won === i) record(profile, i, "L" + i, p);
  }
  profile = JSON.parse(JSON.stringify(profile));
  log.push({
    level: i + 1,
    event: e.name,
    weather: e.weather,
    prize: e.prize,
    results,
  });
  console.error(
    i + 1,
    ...Object.entries(results).map(
      ([b, v]) =>
        b +
        " " +
        v.ms +
        " " +
        v.lap +
        " P" +
        v.place +
        " " +
        v.exits +
        " " +
        v.peak +
        " " +
        v.miss,
    ),
  );
}
console.log(JSON.stringify({ profile, log }));
assert.equal(profile.won, 32);
