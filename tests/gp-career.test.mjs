import test from "node:test";
import assert from "node:assert/strict";
import { classify, stats, cabinet } from "../src/gp-archive.js";
import { driver } from "../src/gp-model.js";
import { recording } from "../src/gp-replay.js";
import { damage } from "../src/gp-slide.js";
import { toolReach } from "../src/gp-service.js";
import { travel } from "../src/gp-dynamics.js";
import { preferences } from "../src/gp-drive.js";

test("Career awards use solo results and preserve the best speed and drift", () => {
  const p = driver(0, 0, 0);
  p.d = 1000;
  p.gear.best = 42;
  p.peak = 219;
  p.pit = { stops: 1 };
  const one = classify(stats(), p, 1);
  p.gear.best = 20;
  p.peak = 194;
  p.d = 3000;
  const two = classify(one, p, 4);
  assert.equal(one.metres, 1000);
  assert.deepEqual(two, {
    starts: 2,
    wins: 1,
    podiums: 1,
    metres: 4000,
    stops: 2,
    drift: 42,
    speed: 219,
  });
  const board = cabinet({ completed: 32, endurance: [10, 10, 10, 10] }, true);
  assert.ok(
    board.includes("40/40") &&
      board.includes("Cup winner earned") &&
      board.includes("Endurance earned"),
  );
});
test("Replay after serialisation retains service positions, impact centre and stroke", () => {
  const p = driver(3, 2, 0),
    run = recording();
  p.pit = { phase: "service", remaining: 3.25 };
  p.suspension.stroke[0] = 0.085;
  damage(p, 0, 11, -0.74);
  run.capture(0, [p], "Rain", "Day to night");
  p.pit.remaining = 2;
  p.suspension.stroke[0] = 0;
  damage(p, 0, 12, 0.73);
  run.capture(1, [p], "Rain", "Day to night");
  const saved = recording(3600, JSON.parse(JSON.stringify(run.frames)));
  const first = saved.read(0).players[0];
  assert.equal(first.suspension.stroke[0], 0.085);
  assert.equal(first.pit.remaining, 3.25);
  assert.ok(
    first.gear.strikes[0] < -0.7 &&
      saved.read(1).players[0].gear.strikes[0] > -0.1,
  );
  assert.equal(saved.duration, 1);
  assert.equal(saved.read(0.5).time, "Day to night");
});
test("Impact centres stay within each panel through repeated contact", () => {
  const p = driver(1, 0, 0);
  for (let i = 0; i < 120; i++) damage(p, i % 4, 20, i % 2 ? -100 : 100);
  assert.deepEqual(
    p.gear.strikes.map((x) => +x.toFixed(2)),
    [0.83, -0.83, 1.16, -1.16],
  );
  assert.ok(p.gear.panels.every((x) => x <= 1 && x > 0.95));
});
test("Suspension settles after kerb and braking loads on every model", () => {
  for (let i = 0; i < 12; i++) {
    const p = driver(i, 0, 0);
    p.v = 45;
    p.x = 5.76;
    p.accel = -16;
    for (let j = 0; j < 100; j++) travel(p, 0.003, 1 / 90);
    assert.ok(Math.abs(p.suspension.roll) > 0.01);
    p.v = p.accel = p.x = 0;
    for (let j = 0; j < 300; j++) travel(p, 0, 1 / 90);
    assert.ok(p.suspension.stroke.every((x) => Math.abs(x) < 0.004));
  }
});
test("Pit guns engage twice and retract before release", () => {
  assert.equal(toolReach(5), 0);
  assert.equal(toolReach(0), 0);
  assert.ok(
    toolReach(3.9) > 0.95 && toolReach(1.3) > 0.95 && toolReach(2.65) < 0.7,
  );
});
test("Moving light setting persists independently from weather", () => {
  const saved = preferences(
    JSON.stringify({ time: "Day to night", weather: "Rain" }),
  );
  assert.equal(saved.time, "Day to night");
  assert.equal(saved.weather, "Rain");
});

import { webm, vp8Frame } from "../src/gp-webm.js";
test("Clip writer rejects empty and unencoded frames, and bounds the clip length", () => {
  assert.throws(() => vp8Frame("data:image/png;base64,"), /WebP/);
  assert.throws(() => vp8Frame("data:image/webp;base64,AAAA"), /lossy/);
  assert.throws(() => webm([], 640, 480, 50), /length/);
  assert.throws(() => webm(new Array(651), 640, 480, 50), /length/);
});
