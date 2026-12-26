import { test } from "node:test";
import assert from "node:assert/strict";
import { driver, surfaces, cars, advance } from "../src/gp-model.js";
import { contactPatch } from "../src/gp-tyres.js";
import {
  circuits,
  levels,
  restore,
  prizes,
  requirement,
  prize,
} from "../src/gp-tour.js";

function run(car, road, state = {}, curve = 0, ticks = 1) {
  const p = Object.assign(driver(car, 0, false), { v: 65, x: 0 }, state);
  for (let n = 0; n < ticks; n++)
    contactPatch(p, surfaces[road], curve, 1 / 90, cars[car].max);
  return p.tyres;
}
test("Wet painted kerbs, tyre compounds and aero change high-speed grip", () => {
  const wet = run(9, "Rain");
  const painted = run(9, "Rain", { x: -5.6 });
  assert.ok(wet.grip > painted.grip && painted.water > 0);
  assert.equal(run(9, "Rain", { x: 5.6, v: 18 }).water, 0);
  assert.ok(run(10, "Rain", { x: 5.6 }).water < painted.water);
  assert.ok(run(10, "Dust").grip > run(10, "Clear").grip);
  assert.ok(run(11, "Clear").downforce > run(10, "Clear").downforce);
});
test("Loaded tyres heat up, rain cools, and gear changes briefly interrupt power", () => {
  assert.ok(
    run(9, "Clear", {}, 0.012, 900).temperature >
      run(9, "Clear", {}, 0, 900).temperature,
  );
  assert.ok(
    run(9, "Rain", {}, 0, 900).temperature <
      run(9, "Clear", {}, 0, 900).temperature,
  );
  assert.ok(run(11, "Clear", { throttle: 1 }).shift > 0);
  assert.equal(run(11, "Clear", { throttle: 1 }, 0, 15).shift, 0);
});
test("Hot brakes lengthen a stop and cool in airflow", () => {
  const cars = [40, 610].map((rotor) => {
    const p = driver(9, 0, false);
    p.v = 45;
    p.tyres.rotor = rotor;
    for (let j = 0; j < 500 && p.v; j++)
      advance(p, { brake: true }, 0, 1 / 90, j / 90, surfaces.Clear);
    assert.equal(p.v, 0);
    return p;
  });
  assert.ok(cars[1].d > cars[0].d);
  const p = cars[1];
  assert.ok(p.tyres.fade > 0);
  p.brake = false;
  p.v = 42;
  for (let j = 0; j < 900; j++) contactPatch(p, surfaces.Clear, 0, 1 / 90, 70);
  assert.equal(p.tyres.fade, 0);
});
test("Returning champions retain records, and each new event unlocks its own part", () => {
  for (const items of [circuits, cars])
    assert.equal(new Set(items.map((x) => x.name)).size, 12);
  assert.equal(levels.length, 32);
  const times = { "cup-23": 107, "cup-31": 122, "11-2-Rain": 101 };
  const p = restore(
    JSON.stringify({
      completed: 24,
      times: { ...times, "cup-32": 4, "12-2": 17 },
      drivers: [{ car: 8, color: 8, kit: [9, 10] }],
    }),
  );
  assert.equal(p.completed, 24);
  assert.deepEqual(p.times, times);
  assert.deepEqual(p.drivers[0].kit.slice(0, 2), [9, 0]);
  for (let i = 24; i < 32; i++) {
    const [group, part] = prizes[i];
    assert.equal(requirement(group, part), i + 1);
    assert.ok(prize(i + 1));
    const kit = Array(7).fill(0);
    kit[group] = part;
    const saved = (completed) =>
      restore(JSON.stringify({ completed, drivers: [{ car: 11, kit }] }))
        .drivers[0].kit[group];
    assert.equal(saved(i), 0);
    assert.equal(saved(i + 1), part);
  }
});
