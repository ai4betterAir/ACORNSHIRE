import test from "node:test";
import assert from "node:assert/strict";
import * as P from "../src/pearl-model.js";
import {
  defaultWear,
  catalog,
  ledger,
  totals,
  equip,
  diveSlots,
} from "../src/locker.js";
const go = { guide: true, turn: 0, thrust: 1, lift: 0 };
function dive(s, w = defaultWear, to = P.route.length) {
  const awards = [],
    pulses = [];
  let cell = false,
    vial = false,
    lowest = 0;
  for (let i = 0; i < 12000 && s.index < to; i++) {
    P.step(s, go, w, 1 / 60);
    assert.ok(!s.notice, s.notice);
    if (P.ready(s) && !s.scan) assert.ok(P.act(s, w));
    if (s.scan) {
      const tone = s.scan.tones[s.scan.at];
      pulses.push(tone);
      assert.ok(P.echo(s, tone));
    }
    if (s.prize) {
      awards.push(s.prize);
      s.prize = null;
    }
    cell ||= P.cargo(s);
    vial ||= P.sample(s);
    lowest = Math.min(lowest, s.p.y);
  }
  assert.equal(s.index, to);
  return { awards, pulses, cell, vial, lowest };
}
test("All 81 submarine, drive, ballast and sonar configurations complete both scans, cargo, sprint and dock", () => {
  const ids = (slot) => catalog.filter((i) => i.slot === slot).map((i) => i.id);
  for (const sub of ids("sub"))
    for (const jet of ids("jet"))
      for (const tank of ids("tank"))
        for (const sonar of ids("sonar")) {
          const s = P.fresh(),
            { awards, pulses, cell, vial, lowest } = dive(s, {
              sub,
              jet,
              tank,
              sonar,
            });
          assert.deepEqual(
            awards,
            P.names.map((_, id) => ({ id, first: true })),
          );
          assert.equal(pulses.length, sonar === "decoder" ? 5 : 7);
          assert.ok(
            cell && vial && lowest < -50 && !P.cargo(s) && !P.sample(s),
          );
          assert.ok(P.done(s) && s.best > 0 && s.best < P.limit);
        }
});
test("All gates resume at a reachable approach, including while carrying the cell and sample", () => {
  for (let index = 0; index < P.route.length; index++) {
    const s = P.fresh({ index });
    assert.ok(!P.act(s, defaultWear));
    assert.equal(P.cargo(s), index >= 11 && index <= 14);
    assert.equal(P.sample(s), index === 13 || index === 14);
    dive(s, defaultWear, s.index + 1);
  }
});
test("Wrong sonar input resets the combination without paying or skipping a gate", () => {
  const s = P.fresh({ index: 5 });
  for (let i = 0; i < 1200 && !P.ready(s); i++)
    P.step(s, go, defaultWear, 1 / 60);
  assert.ok(P.act(s, defaultWear));
  assert.ok(P.echo(s, 2));
  assert.ok(!P.echo(s, 3));
  assert.equal(s.scan.at, 0);
  assert.equal(s.index, 5);
  assert.equal(s.cleared, 2);
  assert.ok(!P.act(s, defaultWear));
  for (const n of [2, 1, 3]) assert.ok(P.echo(s, n));
  assert.equal(s.index, 6);
  assert.equal(s.cleared, 3);
  assert.ok(!P.echo(s, 1));
});
test("Manual trim, buoyancy, seabed, surface, current compensation and boundaries", () => {
  function run(s, input, n, w = defaultWear) {
    for (let i = 0; i < n; i++)
      P.step(s, { ...go, guide: false, thrust: 0, ...input }, w, 1 / 60);
  }
  const a = P.fresh({ index: 12 }),
    b = P.fresh({ index: 12 });
  P.explore(a, true);
  P.explore(b, true);
  run(a, { lift: 1 }, 300);
  run(b, { lift: 1 }, 300, { ...defaultWear, jet: "anchorJet" });
  assert.equal(a.p.y, -2.7);
  assert.ok(Math.abs(a.p.x - P.start.x) > Math.abs(b.p.x - P.start.x));
  run(a, { lift: -1 }, 480);
  assert.ok(Math.abs(a.p.y - P.floor(a.p.x, a.p.z) - 2.25) < 0.1);
  run(a, { thrust: -1, turn: 1 }, 60);
  assert.ok(a.p.v < 0 && a.p.roll > 0);
  assert.ok(P.blocked(0, -40, 0) && P.blocked(220, -10, 0));
  assert.equal(a.index, 12);
  P.explore(a, false);
  assert.ok(P.cargo(a));
});
test("Race timeout, free excursion, reload and replay preserve earned milestones", () => {
  const s = P.fresh({ index: P.race });
  dive(s, defaultWear, 20);
  assert.ok(P.racing(s));
  assert.equal(P.fresh(s).index, P.race);
  s.time = P.limit;
  P.step(s, go, defaultWear, 0.03);
  assert.equal(s.index, P.race);
  assert.match(s.notice, /Time up/);
  P.recover(s);
  dive(s, defaultWear, 19);
  P.explore(s, true);
  P.explore(s, false);
  assert.equal(s.index, P.race);
  dive(s);
  const replay = P.fresh({ ...s, index: 0 });
  assert.ok(dive(replay).awards.every((a) => !a.first));
  assert.ok(replay.best <= s.best);
  assert.equal(totals(ledger({}, {}, {}, {}, {}, {}, replay)).balance, 4000);
});
test("Pre-dive garage migration, credit and inventory totals", () => {
  const old = ledger(
    {},
    { marks: [3, 3, 3] },
    { index: 27 },
    { cleared: 10, fish: Array(6).fill({ count: 1 }) },
    { cleared: 10 },
    { cleared: 10 },
  );
  for (const i of catalog)
    if (!diveSlots.includes(i.slot)) assert.ok(equip(old, i.id));
  const l = ledger({
    ...old,
    owned: old.owned.filter((id) => !Object.values(defaultWear).includes(id)),
  });
  assert.equal(l.wear.sub, "sprat");
  assert.equal(l.wear.rig, "hauler");
  assert.equal(totals(l).balance, 1160);
  const bank = ledger(l, {}, {}, {}, {}, {}, { cleared: 10 });
  for (const i of catalog) assert.ok(equip(bank, i.id));
  const { earned, spent, balance } = totals(bank);
  assert.deepEqual(
    [bank.owned.length, earned, spent, balance],
    [61, 16880, 15720, 1160],
  );
  assert.deepEqual(totals(ledger(bank)), totals(bank));
});
