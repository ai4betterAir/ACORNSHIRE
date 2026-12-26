// Pixel budgets are for the 3D canvas only. Keep the original detail tiers
// and minimum resolutions. A locked resolution always uses one pixel per CSS pixel.
const tiers = {
  Performance: [105000, 360000, 1049088],
  Low: [125000, 235000, 385000],
  Balanced: [146000, 490000, 920000],
  High: [420000, 1250000, 1250000],
};
export function pacing(quality, locked = false) {
  const [floor, initial, ceiling] = tiers[quality];
  let pixels = initial,
    elapsed = 0,
    missed = 0,
    samples = 0,
    good = 0,
    cooldown = 0;
  // Evaluate wall-clock windows, so that an isolated GC pause, orientation
  // change or 120 Hz display cannot trigger a succession of buffer reallocations.
  function reset(delay = 0) {
    good = missed = elapsed = samples = 0;
    cooldown = delay;
  }
  function sample(dt, area, onGrid = false) {
    if (locked || !(dt > 0)) return false;
    if (cooldown > 0) {
      cooldown -= dt;
      return false;
    }
    elapsed += dt;
    samples++;
    missed += Number(dt > 0.02);
    if (elapsed < (onGrid ? 0.32 : 0.72) || samples < 3) return false;
    const ratio = missed / samples;
    const headroom = elapsed / samples < 0.0175 && ratio < 0.04;
    const overloaded = ratio > 0.23;
    good = headroom ? good + elapsed : 0;
    const previous = pixels;
    if (overloaded && pixels > floor) {
      pixels = Math.max(
        floor,
        Math.round(Math.min(pixels, area) * (ratio > 0.6 ? 0.64 : 0.83)),
      );
    } else if (good > 3.5 && pixels < Math.min(ceiling, area)) {
      pixels = Math.min(ceiling, area, Math.round(pixels * 1.18));
    }
    missed = elapsed = samples = 0;
    if (pixels === previous) return false;
    reset(onGrid ? 0.12 : 1.25);
    return true;
  }
  return {
    sample,
    reset,
    get pixels() {
      return pixels;
    },
    scale(w, h, dpr) {
      return locked ? 1 : Math.min(dpr, 1.65, Math.sqrt(pixels / (w * h)));
    },
  };
}

// Compile all visible materials and initialise texture uploads before GO.
// A material hidden behind a bend may otherwise cause a first-use hitch.
export function prepareTrack(renderer, scene, cam) {
  const maps = new Set();
  scene.traverse((o) => {
    const m = o.material;
    if (!m) return;
    if (m.map && !m.map.isRenderTargetTexture) maps.add(m.map);
    if (m.emissiveMap) maps.add(m.emissiveMap);
  });
  for (const tex of maps) renderer.initTexture(tex);
  renderer.compile(scene, cam);
}
