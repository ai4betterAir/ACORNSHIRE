import { videoControls } from "./gp-clip.js";
// Keep one local race. Thin older samples at long durations instead of
// dropping the start of a race, and always retain the final pose.
export function recording(limit = 3600, saved = []) {
  let frames = saved,
    interval = 0.08;
  function capture(t, players, weather, time, force = false) {
    const last = frames[frames.length - 1];
    if (last && t - last.t < interval && !force) return;
    if (last?.t === t) frames.pop();
    if (frames.length >= limit) {
      frames = frames.filter((_, i) => !(i % 2));
      interval *= 2;
    }
    frames.push({
      t,
      weather,
      time,
      players: players.map(({ splits, lapBoosts, kit, ...p }) => ({
        ...p,
        gear: {
          ...p.gear,
          strikes: [...p.gear.strikes],
          panels: [...p.gear.panels],
        },
        tyres: { ...p.tyres },
        suspension: {
          ...p.suspension,
          stroke: [...p.suspension.stroke],
          velocity: undefined,
          road: [...p.suspension.road],
        },
        pit: p.pit && { ...p.pit },
      })),
    });
  }
  function read(t) {
    let lo = 0,
      hi = frames.length - 1;
    while (hi - lo > 1) {
      const mid = (hi + lo) >> 1;
      if (frames[mid].t <= t) lo = mid;
      else hi = mid;
    }
    const a = frames[lo],
      b = frames[hi];
    if (t <= a.t) return a;
    if (t >= b.t) return b;
    const u = (t - a.t) / (b.t - a.t);
    const mix = (x, y) => x + u * (y - x);
    const players = a.players.map((p, i) => {
      const q = b.players[i],
        pose = { ...p, suspension: { ...p.suspension }, gear: { ...p.gear } };
      for (const k of ["x", "d", "v", "dx", "turn", "throttle", "slip"])
        pose[k] = mix(p[k], q[k]);
      for (const k of ["roll", "pitch", "heave", "yaw"])
        pose.suspension[k] = mix(p.suspension[k], q.suspension[k]);
      pose.suspension.road = p.suspension.road.map((v, i) =>
        mix(v, q.suspension.road[i]),
      );
      for (const k of ["yaw", "rearSlipDistance"])
        pose.gear[k] = mix(p.gear[k], q.gear[k]);
      return pose;
    });
    return { ...a, t, players };
  }
  return {
    capture,
    read,
    get frames() {
      return frames;
    },
    get duration() {
      return frames[frames.length - 1]?.t || 0;
    },
    get size() {
      return frames.length;
    },
  };
}

export function playback(tape, draw, close, motion, format, save, archived) {
  const $ = (id) => document.getElementById(id);
  const end = tape.duration,
    start = Math.max(0, end - 8),
    modes = ["Cinema", "Chase", "Front", "High"];
  let focus = 0,
    time = start,
    mode = 0,
    rate = 0.5,
    playing = false,
    photo = false,
    raf,
    last;
  const seek = $("scrub"),
    play = $("playFilm"),
    camera = $("filmCam"),
    speed = $("filmSpeed");
  $("replay").hidden = false;
  seek.max = end;
  const angle = $("orbit"),
    height = $("elevation"),
    zoom = $("distance");
  let timeout;
  const report = (message) => {
    clearTimeout(timeout);
    $("filmMessage").textContent = message;
    timeout = setTimeout(() => ($("filmMessage").textContent = ""), 3200);
  };
  const keep = $("keepFilm");
  keep.disabled = !save;
  keep.textContent = save ? "Save replay" : "Saved";
  keep.onclick = async () => {
    keep.disabled = true;
    keep.textContent = "Saving…";
    const handler = keep.onclick;
    try {
      await save();
      if (keep.onclick === handler) {
        keep.textContent = "Saved";
        report("Saved in My races");
      }
    } catch {
      if (keep.onclick === handler) {
        keep.disabled = false;
        keep.textContent = "Retry save";
        report("Check free space and browser storage");
      }
    }
  };
  $("results").textContent = archived ? "My races" : "Results";
  const video = videoControls(
    $("road"),
    $("video"),
    report,
    (dt) => {
      time = Math.min(end, time + rate * dt);
      redraw();
      return time >= end;
    },
    () => {
      run(false);
      if (time >= end - 0.25) time = 0;
      $("filmTools").inert = true;
      $("filmDriver").disabled = true;
    },
    () => {
      $("filmTools").inert = false;
      $("filmDriver").disabled = false;
    },
  );
  function redraw() {
    const u = motion ? Math.max(0, Math.min(1, (time - start) / 8)) : 0;
    const pose = photo
      ? [+angle.value, +height.value, +zoom.value]
      : [
          [
            0.46 + 2.15 * u * u * (3 - 2 * u),
            1.67 + 0.87 * Math.cos(u * Math.PI),
            6.32,
          ],
          [0.04, 2.49, 7.34],
          [2.83, 1.31, 6.72],
          [0.31, 5.27, 5.35],
        ][mode];
    const [yaw, y, range] = pose;
    const sample = tape.read(time);
    draw(sample, { yaw, y, range, time, focus });
    $("filmDriver").textContent =
      "Car " + (focus + 1) + " / " + sample.players.length;
    seek.value = time;
    $("filmTime").textContent = format(time) + " / " + format(end);
    $("filmSpeedo").textContent =
      Math.round(sample.players[focus].v * 3.6) + " km/h";
    speed.textContent = rate + "×";
    camera.textContent = modes[mode];
    return pose;
  }
  function run(on) {
    if (!on) video.stop();
    cancelAnimationFrame(raf);
    playing = on;
    last = performance.now();
    play.textContent = on ? "Pause" : "Play";
    if (on) raf = requestAnimationFrame(step);
  }
  function step(now) {
    time = Math.min(end, time + (rate * Math.max(0, now - last)) / 1000);
    last = now;
    redraw();
    if (time >= end) run(false);
    else raf = requestAnimationFrame(step);
  }
  function studio(on) {
    if (on) {
      run(false);
      const pose = redraw();
      angle.value = pose[0];
      height.value = pose[1];
      zoom.value = pose[2];
    }
    photo = on;
    $("clipTools").hidden = on;
    $("photoTools").hidden = !on;
    $("filmTools").hidden = on;
    $("filmLabel").textContent = on ? "PHOTO MODE" : "RACE REPLAY";
    redraw();
  }
  function exit() {
    if (video.active) {
      run(false);
      return;
    }
    clearTimeout(timeout);
    $("filmMessage").textContent = "";
    run(false);
    $("replay").hidden = true;
    removeEventListener("keydown", key);
    for (const el of $("replay").querySelectorAll("input,button"))
      el.onclick = el.oninput = null;
    close();
  }
  function key(e) {
    if (e.code === "Escape") {
      e.preventDefault();
      if (photo) studio(false);
      else exit();
    }
  }
  addEventListener("keydown", key);
  $("results").onclick = exit;
  $("filmDriver").onclick = () => {
    focus = (focus + 1) % tape.read(0).players.length;
    redraw();
  };
  play.onclick = () => {
    if (time >= end) time = 0;
    run(!playing);
  };
  seek.oninput = () => {
    run(false);
    time = +seek.value;
    redraw();
  };
  speed.onclick = () => {
    rate = rate === 2 ? 0.25 : rate * 2;
    redraw();
  };
  camera.onclick = () => {
    mode = (mode + 1) % modes.length;
    redraw();
  };
  $("whole").onclick = () => {
    time = 0;
    rate = 1;
    mode = 1;
    redraw();
    run(true);
  };
  $("finale").onclick = () => {
    time = start;
    rate = 0.5;
    mode = 0;
    redraw();
    run(true);
  };
  $("photo").onclick = () => studio(true);
  $("backFilm").onclick = () => studio(false);
  for (const field of [angle, height, zoom]) field.oninput = redraw;
  $("saveShot").onclick = () => {
    redraw();
    $("road").toBlob((blob) => {
      if (!blob) return;
      const link = document.createElement("a");
      link.download = "Coastline-GP-" + Math.round(time * 1000) + ".png";
      link.href = URL.createObjectURL(blob);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    }, "image/png");
  };
  studio(false);
  run(motion);
  return redraw;
}
