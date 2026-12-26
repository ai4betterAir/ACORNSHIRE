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
  complete,
  recover,
  inWake,
  passingLine,
} from "../src/motacorn/model.js";
import { motorcycle } from "../src/motacorn/bike.js";
const tracks = routes.map((r, i) => circuit(i));
function ride(e, bike = e.loan ?? 2, weather = e.weather) {
  const g = race(tracks[e.track], { ...e, assist: true, bike, weather });
  while (!g.p.done && g.ticks < 60 * 370) {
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
      if (max != null) {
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
  assert.equal(new Set(events.map((e) => e.prize)).size, 32);
  assert.equal(Object.keys(profile.best).length, 32);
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
for (let i = 0; i < bikes.length; i++)
  test(
    bikes[i].name + " finishes a two-lap Open Ride on all twelve routes",
    () => {
      for (let j = 0; j < tracks.length; j++) {
        const p = ride(
          { ...events[j], track: j, laps: 2 },
          i,
          ["Dry", "Rain", "Fog", "Dust"][(i + j) % 4],
        );
        assert.equal(p.done, true);
        assert.equal(p.sectors, 8);
        assert.equal(p.times[0] + p.times[1], p.ms);
      }
    },
  );
test("Wet paint reduces grip with only the front tyre over the line", () => {
  function braking(weather, edge) {
    const g = race(tracks[4], { weather, bike: 6, laps: 2, skill: "Sport" });
    Object.assign(g.p, {
      x: edge ? g.track.width / 2 - 0.34 : 0,
      v: 28,
      lat: 3,
      lean: 0.4,
    });
    step(g, { brake: true });
    return g.p;
  }
  const wet = braking("Rain", true),
    dry = braking("Dry", false),
    road = braking("Rain", false);
  assert.ok(wet.kerb && !wet.off && wet.hits === 0);
  assert.ok(wet.grip < road.grip && road.grip < dry.grip);
  assert.ok(wet.v > road.v && road.v > dry.v);
});
test("Wake needs a moving rival ahead, with side clearance for a pass", () => {
  const p = { x: 0, d: 10 },
    front = { x: 0, d: 18, v: 27 };
  assert.ok(inWake(p, [front]));
  for (const o of [{ v: 0 }, { d: 34 }, { d: 10 }, { x: 1.7 }, { done: true }])
    assert.equal(inWake(p, [{ ...front, ...o }]), false);
  assert.equal(passingLine(p, front, [p, front], 6, 0.04), null);
  assert.equal(
    passingLine(p, front, [p, front, { x: 2, d: 12 }, { x: -2, d: 14 }], 6, 0),
    null,
  );
  assert.equal(passingLine(p, front, [p, front, { x: 2, d: 12 }], 6, 0), -2);
});
test("Trap boundaries, recovered laps and strict lap goals", () => {
  for (let n of [10, 11, 15, 17, 20]) {
    const e = events[n - 1],
      p = ride(e);
    if (e.peak) {
      assert.ok(score(e, { ...p, peak: e.peak - 0.1 }));
      assert.equal(score(e, { ...p, peak: e.peak }), "");
      const g = race(tracks[e.track], { ...e, bike: e.loan });
      g.p.d = g.track.trap[1] + 2;
      g.p.v = 81;
      progress(g, g.p, g.p.d - 1);
      assert.equal(g.p.peak, 0);
    } else {
      assert.ok(score(e, { ...p, fastest: e.fast }));
      assert.equal(score(e, { ...p, fastest: e.fast - 1 }), "");
    }
  }
  const g = race(tracks[1], { ...events[9], bike: 2 });
  g.p.d = 124;
  g.p.checkpoint = 114;
  g.p.sectors = 3;
  g.ticks = 3000;
  assert.ok(recover(g));
  assert.equal(g.p.d, 114);
  assert.equal(g.p.clean, false);
  g.p.d = g.track.length;
  progress(g, g.p, g.p.d - 0.2);
  assert.equal(g.p.times[0], 53000);
  assert.equal(g.p.fastest, Infinity);
  assert.deepEqual(g.p.invalidLaps, [true]);
  assert.ok(score(events[12], { ...ride(events[12]), ms: 143000 + 3000 }));
});
test("L16 and L24 reject a single missing goal. L21 counts exits per lap", () => {
  for (const n of [16, 24]) {
    const e = events[n - 1],
      p = { ...ride(e), place: 1, hits: 3, exits: e.exits };
    assert.equal(score(e, p), "");
    for (const miss of [{ place: 2 }, { hits: 4 }, { exits: p.exits - 1 }])
      assert.ok(score(e, { ...p, ...miss }));
  }
  const e = events[20],
    p = { ...ride(e), exits: 6 };
  assert.equal(score(e, { ...p, byLap: [2, 2, 2] }), "");
  assert.ok(score(e, { ...p, byLap: [3, 1, 2] }));
});
test("Twin Grid separates steering, braking, finishes and records on T05–T12", () => {
  for (const t of tracks.slice(4)) {
    const g = race(t, {
      twin: true,
      weather: "Dry",
      bike: 6,
      second: 8,
      assists: [true, true],
      laps: 2,
    });
    const [a, b] = g.riders;
    for (let j = 0; j < 85; j++) step(g, { go: true }, { go: true });
    step(g, { left: true, brake: true }, { right: true, brake: true });
    assert.ok(a.turn < 0 && b.turn > 0 && a.brake && b.brake);
    while (!complete(g) && g.ticks < 16000) step(g, { go: true }, { go: true });
    assert.ok(a.done && b.done && a.ms !== b.ms && a.place !== b.place);
    const profile = { best: {}, won: 0 };
    for (const p of [a, b]) record(profile, -1, "Open", p);
    assert.deepEqual(profile, { best: {}, won: 0 });
  }
});
test("Both wet practice sectors end after the first gate without rewards", () => {
  for (const level of [20, 23]) {
    const e = events[level],
      t = tracks[e.track],
      profile = { best: {}, won: level };
    const g = race(t, { ...e, assist: true, bike: 2, practice: true });
    while (!complete(g) && g.ticks < 2400) step(g, { go: true });
    assert.ok(g.p.done && g.p.d >= t.zones[0].out && g.p.d < t.zones[1].entry);
    assert.equal(record(profile, level, "L" + level, g.p), false);
    assert.equal(profile.won, level);
    assert.deepEqual(profile.best, {});
  }
});

test("All twelve bikes and venues have separate codes and the service reserves clear the exit markers", () => {
  for (const [table, key] of [
    [bikes, "id"],
    [routes, "code"],
  ]) {
    assert.equal(table.length, 12);
    assert.equal(new Set(table.map((x) => x[key])).size, 12);
  }
  for (const t of tracks.slice(8)) {
    assert.ok(t.service > 32 && t.service < t.length - 32);
    assert.ok(
      t.zones.every(
        (z, i) =>
          z.out < t.length - 32 && (!i || z.entry > t.zones[i - 1].out + 32),
      ),
    );
  }
  const solar = tracks[10];
  for (let d = 0; d <= 550; d++) assert.ok(Math.abs(solar.sample(d).p.x) < 0.1);
  assert.ok(solar.trap[1] < solar.zones[0].entry - 90);
});
test("Recovered riders keep earned gates, damage and strike history without free distance", () => {
  const t = tracks[10],
    g = race(t, {
      bike: 11,
      weather: "Dry",
      laps: 2,
      skill: "Novice",
      assist: true,
    }),
    p = g.p;
  for (let i = 0; i < 272; i++) step(g, { go: true, left: i >= 180 });
  assert.ok(p.fade > 0 && p.hits === 1 && p.damage > 0);
  assert.equal(p.impact.right + p.impact.nose + p.impact.tail, 0);
  const damage = p.damage;
  for (let n = 0; n < 40; n++) step(g);
  assert.equal(p.penalty, 3000);
  assert.ok(p.invalid && p.hits === 1);
  assert.equal(p.damage, damage);
  assert.equal(p.d, 0);
  assert.ok(
    g.riders
      .slice(1)
      .every((o) => Math.abs(o.d - p.d) >= 6 || Math.abs(o.x - p.x) > 1),
  );
  const zone = t.zones[0];
  p.d = t.length / 4 + 1;
  progress(g, p, p.d - 2);
  p.d = zone.out + 0.1;
  p.v = 17;
  p.clean = true;
  progress(g, p, p.d - 0.2);
  const earned = p.exits;
  assert.ok(earned > 0);
  recover(g);
  assert.equal(p.d, t.length / 4);
  p.d = zone.out + 0.1;
  p.v = 17;
  p.clean = true;
  progress(g, p, p.d - 0.2);
  assert.equal(p.exits, earned);
  assert.equal(p.sectors, 1);
  assert.equal(race(t, g.config).p.damage, 0);
});
test("Independent front and rear travel, wheel roll and limited lift after throttle and braking", () => {
  const t = tracks[10],
    g = race(t, { bike: 11, weather: "Dry", laps: 1, traction: false }),
    p = g.p;
  g.riders = [p];
  for (let i = 0; i < 38; i++) step(g, { go: true });
  assert.ok(p.shock > 0 && p.fork < 0 && p.lift > 0 && p.lift < 0.07);
  assert.ok(Math.abs(p.roll * 0.306 - p.d) < 0.01);
  for (let i = 0; i < 18; i++) step(g, { brake: true });
  assert.ok(p.fork > 0.028 && p.shock < 0 && p.lift === 0);
});
test("Wet rear slip responds progressively to traction control and engine output", () => {
  const t = tracks[10];
  function slip(bike, weather, traction) {
    const g = race(t, { bike, weather, traction, laps: 1 });
    g.riders = [g.p];
    Object.assign(g.p, { v: 35, lean: 0.78, d: 593, x: 0 });
    for (let i = 0; i < 14; i++) step(g, { go: true, right: true });
    return g.p.slip;
  }
  const wet = slip(11, "Rain", false);
  assert.ok(wet > slip(11, "Rain", true) && wet > slip(11, "Dry", false));
  for (const assist of [false, true]) assert.ok(wet > slip(0, "Rain", assist));
});
test("Hands track the rotating grips and feet stay on their pegs across the new motorcycles", () => {
  for (let id of [9, 10, 11]) {
    const bike = motorcycle(id);
    for (const bank of [-1, 0, 1]) {
      const p = {
        lean: bank,
        steering: 0.06 * bank,
        fork: 0.052,
        shock: -0.018,
        posture: 0.8,
      };
      bike.update(p, 3);
      bike.root.updateMatrixWorld(true);
      for (const a of bike.arms) {
        const hand = a.hand.position
          .clone()
          .set(
            a.s * 0.281,
            (id === 9 ? 1.074 : id === 11 ? 0.888 : 0.917) + 0.016,
            -0.35,
          );
        assert.ok(
          bike.grips
            .localToWorld(hand)
            .distanceTo(a.hand.getWorldPosition(hand.clone())) < 1e-6,
        );
        assert.ok(
          bike.body
            .localToWorld(a.ankle.clone())
            .distanceTo(a.shoe.localToWorld(a.ankle.clone())) < 1e-6,
        );
      }
    }
  }
});
