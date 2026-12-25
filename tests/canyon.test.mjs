import test from "node:test";
import assert from "node:assert/strict";
import * as C from "../src/canyon-model.js";
import {
  diveSlots,
  catalog,
  defaultWear,
  equip,
  ledger,
  totals,
} from "../src/locker.js";
const go = { turn: 0, guide: true, thrust: 1 };
function drive(s, w = defaultWear, until = C.route.length) {
  const prizes = [],
    surfaces = new Set();
  let pulls = 0,
    tow = false;
  for (let i = 0; i < 12000 && s.index < until; i++) {
    if (C.ready(s) && (s.pull === null || Math.abs(C.tension(s) - 0.5) < 0.1)) {
      if (s.pull !== null) pulls++;
      assert.ok(C.act(s, w));
    }
    C.step(s, go, w, 1 / 60);
    surfaces.add(s.p.road);
    if (C.towing(s)) tow = true;
    if (s.prize) {
      prizes.push(s.prize);
      s.prize = null;
    }
    assert.ok(!s.notice, s.notice);
  }
  assert.equal(s.index, until);
  return { prizes, surfaces, pulls, tow };
}
test("All vehicle, tread and spring combinations finish the entire route", () => {
  for (const rig in C.vehicles)
    for (const tread of ["street", "stone", "paddle"])
      for (const shocks of ["basic", "comfort", "raceKit"]) {
        const s = C.fresh(),
          cable = { basic: "wire", comfort: "auto", raceKit: "steel" }[shocks];
        const { prizes, surfaces, pulls, tow } = drive(s, {
          rig,
          tread,
          shocks,
          cable,
        });
        assert.deepEqual(
          prizes,
          C.names.map((_, id) => ({ id, first: true })),
        );
        assert.equal(pulls, cable === "auto" ? 1 : 2);
        assert.deepEqual(
          surfaces,
          new Set(["Sand", "Bridge", "Asphalt", "Gravel"]),
        );
        assert.ok(tow && s.best > 0 && s.best < C.limit && C.done(s));
      }
});
test("Every checkpoint can be resumed and interactions need a stop at the right location", () => {
  for (let index = 0; index < C.route.length; index++) {
    const s = C.fresh({ index });
    assert.equal(C.act(s, defaultWear), false);
    drive(s, defaultWear, s.index + 1);
  }
});
test("Early pulls do not move the boulder. Recovery restores the winch mission", () => {
  const s = C.fresh({ index: 6 });
  for (let i = 0; i < 1000 && !C.ready(s); i++)
    C.step(s, go, defaultWear, 1 / 60);
  assert.ok(C.act(s, defaultWear));
  assert.equal(C.act(s, defaultWear), false);
  assert.match(s.notice, /green/);
  assert.equal(s.hits, 0);
  assert.ok(C.winchTarget({ cable: "steel" }) > C.winchTarget(defaultWear));
  C.recover(s);
  assert.equal(s.pull, null);
  assert.equal(s.index, 6);
  assert.equal(drive(s, defaultWear, 7).pulls, 2);
});
test("Manual steering, braking, reverse, hazards and free drive preserve progress", () => {
  const s = C.fresh({ index: 12 });
  assert.ok(C.towing(s));
  C.explore(s, true);
  assert.ok(!C.towing(s) && !C.goal(s));
  const start = s.p.h;
  for (let i = 0; i < 100; i++)
    C.step(s, { turn: 0.54, thrust: 1, guide: false }, defaultWear, 1 / 60);
  assert.ok(s.p.v > 0 && s.p.h > start + 0.2 && s.p.roll > 0);
  for (let i = 0; i < 120; i++)
    C.step(s, { turn: 0, thrust: -1, guide: false }, defaultWear, 1 / 60);
  assert.ok(s.p.v < 0);
  for (const [x, z] of [[0, 0], [411, 23], C.mesas[0]])
    assert.ok(!C.passable(s, x, z, C.nearest(x, z)));
  C.explore(s, false);
  assert.ok(C.towing(s) && s.index === 12);
});
test("Rally reload and timeout send driver back to start. Replay retains best time and rewards", () => {
  const s = C.fresh({ index: 19 });
  drive(s, defaultWear, 21);
  assert.ok(C.racing(s));
  assert.equal(C.fresh(s).index, 19);
  s.time = C.limit;
  C.step(s, go, defaultWear, 0.03);
  assert.equal(s.index, 19);
  assert.match(s.notice, /Time up/);
  C.recover(s);
  drive(s);
  const replay = C.fresh({ ...s, index: 0 });
  assert.ok(drive(replay).prizes.every((m) => !m.first));
  assert.ok(replay.best > 0 && replay.best <= s.best);
  assert.equal(totals(ledger({}, {}, {}, {}, {}, replay)).balance, 3600);
});
test("Existing garage gear migrates. All upgrades are affordable with full completion", () => {
  const l = ledger(
    {},
    { marks: [3, 3, 3] },
    { index: 27 },
    { cleared: 10, fish: Array(6).fill({ count: 1 }) },
    { cleared: 10 },
  );
  assert.ok(equip(l, "kestrel"));
  const old = { ...l, owned: l.owned.filter((id) => id === "kestrel") };
  const migrated = ledger(old);
  assert.equal(migrated.wear.aircraft, "kestrel");
  assert.equal(migrated.wear.rig, "scout");
  assert.equal(totals(migrated).balance, totals(l).balance);
  const all = ledger(migrated, {}, {}, {}, {}, { cleared: 10 });
  for (const item of catalog.filter((i) => !diveSlots.includes(i.slot)))
    assert.ok(equip(all, item.id));
  assert.equal(all.owned.length, 53);
  const { earned, spent, balance } = totals(all);
  assert.deepEqual([earned, spent, balance], [12880, 11720, 1160]);
  assert.deepEqual(totals(ledger(all)), totals(all));
});
