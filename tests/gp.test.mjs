import { test } from "node:test";
import assert from "node:assert/strict";
import {
  advance,
  bot,
  cars,
  driver,
  finish,
  lap,
  pads,
} from "../src/gp-model.js";
import { point, bend } from "../src/gp-view.js";
test("Lighthouse Loop closes smoothly and all boost strips sit on the track", () => {
  assert.ok(point(0).distanceTo(point(lap)) < 0.0001);
  for (let i = 0; i < lap; i++) {
    assert.ok(Math.abs(bend(i)) < 0.06);
    assert.ok(Math.abs(point(i).distanceTo(point(i + 1)) - 1) < 0.02);
  }
  for (const [d, x] of pads) assert.ok(d > 0 && d < lap && Math.abs(x) < 4);
});
for (const [index, car] of cars.entries())
  test(
    car.name + " completes two laps with cruise, gas and each CPU driver",
    () => {
      for (const i of [-2, -1, 0, 1, 2]) {
        const p = driver(index, index, 0);
        for (let n = 1; n <= 110 * 90 && !p.done; n++) {
          const k = bend(p.d),
            before = p.d;
          const input =
            i >= 0
              ? bot(p, i, k)
              : { left: false, right: false, gas: i === -1, brake: false };
          advance(p, input, k, 1 / 90, n / 90);
          assert.ok(
            p.v <= 65 && p.v >= 0 && p.d >= before && Math.abs(p.x) <= 5.8,
          );
          if (i === -2) assert.equal(p.hit, 0);
        }
        assert.equal(p.d, finish);
        assert.ok(p.done > finish / 65 && p.done < 100);
      }
    },
  );
test("Boost, brakes, guard rails, independent drivers and final time", () => {
  const a = driver(0, 1, 0),
    b = driver(0, 2, 1);
  const gas = { left: false, right: false, gas: true, brake: false };
  a.d = pads[0][0] - 0.1;
  a.x = pads[0][1];
  a.v = 50;
  advance(a, gas, 0, 0.01, 2);
  assert.ok(a.boost > 2);
  assert.equal(b.d, 0);
  const speed = a.v;
  advance(a, { ...gas, brake: true }, 0, 0.01, 2.01);
  assert.ok(a.v < speed);
  a.x = 5.8;
  a.dx = 5;
  advance(a, { ...gas, right: true }, 0, 0.01, 2.02);
  assert.ok(a.hit > 0 && a.v < 40 && !a.boost);
  a.d = finish - 0.01;
  advance(a, gas, 0, 0.01, 57);
  const done = a.done;
  advance(a, gas, 0, 0.01, 63);
  assert.equal(a.done, done);
  assert.ok(done < 57);
});
