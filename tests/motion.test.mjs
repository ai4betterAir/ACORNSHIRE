import test from "node:test";
import assert from "node:assert/strict";
import {
  advanceVehicle,
  goalsFor,
  hitGate,
  grade,
  surface,
} from "../src/motion.js";
const stages = [
  ["drive", "fly"],
  ["boat", "fly"],
  ["drive", "boat", "fly"],
];
const initial = (level, kind, fast, rig) => ({
  level,
  kind,
  fast,
  rig,
  speed: 0,
  d: 0,
  lane: 0,
  x: 0,
  y: 0,
  vy: 0,
  slide: 0,
});
test("Every ring is reachable for both tools, every unlocked kit, all fourteen paths and three frame rates", () => {
  for (const [level, modes] of stages.entries())
    for (const [leg, kind] of modes.entries()) {
      for (const fast of [false, true])
        for (let rig = 0; rig <= level; rig++)
          for (const dial of [1, 0.75])
            for (const dt of [1 / 60, 1 / 24, 0.125]) {
              const f = initial(level, kind, fast, rig);
              const pace = (8.2 + level * 1.3 + (fast ? 1.2 : 0)) * dial;
              const goals = goalsFor(kind, level, leg, fast);
              for (const goal of goals) {
                f.lane = goal.lane;
                for (let i = 0; f.d < goal.d && i < 1000; i++)
                  advanceVehicle(f, dt, goal.high || goal.slow, pace, true);
                assert.ok(
                  f.d >= goal.d && hitGate(f, goal, pace),
                  JSON.stringify({ f, goal, pace, dt }),
                );
              }
            }
    }
});
test("Reef brake gates reject full speed and accept a controlled approach", () => {
  const f = initial(1, "boat", true, 1);
  const gate = goalsFor("boat", 1, 0, true)[2];
  f.x = 2.92 * gate.lane;
  f.lane = gate.lane;
  f.d = gate.d - 7;
  f.speed = 10;
  assert.ok(gate.slow && !hitGate(f, gate, 10));
  for (let i = 0; i < 18; i++) advanceVehicle(f, 1 / 30, true, 10, true);
  assert.ok(hitGate(f, gate, 10));
});
test("Coastal kit reduces crosswind, alpine kit increases steering response", () => {
  const runs = [0, 1, 2].map((rig) => {
    const f = initial(2, "fly", false, rig);
    f.d = 15;
    f.lane = 1;
    advanceVehicle(f, 0.12, false, 11, true);
    return f;
  });
  assert.ok(
    Math.abs(runs[1].drift) < Math.abs(runs[0].drift) && runs[2].x > runs[0].x,
  );
});
test("Summit slopes change speed while boat height varies with time", () => {
  const f = initial(2, "drive", false, 0);
  const flat = { ...f, level: 0 };
  advanceVehicle(f, 0.125, false, 10, true);
  advanceVehicle(flat, 0.125, false, 10, true);
  assert.ok(grade(2, f) > 0 && grade(2, flat) === 0 && flat.speed > f.speed);
  assert.notEqual(surface(2, 1, 3), surface(2, 1, 4));
});
