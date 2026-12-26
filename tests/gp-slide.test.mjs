import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { cars, driver, advance, surfaces, course } from "../src/gp-model.js";
import { damage, slideStep } from "../src/gp-slide.js";
import { contacts, chassis } from "../src/gp-dynamics.js";
import { rubber } from "../src/gp-trails.js";

const dt = 1 / 90;
const go = (car = 0, v = 32) => Object.assign(driver(car, 0, 0), { x: 0, v });
function roll(p, keys, n, road = surfaces.Clear) {
  for (let i = 0; i < n; i++) advance(p, keys, 0, dt, i * dt, road);
}
test("The handbrake unloads the rear axle, reduces speed and restores grip", () => {
  course(0);
  for (const car of cars.keys()) {
    const p = go(car),
      control = go(car);
    roll(p, { right: true, drift: true }, 44);
    roll(control, { right: true }, 44);
    assert.ok(p.gear.sliding && p.gear.yaw > 0.2 && p.gear.best > 3);
    assert.ok(p.v < control.v && p.slip > control.slip);
    const best = p.gear.best;
    roll(p, { left: true }, 38);
    assert.ok(Math.abs(p.gear.yaw) < 0.1);
    roll(p, {}, 200);
    assert.equal(p.gear.chain, 0);
    assert.ok(p.gear.best >= best);
    assert.ok(Math.abs(p.gear.yaw) < 0.001);
  }
});
test("Rain extends the slide and low speed prevents initiation", () => {
  const dry = go(),
    wet = go(),
    slow = go(3, 1);
  for (const p of [dry, wet, slow]) {
    p.turn = -1;
    for (let i = 0; i < 42; i++)
      slideStep(
        p,
        { drift: true },
        0,
        p === wet ? 0.72 : 1,
        dt,
        chassis[p.car][0],
      );
    p.turn = 0;
    for (let i = 0; i < 35; i++)
      slideStep(p, {}, 0, p === wet ? 0.72 : 1, dt, chassis[p.car][0]);
  }
  assert.equal(slow.gear.yaw, 0);
  assert.ok(wet.gear.yaw < dry.gear.yaw);
});
test("Damage follows impact direction, saturates and resets at the next start", () => {
  const a = go(),
    b = go(2, 12);
  b.d = 4;
  contacts([a, b], 1200, dt);
  assert.ok(a.gear.panels[0] > 0 && b.gear.panels[1] > 0);
  assert.equal(a.gear.panels[1] + b.gear.panels[0], 0);
  a.x = 5.79;
  a.dx = 8;
  roll(a, { right: true }, 1);
  assert.ok(a.gear.panels[3] > 0 && a.gear.panels[2] === 0);
  for (let i = 0; i < 100; i++) damage(a, i % 4, 40);
  assert.equal(a.gear.damage, 1);
  assert.ok(a.gear.panels.every((n) => n <= 1));
  const next = go();
  assert.equal(next.gear.damage, 0);
  assert.equal(next.gear.best, 0);
});
test("A tyre trail follows both rear wheels, stays bounded, and clears on restart", () => {
  const scene = new T.Scene(),
    p = go(),
    fleet = [{ wheels: [{ position: new T.Vector3(1, 0.3, 1.43) }] }];
  const marks = rubber(scene, (d, x, h) => new T.Vector3(x, h, -d));
  const geo = scene.children[0].geometry;
  p.gear.sliding = true;
  for (let i = 0; i < 1200; i++) {
    p.d++;
    marks.update([p], fleet, "Clear");
  }
  assert.equal(geo.drawRange.count, geo.attributes.position.count);
  assert.ok(geo.attributes.position.array.every(Number.isFinite));
  assert.ok(
    geo.attributes.position.getX(0) < 0 && geo.attributes.position.getX(6) > 0,
  );
  marks.reset();
  assert.equal(geo.drawRange.count, 0);
});
