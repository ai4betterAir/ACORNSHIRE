import test from "node:test";
import assert from "node:assert/strict";
import {
  step,
  record,
  race,
  events,
  circuit,
  score,
  recover,
  complete,
} from "../src/motacorn/model.js";
import {
  conditions,
  onset,
  roadWater,
  book,
  legal,
  serviceStep,
  thermal,
  compounds,
} from "../src/motacorn/conditions.js";
import {
  sample,
  seek,
  makeGhost,
  trialKey,
  validGhost,
  ghostPosition,
} from "../src/motacorn/ride-film.js";
const t = circuit(8);
const setup = (args = {}, track = t) =>
  race(track, {
    bike: 10,
    laps: 6,
    skill: "Sport",
    weather: "Dry",
    assist: true,
    endurance: true,
    stopLap: 3,
    nextTyre: "Mixed",
    ...args,
  });
function drive(g) {
  const p = g.p;
  step(g, { go: true, tuck: true, left: p.x > -0.65, right: p.x < -1.2 });
}
for (let id = 8; id < 12; id++)
  test(
    "Endurance T" +
      (id + 1) +
      " completes six laps with a legal stop for the field",
    () => {
      let g = setup({ stopLap: 2 + (id % 3), repair: id === 10 }, circuit(id)),
        held = 0;
      while (!complete(g) && g.ticks < 60 * 800) {
        const p = g.p;
        drive(g);
        if (p.service.phase === "box") {
          held++;
          assert.equal(p.v, 0);
          assert.equal(p.compound, "Dry");
        }
        if (p.service.phase !== "track") assert.ok(p.v * 3.6 <= 60.000001);
      }
      assert.equal(held, id === 10 ? 420 : 240);
      assert.equal(g.p.sectors, 24);
      assert.equal(g.p.compound, "Mixed");
      assert.equal(g.p.service.completedLap, g.config.stopLap);
      for (const p of g.riders) assert.ok(legal(p), JSON.stringify(p.service));
      const profile = { won: 0, best: {} };
      record(profile, -1, "Endurance", g.p);
      assert.equal(profile.best.Endurance, g.p.ms);
      assert.equal(profile.won, 0);
      assert.equal(book(g.p, 3, "Wet", true), false);
    },
  );
test("Unbooked, early, late and repeated services cannot grant a record", () => {
  const g = setup({ stopLap: null });
  for (let lap of [0, 1, 5, 6])
    assert.equal(book(g.p, lap, "Wet", true), false);
  while (!complete(g) && g.ticks < 60 * 800) drive(g);
  assert.ok(g.p.done);
  assert.equal(g.p.service.visits, 0);
  const profile = { won: 0, best: {} };
  record(profile, -1, "Endurance", g.p);
  assert.deepEqual(profile.best, {});
});
test("An abandoned stop retains tyres and damage. A rolling visit is invalid", () => {
  const g = setup({ repair: true }),
    p = g.p;
  p.d = 3 * t.length + t.service - 42;
  p.lap = 3;
  p.damage = 0.54;
  serviceStep(g, p);
  for (let j = 0; j < 500 && p.service.phase !== "box"; j++) serviceStep(g, p);
  assert.equal(p.service.phase, "box");
  for (let j = 0; j < 255; j++) serviceStep(g, p);
  assert.equal(p.compound, "Dry");
  assert.equal(p.damage, 0.54);
  p.v = 1;
  serviceStep(g, p);
  assert.equal(p.service.phase, "merge");
  assert.equal(p.service.visits, 0);
  assert.ok(recover(g));
  assert.equal(p.service.phase, "track");
  assert.equal(p.compound, "Dry");
  assert.equal(p.damage, 0.54);
});
test("Merge waits for traffic and moves only when clear", () => {
  const g = setup(),
    p = g.p;
  Object.assign(p.service, { phase: "merge", origin: t.service });
  p.d = t.service + 10.5;
  p.x = t.width / 2 + 3.7;
  const a = g.riders[1];
  a.d = p.d - 7;
  a.x = t.width / 2 - 2;
  serviceStep(g, p);
  assert.ok(p.service.waiting);
  assert.equal(p.v, 0);
  a.d += 32;
  serviceStep(g, p);
  assert.ok(!p.service.waiting && p.v > 0);
});
test("Showers replay from a seed, dry on the racing line and ease at Pearlcut tunnel", () => {
  const [a, b] = [1, 2].map(onset);
  assert.notEqual(a, b);
  const tick = (a + 64) * 60;
  const sky = conditions("Showers", tick, 1);
  assert.deepEqual(sky, conditions("Showers", tick, 1));
  assert.ok(roadWater(t, sky, 123, 0) < roadWater(t, sky, 123, 4));
  assert.equal(roadWater(t, sky, 305, 0), 0);
  assert.ok(roadWater(t, sky, 360, 2) < roadWater(t, sky, 390, 2));
  assert.equal(conditions("Showers", 60 * (a + 28), 1).water, 1);
});
test("Matched braking and cooling, including wet and dry compound mismatch", () => {
  const samples = {};
  for (const weather of ["Dry", "Rain"])
    for (const tyre of compounds) {
      const g = setup(
          { tyre, weather, endurance: false, assist: false },
          circuit(10),
        ),
        p = g.p;
      p.v = 38;
      p.tyreTemp = 80;
      p.brakeTemp = 50;
      step(g, { brake: true });
      const grip = p.grip;
      for (let i = 1; i < 600 && p.v > 0; i++) step(g, { brake: true });
      assert.equal(p.v, 0);
      assert.ok(p.brakeTemp > 50);
      let hot = p.brakeTemp;
      for (let i = 0; i < 600; i++) thermal(p, g.track, g.sky, weather);
      assert.ok(p.brakeTemp < hot);
      samples[weather + tyre] = { grip, distance: p.d, tyre: p.tyreTemp };
    }
  console.log("Brake study", JSON.stringify(samples));
  assert.ok(samples.DryDry.distance < samples.RainDry.distance);
  assert.ok(samples.DryDry.tyre > samples.RainDry.tyre);
  assert.ok(
    samples.RainWet.grip > samples.RainMixed.grip &&
      samples.RainMixed.grip > samples.RainDry.grip,
  );
});
test("Solo ghost is isolated, preserves replay state and excludes a damaged lap", () => {
  const g = setup({ endurance: false, trial: true, laps: 1 }),
    film = [];
  sample(g, film);
  while (!g.p.done && g.ticks < 12000) {
    drive(g);
    sample(g, film);
  }
  const ghost = makeGhost(g, film);
  assert.ok(validGhost(ghost, t.length));
  assert.equal(g.riders.length, 1);
  const key = trialKey(g);
  g.config.seed = 3;
  assert.notEqual(key, trialKey(g));
  const clock = g.ticks,
    ms = g.p.ms;
  seek(g, film, 719);
  assert.ok(Math.abs(ghostPosition(ghost, 719).d - g.p.d) < 0.01);
  seek(g, film, clock);
  assert.equal(g.p.d, t.length);
  assert.equal(g.p.ms, ms);
  g.p.hits = 1;
  assert.equal(makeGhost(g, film), null);
  assert.ok(!validGhost({ ms: 7, path: [null] }, t.length));
});
test("All objectives have independent boundaries, including per-lap and trap requirements", () => {
  for (const e of events) {
    const p = {
      done: true,
      lap: e.laps,
      sectors: 4 * e.laps,
      byLap: Array(e.laps).fill(e.each ?? 4),
      exits: e.exits || 4 * e.laps,
      fastest: (e.fast || 60000) - 1,
      peak: e.peak ?? 210,
      ms: e.limit ?? 160000,
      hits: e.hits ?? 0,
      place: e.place ?? 1,
    };
    assert.equal(score(e, p), "");
    for (const [rule, prop, delta] of [
      ["fast", "fastest", 1],
      ["each", "byLap", -1],
      ["peak", "peak", -0.1],
      ["hits", "hits", 1],
      ["place", "place", 1],
      ["limit", "ms", 1],
      ["exits", "exits", -1],
    ]) {
      if (e[rule] == null) continue;
      const q = structuredClone(p);
      if (prop === "byLap") q[prop][q.byLap.length - 1]--;
      else q[prop] += delta;
      assert.ok(score(e, q), e.name + " " + rule);
    }
  }
});
test("A second motorcycle queues before the occupied service box", () => {
  const g = setup(),
    [p, o] = g.riders;
  Object.assign(o.service, { phase: "box", arrival: 1, origin: t.service });
  o.d = t.service;
  Object.assign(p.service, {
    phase: "entry",
    arrival: 2,
    startX: 0,
    origin: t.service + t.length,
  });
  p.d = p.service.origin - 8;
  for (let j = 0; j < 90; j++) serviceStep(g, p);
  assert.equal(p.v, 0);
  assert.equal(p.service.waiting, true);
  assert.ok(p.d <= p.service.origin - 4);
  o.service.phase = "track";
  for (let j = 0; j < 100; j++) serviceStep(g, p);
  assert.equal(p.service.phase, "box");
});
