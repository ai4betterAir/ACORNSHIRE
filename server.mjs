import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import { starter, validCourse, validLook } from "./src/model.js";
const rooms = new Map(),
  ttl = 60000;
function expire() {
  const now = Date.now();
  for (const [code, r] of rooms) {
    if (r.game && !r.game.done && now - r.game.time > 150000) r.game = null;
    for (const [id, p] of r.players) if (now - p.seen > ttl) drop(r, id);
    if (!r.players.size) rooms.delete(code);
  }
}
function drop(r, id) {
  r.players.delete(id);
  if (r.game && !r.game.done) r.game = null;
}
function command(b) {
  expire();
  let code = b.code,
    r = rooms.get(code),
    token = b.token;
  if (b.action === "host") {
    if (rooms.size >= 100) throw Error("All rooms are full.");
    do {
      code = randomBytes(4).toString("hex").toUpperCase();
    } while (rooms.has(code));
    r = { players: new Map(), game: null };
    rooms.set(code, r);
  }
  if (!r) throw Error("Room unavailable. Check the code or start a new room.");
  if (["host", "join"].includes(b.action)) {
    if (r.players.size >= 4 || (r.game && !r.game.done))
      throw Error("Room full or flight in progress.");
    token = randomBytes(16).toString("hex");
    const used = Array.from(r.players.values()).map((p) => p.id);
    r.players.set(token, {
      id: [0, 1, 2, 3].find((i) => !used.includes(i)),
      seen: Date.now(),
      course: starter(),
      look: [1, 0, 1, 0, 2],
    });
  }
  const me = r.players.get(token);
  if (!me) throw Error("Session expired.");
  if (b.action === "leave") {
    drop(r, token);
    return {};
  }
  const pos = (v, lo, hi) =>
    Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : lo;
  Object.assign(me, {
    seen: Date.now(),
    x: pos(b.x, 0.12, 0.88),
    z: pos(b.z, 0, 0.95),
    jump: pos(b.jump, 0, 1.4),
  });
  if (validCourse(b.course)) me.course = b.course;
  if (validLook(b.look)) me.look = b.look;
  const roster = [...r.players.values()],
    host = roster[0] === me;
  if (["run", "hunt"].includes(b.action)) {
    if (!host || (r.game && !r.game.done))
      throw Error("Only the host can start a new flight.");
    if (roster.length < 2) throw Error("Invite a second pilot first.");
    r.game = {
      id: randomBytes(6).toString("hex"),
      mode: b.action === "hunt" ? 2 : 1,
      players: roster.map((p) => p.id),
      legs: roster.map((p) => p.course),
      leg: 0,
      wind: false,
      total: 0,
      time: Date.now(),
      done: false,
    };
  }
  const g = r.game;
  if (
    g &&
    !g.done &&
    b.action === "finish" &&
    b.id === g.id &&
    b.leg === g.leg &&
    me.id === g.players[g.leg]
  ) {
    g.total += Math.trunc(pos(b.score, 0, g.mode === 2 ? 9 : 24));
    g.leg++;
    g.time = Date.now();
    g.wind = b.wind === true;
    g.done = g.leg >= g.players.length;
  }
  return {
    code,
    token,
    host,
    id: me.id,
    players: roster.map(({ x, z, look, id, jump }) => ({
      x,
      z,
      look,
      id,
      jump,
    })),
    game: g,
  };
}
const types = {
  html: "text/html",
  css: "text/css",
  js: "text/javascript",
  webp: "image/webp",
  svg: "image/svg+xml",
  woff2: "font/woff2",
};
export function makeServer() {
  return createServer(async (req, res) => {
    const send = (status, type, data) => {
      res.writeHead(status, {
        "Content-Type": type,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      res.end(data);
    };
    const path = req.url.split("?")[0];
    if (path === "/room" && req.method === "POST") {
      try {
        if (
          req.headers["content-type"] !== "application/json" ||
          req.headers["sec-fetch-site"] === "cross-site"
        )
          throw Error("Invalid room request.");
        let body = "";
        for await (const chunk of req) {
          body += chunk;
          if (body.length > 4096) throw Error("Request too large.");
        }
        send(
          200,
          "application/json",
          JSON.stringify(command(JSON.parse(body))),
        );
      } catch (e) {
        send(400, "application/json", JSON.stringify({ error: e.message }));
      }
      return;
    }
    const file = path === "/" ? "index.html" : path.slice(1);
    if (
      req.method === "GET" &&
      /^((index|play|spoolwing|campaign|valley|coral|sky|canyon|pearl|gp|motacorn)\.html|(game|campaign|valley|coral|sky|canyon|pearl|gp|motacorn)\.(css|js)|art\/[\w-]+\.(webp|woff2|svg)|assets\/(together\/(1|2|3|5|race)|k-games\/wood|acorn-and-shine-logo-display)\.webp|css\/(shire|together)\.css|js\/(home|library|together|four-worker|four-strategy|tic-strategy)\.js)$/.test(file)
    ) {
      try {
        return send(
          200,
          types[file.split(".").pop()],
          await readFile(new URL(file, import.meta.url)),
        );
      } catch {}
    }
    send(404, "text/plain", "Not found");
  });
}
if (process.argv[1] === new URL(import.meta.url).pathname)
  makeServer().listen(
    Number(process.env.PORT) || 4173,
    process.env.HOST || "127.0.0.1",
    () => console.log("Spoolwing server ready"),
  );
