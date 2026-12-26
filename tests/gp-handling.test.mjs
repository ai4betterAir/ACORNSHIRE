import { test } from "node:test";
import assert from "node:assert/strict";
import {
  driver,
  cars,
  bot,
  advance,
  slipstream,
  approach,
  cornerSpeed,
  surfaces,
  difficulty,
  raceStep,
} from "../src/gp-model.js";
import { configure, bend, grade } from "../src/gp-view.js";
import {
  levels,
  restore,
  prizes,
  requirement,
  passed,
  recordKey,
} from "../src/gp-tour.js";

for (const [i, car] of cars.entries())
  test(car.name + " stops and corners according to grip", () => {
    const stopping = [];
    const speeds = [];
    for (const road of [
      surfaces.Clear,
      surfaces.Mist,
      surfaces.Dust,
      surfaces.Rain,
    ]) {
      const p = driver(i, 0, false);
      p.v = 40;
      speeds.push(cornerSpeed(p, 0.022, road));
      for (let n = 0; n < 600 && p.v; n++)
        advance(p, { brake: true, gas: true }, 0, 1 / 90, n / 90, road);
      assert.equal(p.v, 0);
      stopping.push(p.d);
    }
    for (let j = 1; j < 4; j++) {
      assert.ok(stopping[j] > stopping[j - 1]);
      assert.ok(speeds[j] < speeds[j - 1]);
    }
    const uphill = driver(i, 0, false),
      downhill = driver(i, 0, false);
    for (let n = 0; n < 100; n++) {
      advance(uphill, { gas: true }, 0, 1 / 90, n / 90, surfaces.Clear, 0.1);
      advance(downhill, { gas: true }, 0, 1 / 90, n / 90, surfaces.Clear, -0.1);
    }
    assert.ok(uphill.v < downhill.v);
  });
test("Rivals anticipate a hairpin and leave a blocked passing lane free", () => {
  const a = driver(0, 0, false),
    leader = driver(1, 1, false),
    blocked = driver(2, 2, true);
  Object.assign(a, { v: 52, x: 0 });
  Object.assign(leader, { d: 9, x: 0, v: 32 });
  Object.assign(blocked, { d: 6, x: 3, v: 44 });
  const turn = (d) => (d > 22 ? 0.046 : 0);
  assert.ok(approach(a, surfaces.Rain, turn).speed < a.v);
  for (const i of [0, 1, 2]) {
    a.passUntil = -1;
    const input = bot(a, i, 0, 0, surfaces.Rain, turn, [a, leader, blocked]);
    assert.ok(input.brake && input.steer < 0 && !input.gas);
  }
  assert.ok(slipstream(a, [leader]) > 0);
  assert.equal(slipstream(a, [blocked]), 0);
  assert.equal(slipstream(leader, [a]), 0);
});
test("Expert opponents finish faster than Rookie drivers in rain without teleporting", () => {
  configure(3, 2);
  function run(skill) {
    const p = [0, 1, 2, 3].map((i) => driver(i, i, i % 2));
    p[2].d = p[3].d = -6.4;
    for (let j = 1; j <= 135 * 90 && !p.every((o) => o.done); j++) {
      const before = p.map((o) => o.d);
      raceStep(
        p,
        [{ gas: true }],
        bend,
        grade,
        1 / 90,
        j / 90,
        surfaces.Rain,
        difficulty(-1, skill),
      );
      p.forEach((o, i) => {
        assert.ok(o.d >= before[i] && o.d - before[i] <= 65 / 90 + 0.001);
      });
    }
    for (const o of p) {
      assert.equal(o.splits.length, 2);
      assert.equal(o.fastest, Math.min(...o.splits));
      assert.ok(Math.abs(o.done - o.splits[0] - o.splits[1]) < 1e-6);
    }
    return p.slice(1).map((o) => o.done);
  }
  const club = run("Club"),
    rookie = run("Rookie"),
    expert = run("Expert");
  for (let i = 0; i < 3; i++)
    assert.ok(expert[i] < club[i] && club[i] < rookie[i]);
});
test("Legacy Cup keeps its parts and records, with one new finish per new level", () => {
  const profile = restore(
    JSON.stringify({
      completed: 8,
      drivers: [{ car: 0, color: 0, kit: [3, 3, 3, 3, 3, 3] }],
      times: { "1-2": 75, "1-2-Rain": 95, "cup-9": 100 },
    }),
  );
  assert.equal(profile.completed, 8);
  assert.deepEqual(profile.drivers[0].kit, [3, 3, 3, 3, 3, 3]);
  assert.equal(profile.times[recordKey(1, 2, "Rain", -1)], 95);
  assert.equal(profile.times[recordKey(1, 2, "Clear", -1)], 75);
  assert.equal(profile.times[recordKey(1, 2, "Mist", 9)], 100);
  assert.equal(levels.length, 32);
  for (let n = 8; n < levels.length; n++) {
    const [group, option] = prizes[n];
    assert.equal(requirement(group, option), n + 1);
    profile.drivers[0].kit[group] = option;
    profile.completed = n;
    assert.equal(restore(JSON.stringify(profile)).drivers[0].kit[group], 0);
    profile.completed++;
    assert.equal(
      restore(JSON.stringify(profile)).drivers[0].kit[group],
      option,
    );
  }
});
test("Multi-part objectives reject missed targets independently", () => {
  const p = { done: 110, hits: 3, boosts: 6, peak: 185, fastest: 35 };
  assert.ok(passed(levels[15], p, 1));
  assert.ok(!passed(levels[15], p, 2));
  assert.ok(!passed(levels[15], { ...p, hits: 4 }, 1));
  assert.ok(!passed(levels[15], { ...p, boosts: 5 }, 1));
  assert.ok(!passed(levels[9], { ...p, fastest: 36 }, 1));
  assert.ok(!passed(levels[10], { ...p, peak: 184 }, 1));
});

test("Crosswind needs boosts on every lap, even when the total exceeds six", () => {
  const e = levels[20],
    p = { done: 128, hits: 0, boosts: 9, lapBoosts: [3, 3, 3] };
  assert.ok(passed(e, p, 3));
  for (const lapBoosts of [
    [5, 1, 3],
    [4, 5],
    [1, 4, 4],
    [4, 4, 1],
  ])
    assert.ok(!passed(e, { ...p, lapBoosts }, 1));
});
test("Returning champion keeps original records and can replay the new final", () => {
  const profile = restore(
    JSON.stringify({ completed: 16, times: { "cup-15": 101, "3-2-Rain": 73 } }),
  );
  assert.equal(profile.completed, 16);
  Object.assign(profile.times, {
    "7-2-Rain": 82,
    "cup-23": 136,
    "cup-32": 22,
    "12-2": 71,
  });
  const saved = restore(JSON.stringify(profile));
  assert.deepEqual(saved.times, {
    "cup-15": 101,
    "3-2-Rain": 73,
    "7-2-Rain": 82,
    "cup-23": 136,
  });
});
