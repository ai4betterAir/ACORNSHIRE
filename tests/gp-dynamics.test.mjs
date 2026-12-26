import { test } from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { chassis, contacts, suspension, travel } from "../src/gp-dynamics.js";
import { cars } from "../src/gp-model.js";
import { configure, point } from "../src/gp-view.js";
import { landmarks } from "../src/gp-landmarks.js";
import { batch } from "../src/gp-parts.js";
import { circuits } from "../src/gp-tour.js";

const dt = 1 / 120;
const driver = (car, d, v, x = 0) => ({
  car, d, v, x, dx: 0, accel: 0, contact: 0, contacts: 0, boost: 1,
  suspension: suspension(),
});

test("A rear impact transfers momentum across the timing line without adding distance", () => {
  const a = driver(4, 1198, 38), b = driver(2, 2, 19);
  const momentum = () => chassis[4][3] * a.v + chassis[2][3] * b.v;
  const before = momentum();
  contacts([a, b], 1200, dt);
  assert.ok(a.v < b.v && a.v > 19 && b.v > 19);
  assert.ok(Math.abs(momentum() - before) < 1e-7);
  assert.deepEqual([a.d, b.d, a.contacts, b.contacts, a.boost], [1198, 2, 1, 1, 0]);
  contacts([a, b], 1200, dt);
  assert.equal(b.contacts, 1);
});

test("Side contact separates cars and gives the lighter car a bigger kick", () => {
  const a = driver(4, 10, 33), b = driver(5, 11, 31, 1.95);
  a.dx = 4;
  contacts([a, b], 1200, dt);
  assert.ok(b.x - a.x > 2 && b.dx > a.dx && b.dx > 4 - a.dx);
  assert.ok(a.suspension.yawRate * b.suspension.yawRate < 0);
  assert.ok(a.v < 33 && b.v < 31);
});

test("A stopped car can be nudged but a finisher is clear of traffic", () => {
  const a = driver(1, 10, 20), b = driver(0, 14, 0);
  b.done = true;
  contacts([a, b], 1200, dt);
  assert.equal(b.v, 0);
  b.done = false;
  contacts([a, b], 1200, dt);
  assert.ok(b.v > a.v && a.v > 0);
});

test("Every chassis dives under braking, unloads on crests, settles and rides kerbs", () => {
  assert.equal(chassis.length, cars.length);
  for (const car of cars.keys()) {
    const p = driver(car, 10, 32), s = p.suspension;
    p.accel = -14;
    for (let n = 0; n < 50; n++) travel(p, 0.013, dt);
    assert.ok(s.pitch < -0.009 && s.roll > 0.009);
    travel(p, 0, dt, -0.005);
    assert.ok(s.load < 0.91);
    p.accel = 0;
    for (let n = 0; n < 180; n++) travel(p, 0, dt);
    assert.ok(Math.abs(s.pitch) < 0.003 && Math.abs(s.roll) < 0.003);
    p.x = 5.7;
    for (let n = 0; n < 70; n++) travel(p, 0, dt);
    assert.ok(s.heave > 0.01 && s.stroke[1] > s.stroke[0] + 0.02);
  }
});

for (const [id, names] of [
  [1, ["Cable car"]], [5, ["Cable car"]], [6, ["Rotor"]],
  [7, ["Wheel rim", "Observation pod"]],
  [8, ["Regatta"]], [10, ["Dish"]],
]) {
  const track = circuits[id];
  test(track.name + " landmark components move after batching", () => {
    configure(id, 2);
    const scene = new T.Scene(), root = new T.Group();
    const material = new T.MeshLambertMaterial();
    const assets = Object.fromEntries(
      ["villa", "lodge", "workshop", "warehouse"].map(k => [k, new T.Texture()]),
    );
    scene.add(root);
    landmarks(scene, root, track.biome ?? id, point, () => material, assets, track);
    batch(root);
    const pose = (name) => {
      const mesh = root.children.find(o => o.name === name && o.isInstancedMesh);
      assert.ok(mesh?.count > 0, name);
      const m = new T.Matrix4();
      mesh.getMatrixAt(0, m);
      assert.ok(m.elements.every(Number.isFinite));
      return m;
    };
    const before = names.map(pose);
    for (const update of root.userData.machines) update(2);
    names.forEach((name, i) => {
      const after = pose(name);
      assert.ok(!before[i].equals(after));
      if (name === "Observation pod")
        assert.ok(after.extractRotation(after).equals(new T.Matrix4()));
    });
  });
}
