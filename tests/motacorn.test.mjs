import test from "node:test";
import assert from "node:assert/strict";
import {
  race,
  circuit,
  step,
  events,
  routes,
  score,
  bikes,
  progress,
  record,
} from "../src/motacorn/model.js";
import { motorcycle } from "../src/motacorn/bike.js";
const tracks = routes.map((r, i) => circuit(i));
function ride(e, bike = 2, weather = e.weather) {
  const g = race(tracks[e.track], { ...e, assist: true, bike, weather });
  while (!g.p.done && g.ticks < 60 * 250) {
    const p = g.p;
    step(g, { go: true, tuck: true, left: p.x > -0.65, right: p.x < -1.2 });
  }
  return g.p;
}
test("Course length, rolling grid, gates, banking and seam", () => {
  for (const t of tracks) {
    let len = 0;
    for (let i = 0; i < t.length; i++)
      len += t.sample(i).p.distanceTo(t.sample(i + 1).p);
    assert.ok(Math.abs(len - t.length) < t.length * 0.01);
    assert.equal(t.sample(t.length), t.sample(0));
    assert.equal(t.zones.length, 4);
    for (const z of t.zones)
      assert.ok(
        z.entry > 0 && z.entry < z.apex && z.apex < z.out && z.out < t.length,
      );
    assert.equal(
      new Set(race(t, { bike: 0 }).riders.map((p) => p.prevD)).size,
      4,
    );
  }
});
test("A reverse crossing, a skipped sector and a repeated exit cannot score", () => {
  const g = race(tracks[0], { bike: 2, laps: 1 }),
    p = g.p,
    t = g.track;
  p.d = t.length + 0.01;
  progress(g, p, t.length - 0.01);
  assert.equal(p.lap, 0);
  p.d = -0.05;
  progress(g, p, 0.01);
  assert.equal(p.lap, 0);
  const z = t.zones[0];
  p.d = z.out + 0.1;
  p.v = 11;
  progress(g, p, z.out - 0.1);
  progress(g, p, z.out - 0.1);
  assert.equal(p.exits, 1);
  p.contact = true;
  p.d = t.zones[1].out + 0.1;
  progress(g, p, p.d - 0.2);
  assert.equal(p.exits, 1);
});
for (const [i, e] of events.entries())
  test("Crown " + (i + 1) + " — " + e.name, () => {
    const p = ride(e);
    assert.equal(score(e, p), "");
    assert.ok(p.done && p.times.length === e.laps);
    assert.ok(score(e, { ...p, done: false }));
    assert.ok(score(e, { ...p, sectors: p.sectors - 1 }));
    for (const [field, max, wrong] of [
      ["ms", e.limit, 1],
      ["exits", e.exits, -1],
      ["place", e.place, 1],
      ["hits", e.hits, 1],
    ])
      if (max) {
        assert.equal(score(e, { ...p, [field]: max }), "");
        assert.ok(score(e, { ...p, [field]: max + wrong }));
      }
  });
test("Crown progress survives reload, failed replay and repeated award", () => {
  let profile = { won: 0, best: {} };
  assert.equal(record(profile, 1, "L1", ride(events[1])), false);
  for (const [i, e] of events.entries()) {
    const p = ride(e);
    assert.equal(record(profile, i, "L" + i, p), true);
    profile = JSON.parse(JSON.stringify(profile));
    assert.equal(record(profile, i, "L" + i, p), false);
    assert.equal(record(profile, i, "L" + i, { ...p, done: false }), false);
    assert.equal(profile.won, i + 1);
  }
  assert.equal(new Set(events.map((e) => e.prize)).size, 8);
  assert.equal(Object.keys(profile.best).length, 8);
  assert.equal(record(profile, -1, "changed", ride(events[0]), false), false);
  assert.equal(profile.best.changed, undefined);
});
test("Rider and bike geometry, steering, suspension and idle recovery", () => {
  for (const [i, b] of bikes.entries()) {
    const m = motorcycle(i, { part: i + 1 });
    const g = race(tracks[1], {
      bike: i,
      skill: "Sport",
      weather: "Dry",
      laps: 2,
    });
    m.root.traverse((o) => {
      if (o.geometry) {
        o.geometry.computeBoundingSphere();
        assert.ok(isFinite(o.geometry.boundingSphere.radius));
      }
    });
    for (let n = 0; n < 130; n++) step(g, { go: true, right: n > 110 });
    assert.ok(g.p.lean > 0);
    step(g, { brake: true });
    m.update(g.p, g.p.roll);
    assert.ok(m.wheels[0].rotation.x < 0);
    assert.ok(m.lean.rotation.z < 0);
    for (let n = 0; n < 200; n++) step(g, { brake: true });
    assert.equal(g.p.v, 0);
    assert.equal(g.p.lean, 0);
  }
});
for (let i = 0; i < 6; i++)
  test(
    bikes[i].name + " finishes a two-lap Open Ride on all four routes",
    () => {
      for (let j = 0; j < 4; j++) {
        const p = ride(
          { ...events[j], laps: 2 },
          i,
          ["Dry", "Rain", "Fog", "Dust"][(i + j) % 4],
        );
        assert.equal(p.done, true);
        assert.equal(p.sectors, 8);
        assert.equal(p.times[0] + p.times[1], p.ms);
      }
    },
  );
