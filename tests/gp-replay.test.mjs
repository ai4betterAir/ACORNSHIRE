import test from "node:test";
import assert from "node:assert/strict";
import { recording } from "../src/gp-replay.js";
import { hydroplane } from "../src/gp-water.js";
import { driver, surfaces } from "../src/gp-model.js";
import {
  pitState,
  pitRequest,
  pitStep,
  guidePastLane,
} from "../src/gp-endurance.js";
import { tunnelLight } from "../src/gp-circuits.js";

test("Replay interpolates the field independently of live damage and tyre changes", () => {
  const p = driver(0, 0, 0),
    q = driver(1, 1, 1),
    race = recording();
  p.pit = pitState();
  race.capture(0, [p, q], "Clear", "Day");
  p.d = 12;
  q.d = 14;
  p.gear.panels[0] = 1;
  p.suspension.road[2] = 0.1;
  p.pit.tyre = "Wet";
  p.tyres.temperature = 99;
  race.capture(0.2, [p, q], "Rain", "Night");
  const frame = race.read(0.1);
  assert.deepEqual(
    frame.players.map((car) => car.d),
    [6, 7],
  );
  assert.equal(frame.players[0].suspension.road[2], 0.05);
  assert.equal(frame.players[0].gear.panels[0], 0);
  assert.equal(frame.players[0].tyres.temperature, 46);
  assert.equal(frame.players[0].pit.tyre, "Road");
  assert.equal(frame.weather, "Clear");
  assert.equal(race.read(1).weather, "Rain");
  assert.equal(race.read(0).players[0].d, 0);
});
test("Replay memory stays bounded while retaining the grid and final service state", () => {
  const tape = recording(32),
    p = driver(1, 1, 0);
  for (let i = 0; i < 10000; i++) {
    p.d = i;
    tape.capture(i / 10, [p], "Clear", "Day");
  }
  p.done = 999.9;
  tape.capture(p.done, [p], "Clear", "Day", true);
  assert.ok(tape.size <= 32);
  assert.equal(tape.read(0).players[0].d, 0);
  assert.equal(tape.read(tape.duration).players[0].done, 999.9);
  assert.ok(Math.abs(tape.read(492).players[0].d - 4920) < 1e-6);
});
test("Puddles cost grip at speed, repeat on the next lap and drain as rain clears", () => {
  const p = driver(0, 0, 0);
  p.pit = pitState();
  p.v = 58;
  for (; p.d < 1200 && hydroplane(p, surfaces.Rain) < 0.4; p.d++);
  const value = hydroplane(p, surfaces.Rain);
  assert.ok(value >= 0.4);
  p.d += 1200;
  assert.equal(hydroplane(p, surfaces.Rain, 1200), value);
  assert.equal(hydroplane(p, surfaces.Clear), 0);
  assert.equal(hydroplane(p, { rain: 0.5 }, 1200), value * 0.5);
  p.pit.tyre = "Wet";
  assert.ok(hydroplane(p, surfaces.Rain, 1200) < value * 0.4);
  p.v = 24;
  assert.equal(hydroplane(p, surfaces.Rain), 0);
});
test("All four pit slots separate from passing cars, brake, stop and merge before the lap line", () => {
  for (let i = 0; i < 4; i++) {
    const p = driver(i, 0, 0);
    p.pit = pitState();
    p.v = 59;
    assert.equal(pitRequest(p, 1200, 3600, i), true);
    p.d = p.pit.target - 125;
    let stopped = 0,
      prev = p.d;
    for (let k = 0; k < 2100; k++) {
      pitStep(p, surfaces.Clear, 0.01);
      assert.ok(p.d >= prev - 1e-6);
      prev = p.d;
      if (p.d > 1118 && p.d < 1183) {
        assert.ok(p.x >= 4.6 && p.v <= 14);
        const rival = { d: p.d, x: 5, dx: 3 };
        guidePastLane(rival, 1200);
        assert.ok(rival.x <= 1.24);
      }
      if (p.pit.phase === "service") {
        stopped++;
        assert.equal(p.v, 0);
      }
      if (p.pit.phase === "road") break;
    }
    assert.ok(stopped >= 500 && stopped <= 501);
    assert.equal(p.pit.stops, 1);
    assert.ok(p.d < 1200 && p.x < 2);
  }
});
test("Tunnel lighting fades across each portal and wraps to the next lap", () => {
  const route = { scene: "redgum", length: 2210 };
  assert.equal(tunnelLight(route, 120), 0);
  assert.equal(tunnelLight(route, 180), 0.5);
  assert.equal(tunnelLight(route, 2210 + 256), 1);
  assert.equal(tunnelLight(route, 342), 0);
  assert.equal(tunnelLight({ scene: "dock" }, 256), 0);
});
