// Metadata lives separately so opening the garage never decodes entire races.
const stores = ["cards", "runs"];
function database(mode, request) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("shire.gp.replays", 1);
    open.onupgradeneeded = () =>
      stores.forEach((name) => open.result.createObjectStore(name));
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction(stores, mode);
      const result = request(...stores.map((n) => tx.objectStore(n)));
      tx.oncomplete = () => {
        db.close();
        resolve(result.result);
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}
export async function saveRace(card, frames) {
  const raw = new Blob([JSON.stringify(frames)], { type: "application/json" });
  const zipped =
    typeof CompressionStream === "function" &&
    typeof DecompressionStream === "function";
  const data = zipped
    ? await new Response(
        raw.stream().pipeThrough(new CompressionStream("gzip")),
      ).blob()
    : raw;
  return database("readwrite", (cards, runs) => {
    cards.put({ ...card, bytes: data.size }, card.id);
    return runs.put({ data, zipped }, card.id);
  });
}
export async function loadRace(id) {
  const { data, zipped } = await database("readonly", (_, runs) =>
    runs.get(id),
  );
  const stream = zipped
    ? data.stream().pipeThrough(new DecompressionStream("gzip"))
    : data.stream();
  return new Response(stream).json();
}
export function forgetRace(id) {
  return database("readwrite", (cards, runs) => {
    cards.delete(id);
    return runs.delete(id);
  });
}
export const listRaces = () => database("readonly", (cards) => cards.getAll());

const statsKey = "shire.gp.career.1";
export function stats() {
  const totals = {
    starts: 0,
    wins: 0,
    podiums: 0,
    metres: 0,
    stops: 0,
    drift: 0,
    speed: 0,
  };
  try {
    const raw = JSON.parse(localStorage.getItem(statsKey));
    for (const k in totals)
      if (Number.isFinite(raw?.[k]) && raw[k] >= 0) totals[k] = raw[k];
  } catch {}
  return totals;
}
export function classify(t, p, place) {
  return {
    starts: t.starts + 1,
    wins: t.wins + Number(place === 1),
    podiums: t.podiums + Number(place <= 3),
    metres: t.metres + p.d,
    stops: t.stops + (p.pit?.stops || 0),
    drift: Math.max(t.drift, p.gear.best),
    speed: Math.max(t.speed, p.peak),
  };
}
export function recordResult(p, place) {
  try {
    localStorage.setItem(statsKey, JSON.stringify(classify(stats(), p, place)));
  } catch {}
}
export function cabinet(profile, champion) {
  const t = stats(),
    points = profile.endurance.reduce((sum, n) => sum + n, 0);
  const results = [
    ["Finishes", t.starts],
    ["Wins", t.wins],
    ["Podiums", t.podiums],
    ["Distance", (t.metres / 1000).toFixed(1) + " km"],
    ["Best drift", Math.floor(t.drift) + " m"],
    ["Pit stops", t.stops],
  ];
  const cups = [
    ["First win", t.wins > 0],
    ["100 km", t.metres >= 100000],
    ["Cup winner", profile.completed >= 32],
    ["Endurance", champion],
  ];
  const trophy =
    '<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path fill="currentColor" d="M10 4h20v7q0 11-8 14v6l7 2v3H11v-3l7-2v-6q-8-3-8-14Z"/><path fill="none" stroke="currentColor" stroke-width="3" d="M11 8H4q0 11 11 11M29 8h7q0 11-11 11"/><path fill="#192f48" d="m20 8 1.65 3.3 3.6.55-2.62 2.54.62 3.61L20 16.3 16.75 18l.62-3.61-2.62-2.54 3.6-.55Z"/></svg>';
  return (
    '<div class="scoreLine">Cup ' +
    profile.completed +
    "/32 &nbsp; · &nbsp; Endurance " +
    points +
    '/40</div><div class="cups">' +
    cups
      .map(
        ([label, on]) =>
          '<div class="' +
          (on ? "earned" : "locked") +
          '" aria-label="' +
          label +
          (on ? " earned" : " locked") +
          '">' +
          trophy +
          label +
          "</div>",
      )
      .join("") +
    '</div><div class="career">' +
    results
      .map(([label, v]) => "<div><b>" + v + "</b>" + label + "</div>")
      .join("") +
    '</div><small>Solo totals since this update · saved on this browser</small><h3>Saved replays</h3><div id="savedFilms">Loading…</div>'
  );
}
