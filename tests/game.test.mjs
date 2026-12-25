import test from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../server.mjs";
import {
  advance,
  fresh,
  newFlight,
  starter,
  validCourse,
  validLook,
  exitDistance,
} from "../src/model.js";
test("Save data is independent and only ever includes supported placements", () => {
  const a = fresh(),
    b = fresh();
  a.course.pop();
  assert.equal(b.course.length, 8);
  assert.ok(validCourse(a.course) && validLook(b.look));
  for (const bad of [
    null,
    [[1, 2, 8, 0]],
    [[1, 1, 1, 4]],
    [
      [4, 6, 0, 1],
      [4, 6, 1, 2],
    ],
    [[12, 0, 0, 0]],
    [[1, 1, -1, 0]],
    [[1.5, 1, 1, 1]],
  ])
    assert.equal(validCourse(bad), false);
  assert.equal(validLook([1, 1, 1, 1, 8]), false);
});
test("Beacon flight, relay, hunt and edited flight have reachable goals", () => {
  for (let mode = 0; mode < 4; mode++) {
    const f = newFlight(mode, starter());
    for (let tick = 0; tick < 1600; tick++) advance(f, 1 / 60, 0, false);
    assert.equal(f.finished, true);
    assert.ok(f.d >= exitDistance(mode));
    assert.ok(f.count >= 3);
    assert.equal(f.earned, mode === 1 || mode === 3);
  }
});
test("Higher route earns wind and handover provides an initial lift", () => {
  const f = newFlight(0, starter()),
    other = newFlight(0, starter(), true);
  for (let i = 0; i < 185; i++) {
    advance(f, 1 / 60, 0, true);
    advance(other, 1 / 60, 0, false);
  }
  assert.ok(f.earned);
  assert.ok(other.d > f.d);
});
test("Room isolation, capacity, handover, score, host migration and leaving", async (t) => {
  const server = makeServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const url = "http://127.0.0.1:" + server.address().port;
  const post = async (action, p = {}, args = {}) =>
    (
      await fetch(url + "/room", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, token: p.token, code: p.code, ...args }),
      })
    ).json();
  const a = await post("host", {}, { course: [[1, 1, 3, 0]] });
  assert.equal(a.host, true);
  assert.ok((await post("poll", { code: a.code })).error);
  const b = await post("join", a);
  assert.equal(b.players.length, 2);
  assert.equal(JSON.stringify(b).includes(a.token), false);
  assert.ok((await post("run", b)).error);
  const { game } = await post("run", a);
  assert.equal(game.legs[0][0][0], 1);
  const first = { id: game.id, leg: 0, score: 1, wind: true };
  assert.equal((await post("finish", b, first)).game.leg, 0);
  assert.equal((await post("finish", a, first)).game.leg, 1);
  assert.equal((await post("finish", a, first)).game.leg, 1);
  assert.equal((await post("poll", b)).game.wind, true);
  assert.equal(
    (await post("finish", b, { ...first, leg: 1, score: 2 })).game.total,
    3,
  );
  assert.equal((await post("poll", a)).game.done, true);
  await post("join", a);
  await post("join", a);
  assert.ok((await post("join", a)).error);
  await post("hunt", a);
  await post("leave", a);
  const updated = await post("poll", b);
  assert.equal(updated.host, true);
  assert.equal(updated.game, null);
  assert.equal((await fetch(url + "/server.mjs")).status, 404);
});
