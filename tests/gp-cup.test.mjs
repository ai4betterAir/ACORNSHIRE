import { test } from "node:test";
import assert from "node:assert/strict";
import { configure, bend, point, minimap } from "../src/gp-view.js";
import {
  circuits,
  levels,
  equipment,
  restore,
  passed,
  prize,
  requirement,
} from "../src/gp-tour.js";
import { cars, lap, pads, finish } from "../src/gp-model.js";
import { simulate } from "./gp-pilot.mjs";
for (const [i, route] of circuits.entries())
  test(route.name + " track, start line, bounds and minimap", () => {
    configure(i, 2);
    assert.equal(lap, route.length);
    assert.equal(finish, lap * 2);
    assert.ok(point(0).distanceTo(point(lap)) < 0.001);
    for (let d = 0; d < lap; d++) {
      assert.ok(Math.abs(bend(d)) < 0.06);
      const [x, y] = minimap(point(d));
      assert.ok(x > 12 && x < 288 && y > 12 && y < 208);
      assert.ok(Math.abs(point(d).distanceTo(point(d + 1)) - 1) < 0.03);
    }
    assert.equal(pads.length, 6);
    for (const [d, x] of pads) assert.ok(d > 8 && d < lap && Math.abs(x) < 4);
  });
for (const [n, level] of levels.entries())
  test(level.title + " is achievable with every car", () => {
    for (let i = 0; i < cars.length; i++)
      assert.ok(simulate(n, i).passed, cars[i].name);
    assert.ok(prize(n + 1).length > 0);
    assert.ok(!passed(level, { done: 0 }, 1));
    if (n > 0)
      assert.ok(!passed(level, { done: 1000, hits: 20, boosts: 0 }, 4));
  });
test("Cup progress and customisation survive a reload without unlocking unearned parts", () => {
  const p = restore("bad");
  for (let group = 0; group < equipment.length; group++) {
    assert.equal(requirement(group, 0), 0);
    assert.equal(requirement(group, 1), 0);
    assert.ok(requirement(group, 2) > 0);
    assert.ok(requirement(group, 3) > 0);
  }
  p.drivers[0].kit = equipment.map(() => 3);
  assert.deepEqual(
    restore(JSON.stringify(p)).drivers[0].kit,
    equipment.map(() => 0),
  );
  p.completed = 8;
  p.times["1-2"] = 65.4;
  assert.deepEqual(restore(JSON.stringify(p)), p);
});

import { changeCar, originalLook } from "../src/gp-tour.js";
test("Each driver keeps separate finishes, spokes and Cup parts for each car", () => {
  let p = restore(
    JSON.stringify({
      completed: 5,
      drivers: [{ car: 0, color: 1, kit: [2, 0, 2, 1, 0] }],
    }),
  );
  let a = p.drivers[0];
  assert.deepEqual(a.kit, [2, 0, 2, 1, 0, 0]);
  for (const [i, color] of [
    [4, 3],
    [5, 4],
  ]) {
    changeCar(a, i);
    assert.equal(a.color, color);
    assert.deepEqual(a.kit, [0, 0, 0, 0, 0, 0]);
    a.kit[5] = 3;
    a.color = i - 2;
  }
  p = restore(JSON.stringify(p));
  a = p.drivers[0];
  changeCar(a, 4);
  assert.equal(a.kit[5], 3);
  assert.equal(a.color, 2);
  changeCar(p.drivers[1], 4);
  assert.deepEqual(p.drivers[1].kit, originalLook(4).kit);
  changeCar(a, 0);
  assert.equal(a.color, 1);
  assert.deepEqual(a.kit, [2, 0, 2, 1, 0, 0]);
});
test("Invalid saved options and unearned parts are rejected on inactive cars", () => {
  const p = restore(
    JSON.stringify({
      completed: 1,
      drivers: [
        { car: 0, setups: { 4: { color: 12, kit: [2, 3, 3, 3, 3, 3] } } },
      ],
    }),
  );
  changeCar(p.drivers[0], 4);
  assert.equal(p.drivers[0].color, 3);
  assert.deepEqual(p.drivers[0].kit, [2, 0, 0, 0, 0, 0]);
});
