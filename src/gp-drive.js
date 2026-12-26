import { cars, clamp } from "./gp-model.js";

export const cameras = ["Chase", "Cinematic", "Bonnet", "Cockpit"];
export function preferences(raw, reduced = false) {
  const defaults = {
    camera: "Chase",
    skill: "Club",
    quality: "Auto",
    weather: "Clear",
    time: "Circuit",
    volume: 35,
    motion: !reduced,
  };
  let saved;
  try {
    saved = JSON.parse(raw);
  } catch {
    return defaults;
  }
  if (!saved) return defaults;
  for (const [key, values] of Object.entries({
    camera: cameras,
    skill: ["Rookie", "Club", "Expert"],
    quality: ["Auto", "Economy", "Balanced", "High"],
    weather: ["Clear", "Rain", "Mist", "Dust"],
    time: ["Circuit", "Day", "Sunset", "Night", "Day to night"],
    motion: [true, false],
  }))
    if (values.includes(saved[key])) defaults[key] = saved[key];
  if (Number.isInteger(saved.volume))
    defaults.volume = clamp(saved.volume, 0, 100);
  return defaults;
}

// Each powertrain has its own idle, redline, cylinder count and exhaust timbre.
const engines = [
  [860, 7300, 6, 0.43],
  [1050, 7950, 4, 0.71],
  [1130, 8950, 10, 0.35],
  [920, 8100, 8, 0.53],
  [680, 5400, 8, 0.84],
  [1240, 9700, 6, 0.26],
  [760, 6950, 8, 0.66],
  [975, 7850, 5, 0.53],
  [1160, 9390, 10, 0.31],
  [725, 7650, 8, 1.07],
  [920, 7180, 5, 0.94],
  [1080, 9480, 10, 1.24],
];
export function drivetrain(p) {
  const [idle, peak, cylinders, edge] = engines[p.car];
  const speed = p.v / cars[p.car].max;
  const gears = [0.205, 0.352, 0.51, 0.68, 0.843, 1.12];
  const gear = gears.findIndex((g) => speed < g);
  const index = gear < 0 ? 5 : gear;
  const rev = clamp(speed / gears[index], 0, 1);
  const rpm = Math.round(idle + (peak - idle) * rev);
  return {
    rpm,
    gear: index + 1,
    rev,
    frequency: (rpm * cylinders) / 120,
    edge,
  };
}

// One persistent graph per tab. A lower subharmonic and filtered exhaust pulse
// share the crank rate. Tyre and rain noise have independent envelopes.
export function engine() {
  let ctx,
    master,
    voices = [],
    rain,
    idleTimer;
  function init() {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    function channel(source, type, hz) {
      const filter = ctx.createBiquadFilter(),
        level = ctx.createGain();
      filter.type = type;
      filter.frequency.value = hz;
      level.gain.value = 0;
      source.connect(filter).connect(level).connect(master);
      source.start();
      return { source, level: level.gain, hz: filter.frequency };
    }
    const noise = (hz) => {
      const s = ctx.createBufferSource();
      s.buffer = buffer;
      s.loop = true;
      return channel(s, "bandpass", hz);
    };
    rain = noise(3100);
    voices = [0, 1].map(() => {
      const piston = ctx.createOscillator(),
        bass = ctx.createOscillator();
      piston.setPeriodicWave(
        ctx.createPeriodicWave(
          new Float32Array(9),
          new Float32Array([0, 1, 0.56, 0.31, 0.2, 0.3, 0.1, 0.11, 0.04]),
        ),
      );
      bass.type = "triangle";
      return {
        high: channel(piston, "lowpass", 800),
        low: channel(bass, "lowpass", 360),
        tyre: noise(1600),
      };
    });
  }
  function ramp(param, value, seconds = 0.045) {
    param.setTargetAtTime(value, ctx.currentTime, seconds);
  }
  return {
    start(volume) {
      clearTimeout(idleTimer);
      if (!volume) return;
      try {
        if (!ctx) init();
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
      } catch {
        master = null;
      }
    },
    quiet() {
      if (!master) return;
      ramp(master.gain, 0, 0.012);
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => ctx.suspend().catch(() => {}), 320);
    },
    update(players, inputs, options) {
      if (!master) return;
      const volume =
        document.hidden || !document.hasFocus() ? 0 : options.volume;
      ramp(master.gain, volume / (inputs.length === 2 ? 160 : 100), 0.025);
      ramp(
        rain.level,
        (options.front?.rain ?? Number(options.weather === "Rain")) * 0.068,
      );
      voices.forEach(({ high, low, tyre }, i) => {
        const input = inputs[i],
          p = players[i];
        if (!input || p.done) {
          for (const ch of [high, low, tyre]) ramp(ch.level, 0);
          return;
        }
        const { frequency, edge, rev } = drivetrain(p);
        const load = p.brake ? 0.13 : p.boost ? 1.1 : input.gas ? 1 : 0.55;
        ramp(high.source.frequency, frequency);
        ramp(low.source.frequency, frequency * 0.5);
        ramp(high.hz, 200 + rev * 1150 + load * edge * 1650);
        ramp(high.level, 0.042 + load * (0.07 + 0.09 * rev));
        ramp(low.level, 0.12 * edge + 0.085 * load);
        ramp(
          tyre.hz,
          p.gear?.sliding
            ? 1350 + rev * 870
            : p.brake
              ? 1170 + rev * 470
              : p.boost
                ? 2700
                : 630,
        );
        ramp(
          tyre.level,
          Math.min(1, p.v / 11) *
            (p.gear?.sliding
              ? 0.22 + 0.23 * Math.abs(p.gear.yaw)
              : p.brake
                ? 0.31
                : p.hit
                  ? 0.27
                  : p.boost
                    ? 0.18
                    : 0.03 + Math.abs(p.turn) * 0.08 + p.slip * 0.13),
        );
      });
    },
  };
}
