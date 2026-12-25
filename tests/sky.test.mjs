import { test } from "node:test";
import assert from "node:assert/strict";
import * as F from "../src/sky-model.js";
import {
  ledger,
  totals,
  catalog,
  defaultWear,
  equip,
  flightAwards,
} from "../src/locker.js";
const controls = { guide: true, power: true, turn: 0, pitch: 0, brake: false };
function fly(s, w, goal = F.route.length, delay = 0.9, fullPower = false) {
  let prompt = 0;
  const prizes = [];
  for (let i = 0; i < 13000 && s.index < goal; i++) {
    if (F.canAct(s)) {
      prompt += 1 / 60;
      if (prompt >= delay) {
        assert.ok(F.interact(s));
        assert.ok(!F.interact(s));
      }
    } else prompt = 0;
    F.step(s, { ...controls, power: fullPower || s.p.ground }, w, 1 / 60);
    assert.ok(!s.notice, `${s.notice} at ${s.index} using ${w.aircraft}`);
    if (s.prize) {
      prizes.push(s.prize);
      s.prize = null;
    }
  }
  assert.equal(s.index, goal);
  return prizes;
}
test("Every aircraft, wing and prop combination completes all 22 objectives", () => {
  for (const aircraft of Object.keys(F.frames))
    for (const foil of ["tour", "sport", "lift"])
      for (const engine of ["standard", "torque", "speed"]) {
        const s = F.fresh(),
          w = { ...defaultWear, aircraft, foil, engine };
        const prizes = fly(s, w, 22, 1.6, engine === "speed");
        assert.deepEqual(
          prizes.map((a) => a.id),
          [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
        );
        assert.ok(prizes.every((a) => a.first));
        assert.ok(
          s.p.ground &&
            s.p.v === 0 &&
            s.landingRate <= 5 &&
            F.runway(s.p.x, s.p.z),
        );
        assert.ok(s.best > 0 && s.best < F.limit);
      }
});
test("Save recovery, dash timeout and a replay cannot pay twice", () => {
  const s = F.fresh();
  fly(s, defaultWear, 14);
  assert.ok(F.racing(s));
  assert.equal(F.fresh(s).index, F.raceStart);
  s.time = F.limit;
  F.step(s, controls, defaultWear, 0.05);
  assert.equal(s.index, F.raceStart);
  assert.equal(s.cleared, 7);
  s.notice = "";
  fly(s, defaultWear);
  const replay = F.fresh({ ...s, index: 0 });
  assert.ok(fly(replay, defaultWear).every((m) => !m.first));
  assert.ok(replay.best <= s.best);
  assert.equal(totals(ledger({}, {}, {}, {}, replay)).balance, 3200);
});
test("Each gate resumes with a flyable approach, and early actions are ignored", () => {
  for (let i = 0; i < F.route.length; i++) {
    const s = F.fresh({ index: i });
    assert.ok(!F.interact(s));
    fly(s, defaultWear, s.index + 1);
  }
});
test("Free flight leaves campaign progress untouched and supports manual take-off, bank, stall and recovery", () => {
  const s = F.fresh({ index: 5 });
  F.freeFlight(s, true);
  const manual = (n, inp) => {
    for (let i = 0; i < n; i++)
      F.step(s, { ...controls, guide: false, ...inp }, defaultWear, 1 / 60);
  };
  manual(400, { pitch: 1 });
  assert.ok(!s.p.ground && s.p.y > 10);
  manual(160, { turn: 1, pitch: 1 });
  assert.ok(s.p.bank > 0.5 && s.p.h > 0.3 && s.p.y > 25);
  manual(180, { power: false, brake: true });
  assert.ok(s.p.stall && s.p.vs < 0);
  manual(140, { pitch: -0.08 });
  assert.ok(!s.p.stall);
  assert.equal(s.index, 5);
  assert.equal(s.cleared, 3);
  F.freeFlight(s, false);
  assert.equal(F.goal(s), F.route[5]);
});
test("Poor approach, stone arch impact and mountain contact return to a safe checkpoint", () => {
  const s = F.fresh({ index: F.final });
  Object.assign(s.p, { x: 1, z: 343, y: 0.01, vs: -9 });
  F.step(s, controls, defaultWear, 0.03);
  assert.match(s.notice, /Go around/);
  assert.equal(s.index, F.final);
  const u = F.fresh({ index: 11 });
  Object.assign(u.p, { x: 228, z: -103, y: 141 });
  F.step(u, controls, defaultWear, 0.016);
  assert.match(u.notice, /Stone arch/);
  Object.assign(u.p, { x: 233, z: -520, y: 10 });
  F.step(u, controls, defaultWear, 0.016);
  assert.match(u.notice, /clearance/);
});
test("Previous wallets gain the free plane, retain equipped gear and can cover every new upgrade", () => {
  const before = ledger(
    {},
    { marks: [3, 3, 3] },
    { index: 27 },
    { cleared: 10, fish: Array(6).fill({ count: 1 }) },
  );
  assert.ok(equip(before, "swift"));
  const bank = totals(before).balance;
  const migrated = ledger({
    ...before,
    owned: before.owned.filter((id) => id === "swift"),
  });
  assert.equal(migrated.wear.aircraft, "lark");
  assert.equal(migrated.wear.boat, "swift");
  assert.equal(totals(migrated).balance, bank);
  const earn = ledger(migrated, {}, {}, {}, { cleared: 10 });
  assert.equal(
    totals(earn).balance,
    bank + flightAwards.reduce((a, b) => a + b),
  );
  for (const i of catalog.filter(
    (i) =>
      ![
        "rig",
        "tread",
        "shocks",
        "cable",
        "sub",
        "jet",
        "tank",
        "sonar",
      ].includes(i.slot),
  ))
    assert.ok(equip(earn, i.id));
  assert.equal(earn.owned.length, 45);
  assert.equal(totals(earn).balance, 1160);
});
