import { test } from "node:test";
import assert from "node:assert/strict";
import * as v from "../src/valley-model.js";

function move(s, duration, control = {}) {
  for (let t = 0; t < duration - 0.000001; t += 1 / 60) {
    v.step(
      s,
      { guide: true, thrust: 1, turn: 0, lift: 0, ...control },
      Math.min(1 / 60, duration - t),
    );
  }
}
function perform(s, end = 27, dt = 0.18) {
  for (let n = 0; s.index < end && n < 240 / dt; n++) {
    if (v.check(s)) v.advance(s);
    move(s, dt);
  }
  assert.equal(s.index, end);
}
test("Ten missions in order, single rewards, checkpoint persistence and race time", () => {
  for (const frame of [1 / 60, 1 / 24, 0.18]) {
    let s = v.fresh();
    for (let i = 1; i <= 27; i++) {
      perform(s, i, frame);
      const expected = v.missions
        .slice(0, v.mission(s))
        .reduce((total, m) => total + m[1], 0);
      assert.equal(v.coins(s), expected);
      if (!v.racing(s) && s.p.mode !== "fly") {
        s = v.restore(JSON.parse(JSON.stringify(s)));
        assert.equal(s.index, i);
      }
    }
    assert.ok(s.free && v.complete(s) && s.best > 0 && s.best < v.limit);
    assert.equal(v.coins(s), 2350);
    assert.ok(!v.advance(s));
    assert.equal(v.coins(s), 2350);
  }
});
test("Entering the jeep while walking gives exactly one reward", () => {
  const s = v.fresh();
  move(s, 2.1, { guide: false });
  assert.ok(s.p.v > 4);
  assert.equal(v.interaction(s), "Enter jeep");
  v.interact(s);
  assert.equal(s.p.mode, "drive");
  assert.equal(v.coins(s), 50);
  v.interact(s);
  v.interact(s);
  assert.equal(v.coins(s), 50);
});
test("Reverse, steering, obstacle collisions and a closed crossing", () => {
  const s = v.fresh();
  v.travel(s, 2);
  assert.equal(s.p.mode, "walk");
  perform(s, 1);
  move(s, 1.5, { thrust: -1, turn: 1, guide: false });
  assert.ok(s.p.v < 0 && Math.abs(s.p.h) > 0.1);
  assert.equal(v.canGo(-243, 216, "drive", false), false);
  assert.equal(v.canGo(0, 150, "drive", false), false);
  assert.equal(v.canGo(0, 150, "drive", true), true);
  assert.equal(v.canGo(0, 254, "walk", false), true);
  assert.equal(v.canGo(56, -128, "boat", false), true);
  assert.equal(v.canGo(0, -128, "boat", false), false);
  assert.equal(v.canGo(56, -128, "drive", false), false);
});
test("Manual boarding, flight controls and free exploration leave mission rewards unchanged", () => {
  const s = v.fresh();
  s.free = true;
  v.travel(s, 1);
  move(s, 1, { guide: false, turn: 1 });
  assert.ok(s.p.v > 0 && s.p.mode === "boat");
  v.travel(s, 3);
  move(s, 2, { guide: false, lift: 1 });
  const y = s.p.y;
  assert.ok(y > 12);
  move(s, 1, { guide: false, lift: -1 });
  assert.ok(s.p.y < y);
  v.travel(s, 4);
  assert.equal(v.coins(s), 0);
});
test("Race expiration and reloading a timed attempt both return to the start", () => {
  const s = v.fresh();
  perform(s, 23);
  assert.ok(v.racing(s));
  const loaded = v.restore(JSON.parse(JSON.stringify(s)));
  assert.equal(loaded.index, v.raceStart);
  assert.equal(loaded.p.mode, "walk");
  s.time = v.limit - 0.01;
  move(s, 0.02);
  assert.equal(s.index, v.raceStart);
  assert.ok(s.expired);
  assert.equal(s.time, 0);
  assert.equal(s.best, 0);
  perform(s);
  assert.equal(v.coins(s), 2350);
});
