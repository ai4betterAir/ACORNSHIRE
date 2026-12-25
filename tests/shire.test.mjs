import { test } from "node:test";
import assert from "node:assert/strict";
import { games } from "../js/library.js";
import { ticLine, bestTicMoves } from "../js/tic-strategy.js";
import { fourLine } from "../js/four-strategy.js";
import { makeServer } from "../server.mjs";

test("The Shire serves its catalogue, local images and standalone game pages", async (t) => {
  const server = makeServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const url = "http://127.0.0.1:" + server.address().port + "/";
  assert.equal(new Set(games.map((g) => g.id)).size, games.length);
  assert.equal(games.filter((g) => g.board).length, 5);
  for (const file of [
    "",
    "art/shire.svg",
    "js/home.js",
    "js/together.js",
    "js/four-worker.js",
    "css/shire.css",
    "css/together.css",
    ...games.flatMap((g) => [g.image, g.href || "play.html?game=" + g.id]),
  ]) {
    const res = await fetch(url + file);
    assert.equal(res.status, 200, file);
    assert.ok((await res.arrayBuffer()).byteLength > 0);
  }
  const hub = await (await fetch(url)).text();
  assert.match(hub, /Acorn Shire/);
  assert.ok(!hub.includes('src="game.js'));
  const board = await (await fetch(url + "play.html")).text();
  assert.ok(!board.includes("supabase"));
});
test("Tic-Tac-Toe detects diagonals and responds to a threat", () => {
  assert.deepEqual(ticLine([1, 0, 0, 0, 1, 0, 0, 0, 1]), [0, 4, 8]);
  assert.deepEqual(bestTicMoves([1, 1, 0, 0, 2, 0, 0, 0, 0], 2), [2]);
});
test("Four in a Row detects vertical and diagonal wins without wrapping across rows", () => {
  for (const line of [
    [0, 7, 14, 21],
    [35, 29, 23, 17],
    [0, 8, 16, 24],
    [35, 36, 37, 38],
  ]) {
    const b = Array(42).fill(0);
    line.forEach((i) => (b[i] = 2));
    assert.ok(fourLine(b));
  }
  const edge = Array(42).fill(0);
  for (const i of [5, 6, 7, 8]) edge[i] = 1;
  assert.ok(!fourLine(edge));
});
