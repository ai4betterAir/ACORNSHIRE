import { test } from "node:test";
import assert from "node:assert/strict";
import * as C from "../src/coral-model.js";
import {
  defaultWear,
  catalog,
  equip,
  ledger,
  totals,
  awards,
} from "../src/locker.js";
const forward = { thrust: 1, turn: 0, guide: true };
test("Previous stars and completed valley missions migrate once and survive replays", () => {
  const l = ledger({}, { marks: [3, 2, 1] }, { index: 27 });
  assert.equal(totals(l).balance, 2950);
  assert.equal(catalog.length, 25);
  assert.equal(equip(l, "swift"), true);
  assert.equal(equip(l, "skiff"), true);
  assert.equal(equip(l, "swift"), true);
  const next = ledger(
    JSON.parse(JSON.stringify(l)),
    { marks: [3, 2, 1] },
    { index: 0 },
  );
  assert.equal(totals(next).balance, 2210);
  assert.equal(next.wear.boat, "swift");
  const fresh = ledger();
  assert.equal(equip(fresh, "swift"), false);
  assert.equal(totals(fresh).balance, 0);
  assert.equal(equip(fresh, "unknown"), false);
});
test("All three hulls can complete the full voyage with starter tackle and timed sprint", () => {
  for (const boat of ["skiff", "swift", "twin"]) {
    const s = C.fresh(),
      wear = { ...defaultWear, boat },
      complete = [];
    let holding = false;
    for (let i = 0; i < 12000 && !C.done(s); i++) {
      if (s.cast) {
        const c = s.cast;
        if (c.phase === "aim" || c.phase === "bite") C.pull(s, wear);
        if (c.phase === "charge" && c.power >= 0.6) C.releaseLine(s, wear);
        if (c.tension < 0.32) holding = true;
        if (c.tension > 0.7) holding = false;
        C.fishStep(s, wear, holding, 1 / 60);
        if (c.phase === "landed") C.finishCatch(s);
      } else if (C.ready(s) && C.objective(s).action) C.use(s);
      else C.sail(s, forward, wear, i / 60, 1 / 60);
      if (s.prize) {
        assert.ok(s.prize.first);
        complete.push(s.prize.id);
        s.prize = null;
      }
    }
    assert.deepEqual(complete, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.ok(s.best > 0 && s.best < 60);
    assert.deepEqual(
      s.fish.map((f) => f.count),
      [1, 1, 1, 0, 0, 0],
    );
    const l = ledger({}, {}, {}, s);
    assert.equal(totals(l).balance, awards.reduce((a, b) => a + b) + 240);
    const replay = C.fresh({ ...s, index: 0, p: C.start });
    assert.equal(replay.cleared, 10);
    assert.equal(replay.best, s.best);
    assert.deepEqual(totals(ledger(l, {}, {}, replay)), totals(l));
  }
});
test("Guide reaches every fishing spot from every other spot and the marina", () => {
  for (const boat of ["skiff", "swift", "twin"]) {
    const wear = { ...defaultWear, boat };
    for (const origin of [C.start, ...C.fishingSites])
      for (let site = 0; site < C.sites.length; site++) {
        const s = C.fresh({ index: C.path.length, site });
        s.p = C.vessel(origin);
        for (let i = 0; i < 3600 && !C.ready(s); i++)
          C.sail(s, forward, wear, i / 60, 1 / 60);
        assert.ok(C.ready(s));
        assert.ok(C.use(s));
        assert.equal(s.cast.kind, site);
      }
  }
});
test("Casting accuracy, missed strikes, early strikes, slack, breaks and recovery", () => {
  const s = C.fresh({ index: 1, p: { ...C.path[1], h: 0 } });
  const w = defaultWear;
  assert.ok(C.use(s));
  assert.equal(C.use(s), false);
  const tick = (time, hold = false) => {
    for (let n = 0; n < time * 60; n++) C.fishStep(s, w, hold, 1 / 60);
  };
  function cast() {
    C.pull(s, w);
    tick(0.6);
    C.releaseLine(s, w);
    assert.ok(s.cast.good);
    tick(1);
    assert.equal(s.cast.phase, "wait");
  }
  cast();
  C.pull(s, w);
  assert.match(s.cast.reason, /early/);
  C.pull(s, w);
  cast();
  tick(6);
  assert.equal(s.cast.phase, "lost");
  for (const holding of [false, true]) {
    C.pull(s, w);
    cast();
    tick(2.6);
    assert.equal(s.cast.phase, "bite");
    C.pull(s, w);
    tick(5, holding);
    assert.equal(s.cast.phase, "lost");
    assert.match(s.cast.reason, holding ? /snapped/ : /slack/);
  }
  assert.equal(s.fish[0].count, 0);
  C.recover(s);
  assert.equal(s.cast, null);
});
test("Manual throttle ramps up, coasts, reverses and respects solid land", () => {
  const s = C.fresh(),
    w = defaultWear;
  const tick = (thrust, n) => {
    for (let i = 0; i < n; i++)
      C.sail(s, { guide: false, turn: 0, thrust }, w, i / 60, 1 / 60);
  };
  tick(1, 60);
  const v = s.p.v;
  assert.ok(v > 0 && v < C.cap(w));
  tick(0, 10);
  assert.ok(s.p.v > 0 && s.p.v < v);
  tick(-1, 100);
  assert.ok(s.p.v < 0);
  tick(-1, 220);
  assert.ok(s.p.blocked);
  assert.ok(s.p.z <= 104);
});
test("Timed out and reloaded sprints reset at the same checkpoint", () => {
  const s = C.fresh({ index: C.raceStart + 1 });
  assert.equal(s.index, C.raceStart);
  assert.ok(C.use(s));
  s.time = C.limit;
  C.sail(s, forward, defaultWear, 2, 0.03);
  assert.ok(s.timeout);
  assert.equal(s.index, C.raceStart);
  assert.equal(s.cleared, 8);
});
