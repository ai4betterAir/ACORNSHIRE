import { test } from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera } from "three";
import { cameras, drivetrain, preferences } from "../src/gp-drive.js";
import { frameCamera } from "../src/gp-camera.js";
import { bend, point, configure } from "../src/gp-view.js";
import { driver, cars, lap } from "../src/gp-model.js";

test("Driving settings ignore corrupt data and honour reduced motion", () => {
  const defaults = preferences(null, true);
  assert.equal(defaults.motion, false);
  for (const value of [
    "not JSON",
    "null",
    '{"camera":99,"weather":true,"volume":null,"motion":1}',
  ])
    assert.deepEqual(preferences(value, true), defaults);
  const valid = {
    camera: "Bonnet",
    weather: "Rain",
    quality: "High",
    time: "Sunset",
    motion: false,
    volume: 0,
    skill: "Club",
  };
  assert.deepEqual(
    preferences(JSON.stringify({ ...valid, completed: 8 })),
    valid,
  );
  assert.equal(preferences('{"volume":170}').volume, 100);
});

test("Each car shifts six gears with a distinct idle and bounded engine frequency", () => {
  const idle = new Set();
  for (const [car, spec] of cars.entries()) {
    const p = driver(car, 0, 0);
    idle.add(drivetrain(p).frequency);
    let gear = 1,
      rpm = 0;
    for (p.v = 0; p.v <= 65; p.v += 0.1) {
      const d = drivetrain(p);
      assert.ok(
        d.frequency >= 35 && d.frequency < 800 && d.rev >= 0 && d.rev <= 1,
      );
      if (d.gear !== gear) {
        assert.equal(d.gear, gear + 1);
        assert.ok(d.rpm < rpm);
      }
      gear = d.gear;
      rpm = d.rpm;
    }
    assert.equal(gear, 6, spec.name);
  }
  assert.equal(idle.size, cars.length);
});

test("All camera poses stay finite through every circuit seam and screen shape", () => {
  const camera = new PerspectiveCamera(),
    options = preferences(null);
  for (const track of [0, 1, 2, 3]) {
    configure(track, 2);
    for (const car of cars.keys())
      for (const aspect of [0.46, 0.91, 1.35, 1.78, 2.16]) {
        const p = driver(car, 0, 0),
          state = { x: 0, roll: 0, valid: false };
        camera.aspect = aspect;
        for (options.camera of cameras)
          for (const d of [-6, 0, lap * 0.36, lap - 0.1, lap, lap + 0.1]) {
            Object.assign(p, { d, v: 65, x: 5.8, dx: 4, turn: 1 });
            frameCamera(camera, p, options, point, bend, state, 1 / 60);
            assert.ok(camera.position.distanceTo(point(d, p.x)) < 15);
            assert.ok(camera.fov >= 40 && camera.fov <= 88);
            assert.ok(Math.abs(camera.quaternion.length() - 1) < 1e-6);
          }
      }
  }
});
