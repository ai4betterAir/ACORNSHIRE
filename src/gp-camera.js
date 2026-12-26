import { windscreen } from "./gp-screen.js";
import { instruments, rearMirror } from "./gp-instruments.js";
import * as T from "three";
import { clamp, paint } from "./gp-model.js";
import { drivetrain } from "./gp-drive.js";
import { part, box, batch } from "./gp-parts.js";

// The interior stays fixed to the eye point, independent of track banking.
// Position in units of the half-height of the view at a depth of one.
export function interior(camera) {
  const cabin = new T.Group(),
    wheel = new T.Group(),
    dash = new T.Group();
  camera.add(cabin);
  cabin.add(wheel, dash);
  const mat = (color) => new T.MeshBasicMaterial({ color, fog: false });
  const leather = new T.MeshStandardMaterial({
      color: 0x182330,
      roughness: 0.67,
      fog: false,
    }),
    edge = mat(0x343e50),
    steel = new T.MeshStandardMaterial({
      color: 0x94a0ad,
      metalness: 0.73,
      roughness: 0.28,
      fog: false,
    }),
    stitch = mat(0xffd942),
    black = mat(0x040712),
    accent = mat(0xffffff);
  const pillars = [-1, 1].map((side) => {
    const group = new T.Group();
    cabin.add(group);
    box(group, leather, 0, 0, 0, 0.133, 2.6, 0.12, 0.035);
    box(group, edge, -side * 0.069, 0, 0, 0.012, 2.6, 0.04);
    group.rotation.z = side * 0.25;
    return group;
  });
  const visor = box(cabin, leather, 0, 0.97, -1, 8, 0.16, 0.08, 0.035);
  box(dash, leather, 0, -0.88, -1.03, 9, 0.56, 0.26, 0.097);
  box(dash, edge, 0, -0.647, -0.924, 9, 0.029, 0.03);
  box(dash, accent, 0, -0.712, -0.9, 9, 0.018, 0.04);
  box(dash, black, 0, -0.614, -0.992, 0.93, 0.32, 0.19, 0.09);
  box(dash, edge, 0, -0.609, -0.924, 0.806, 0.266, 0.097, 0.044);
  for (const sign of [-1, 1]) {
    box(dash, black, 0.83 * sign, -0.74, -0.898, 0.49, 0.135, 0.06, 0.029);
    for (let j = 0; j < 4; j++)
      box(
        dash,
        edge,
        0.83 * sign,
        -0.697 - 0.026 * j,
        -0.864,
        0.446,
        0.012,
        0.011,
      );
    box(dash, steel, 0.856 * sign, -0.735, -0.858, 0.046, 0.055, 0.012);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 31; i++)
      box(
        dash,
        steel,
        side * (0.49 + i * 0.026),
        -0.677,
        -0.888,
        0.016,
        0.003,
        0.004,
      );
    box(
      dash,
      steel,
      side * 0.321,
      -0.77,
      -0.825,
      0.103,
      0.237,
      0.032,
      0.015,
    ).rotation.z = side * 0.29;
    box(dash, black, side * 0.321, -0.748, -0.8, 0.046, 0.008, 0.003);
    if (side > 0)
      box(dash, black, side * 0.321, -0.748, -0.8, 0.008, 0.046, 0.003);
  }
  box(dash, black, 0, -0.539, -0.921, 0.871, 0.322, 0.105, 0.046);
  box(dash, steel, 0, -0.541, -0.872, 0.809, 0.273, 0.015, 0.007);
  const grain = new T.MeshStandardMaterial({
    color: 0x191c23,
    roughness: 0.74,
  });
  for (const side of [-1, 1]) {
    // Brushed vent bezels, fine stitching, illuminated switch banks and paddles.
    for (let j = 0; j < 22; j++)
      box(
        dash,
        stitch,
        side * (0.49 + 0.031 * j),
        -0.675,
        -0.915,
        0.018,
        0.0024,
        0.003,
      );
    for (let j = 0; j < 5; j++) {
      const x = side * (0.56 + j * 0.051);
      box(dash, grain, x, -0.838, -0.841, 0.043, 0.044, 0.018, 0.005);
      box(
        dash,
        j === 0 ? stitch : steel,
        x,
        -0.835,
        -0.83,
        0.019,
        0.004,
        0.003,
      );
    }
    box(
      dash,
      steel,
      side * 0.337,
      -0.683,
      -0.784,
      0.063,
      0.167,
      0.027,
      0.012,
    ).rotation.z = -side * 0.21;
    box(dash, accent, side * 0.337, -0.676, -0.768, 0.031, 0.006, 0.006);
    if (side > 0) box(dash, accent, 0.337, -0.676, -0.768, 0.006, 0.031, 0.006);
  }
  const vents = [];
  for (const side of [-1, 1]) {
    const unit = new T.Group();
    cabin.add(unit);
    vents.push(unit);
    unit.position.set(side * 0.652, -0.715, -0.829);
    part(
      unit,
      new T.CylinderGeometry(0.076, 0.076, 0.018, 32),
      black,
    ).rotation.x = Math.PI / 2;
    part(unit, new T.TorusGeometry(0.078, 0.007, 6, 32), steel, 0, 0, 0.011);
    for (let n = 0; n < 11; n++) {
      const a = (6.283 * n) / 11;
      box(
        unit,
        edge,
        0.041 * Math.cos(a),
        0.041 * Math.sin(a),
        0.012,
        0.068,
        0.008,
        0.01,
      ).rotation.z = a + 0.43;
    }
    part(unit, new T.TorusGeometry(0.016, 0.005, 5, 20), stitch, 0, 0, 0.02);
    batch(unit);
  }
  batch(dash);
  const ring = (m, r, rim, z) =>
    part(wheel, new T.TorusGeometry(r, rim, 12, 72), m, 0, 0, z);
  ring(black, 0.344, 0.051, 0);
  ring(edge, 0.343, 0.041, 0.012);
  ring(leather, 0.342, 0.039, 0.018);
  ring(steel, 0.307, 0.004, 0.026);
  box(wheel, stitch, 0, 0.341, 0.017, 0.026, 0.088, 0.092, 0.009);
  for (const side of [-1, 1]) {
    box(
      wheel,
      edge,
      side * 0.18,
      0.019,
      0,
      0.306,
      0.109,
      0.044,
      0.018,
    ).rotation.z = side * 0.11;
    box(
      wheel,
      steel,
      side * 0.186,
      0.057,
      0.024,
      0.29,
      0.013,
      0.01,
    ).rotation.z = side * 0.11;
    for (let j = 0; j < 3; j++)
      box(
        wheel,
        j ? black : accent,
        side * (0.151 + j * 0.044),
        0.011,
        0.028,
        0.031,
        0.034,
        0.012,
        0.005,
      );
  }
  box(wheel, black, 0, 0, 0.029, 0.27, 0.19, 0.053, 0.042);
  box(wheel, leather, 0, 0, 0.063, 0.237, 0.155, 0.032, 0.036);
  for (const s of [-1, 1])
    box(wheel, stitch, s * 0.023, 0, 0.081, 0.022, 0.078, 0.007).rotation.z =
      -0.38;
  for (let i = 0; i < 80; i++) {
    const a = (Math.PI * i) / 40;
    box(
      wheel,
      stitch,
      0.312 * Math.cos(a),
      0.312 * Math.sin(a),
      0.047,
      0.011,
      0.002,
      0.003,
    ).rotation.z = a + 1.57;
  }
  batch(wheel);
  const drops = windscreen(cabin);
  const renderDial = instruments(cabin);
  const mirror = rearMirror(cabin);
  const wiper = new T.Group();
  cabin.add(wiper);
  box(wiper, black, 0.294, 0, 0, 0.59, 0.018, 0.016);
  box(wiper, black, 0.767, 0.024, 0, 0.63, 0.027, 0.017, 0.004).rotation.z =
    0.116;
  box(wiper, edge, 0.764, 0.029, 0.011, 0.56, 0.006, 0.008).rotation.z = 0.116;
  batch(wiper);
  const draw = (p, show, options, seconds) => {
    cabin.visible = show;
    if (!show) return;
    const half = Math.tan((camera.fov * Math.PI) / 360),
      a = camera.aspect;
    cabin.scale.set(half, half, 1);
    const scale = Math.min(1, a * 1.67);
    const rally = [1, 4, 7, 10].includes(p.car),
      gt = [0, 3, 6, 9].includes(p.car);
    vents.forEach((v) => (v.visible = gt || rally));
    grain.color.set(rally ? 0x2b3638 : gt ? 0x493428 : 0x0c111b);
    wheel.scale.setScalar(scale * (rally ? 1.045 : 1));
    wheel.position.set(0, -0.559 - 0.381 * scale, -0.738);
    wheel.scale.y *= [2, 5, 8, 11].includes(p.car) ? 0.85 : 1;
    wheel.rotation.x = -0.17;
    wiper.visible = options.weather === "Rain" && options.motion && p.car !== 3;
    wiper.position.set(-Math.min(0.39, a * 0.52), -0.614, -1.01);
    wiper.rotation.z = 0.061 + 0.88 * (1 - Math.cos(seconds * 5.3));
    wiper.scale.setScalar(Math.min(1, a * 1.37));
    drops(p, options, seconds, a, wiper);
    stitch.color.set(
      [
        0xe7c49a, 0x73bfff, 0xf6cb67, 0xffaa70, 0xff7849, 0x58ffef, 0xcd8e76,
        0xd0e5ae, 0x96f6fc, 0xff86ad, 0xffd544, 0xc9afff,
      ][p.car],
    );
    leather.color.set(
      p.car === 3
        ? [0x724027, 0x261d1b, 0x8b5739][p.kit?.[6] || 0]
        : [
            0x332821, 0x192943, 0x1a1b22, 0x724027, 0x322d2b, 0x141821,
            0x44272b, 0x202c28, 0x152433, 0x49273a, 0x2e3037, 0x241e3c,
          ][p.car],
    );

    wheel.rotation.z = -p.turn * 1.17 + p.gear.yaw * 1.52;
    accent.color.set(paint[p.color]);
    visor.visible = p.car !== 3;
    pillars.forEach((pole, i) => {
      pole.visible = a > 1 && p.car !== 3;
      pole.position.set((i ? 1 : -1) * (a - 0.019), 0, -1);
    });
    const { rpm, gear, rev } = drivetrain(p);
    renderDial(p, Math.min(1, a * 1.98), rpm, gear, rev);
  };
  return Object.assign(draw, { mirror });
}
export function frameCamera(camera, p, options, point, bend, state, dt) {
  const a = camera.aspect,
    truck = p.car === 4,
    cinema = options.camera === "Cinematic";
  const speed = p.v / 65;
  if (["Bonnet", "Cockpit"].includes(options.camera)) {
    const inside = options.camera === "Cockpit";
    const level = [
      1.15, 1.34, 1.06, 1.12, 1.69, 1.03, 1.18, 1.43, 1.04, 1.17, 1.54, 1.03,
    ][p.car];
    const x = p.x - (inside ? 0.27 : 0);
    camera.fov = clamp(64 / a, 62, 83) + speed * 4;
    camera.position.copy(
      point(
        p.d + (inside ? 0.22 : p.car === 1 ? 0.91 : 1.11),
        x,
        level + (inside ? 0.04 : 0.08),
      ),
    );
    camera.lookAt(
      point(p.d + 10, x * 0.89 + p.dx * 0.065 + p.gear.yaw * 5.2, level - 0.93),
    );
    state.valid = false;
    return;
  }
  const extra = clamp((1.2 - a) * 2.6, 0, 2.2) + (truck ? 0.65 : 0);
  camera.fov = clamp(
    Math.max(cinema ? 41 : 45, 63 / a) + speed * (cinema ? 9 : 6.5),
    41,
    84,
  );
  if (!cinema) {
    camera.position.copy(
      point(p.d - 7.15 - extra, p.x * 0.94, 2.38 + extra * 0.38),
    );
    camera.lookAt(point(p.d + 8, p.x * 0.8, 0.34));
    state.valid = false;
    return;
  }
  // Dampen lateral motion separately from forward travel to avoid lag at high speed.
  const follow = state.valid ? 1 - Math.exp(-dt * 6.5) : 1;
  const swing = options.motion ? Math.sin(p.d * 0.009 + 0.54) : 0.66;
  const ideal = clamp(
    p.x * 0.85 + swing * Math.min(2.48, a * 1.64) - p.dx * 0.084,
    -5.45,
    5.45,
  );
  state.x += (ideal - state.x) * follow;
  state.roll +=
    ((options.motion
      ? clamp(bend(p.d + 3) * speed * 2.3 - p.turn * 0.029, -0.072, 0.072)
      : 0) -
      state.roll) *
    follow;
  state.valid = true;
  camera.position.copy(
    point(
      p.d - 6.68 - extra,
      state.x,
      (truck ? 2.08 : 1.49) + extra * 0.49 + Math.abs(swing) * 0.52,
    ),
  );
  camera.lookAt(
    point(p.d + 1.7, p.x + (p.x - state.x) * 0.27, 0.77 + (truck ? 0.28 : 0)),
  );
  camera.rotateZ(state.roll);
}

// Sample only outside the central driving line. A separate copy for each scissor
// keeps the neighbouring player's pixels out of the blur kernel.
export function speedPass(renderer) {
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = { frame: { value: null }, force: { value: 0 } };
  const quad = part(
    scene,
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms,
      vertexShader:
        "varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `
    varying vec2 p;uniform sampler2D frame;uniform float force;
    void main(){
     vec2 v=p-vec2(.5,.53);
     vec2 stepUV=v*force*smoothstep(.27,.63,length(v));
     vec3 c=texture2D(frame,p).rgb*2.;
     for(int i=1;i<=4;i++) c+=texture2D(frame,p-stepUV*float(i)).rgb;
     gl_FragColor=vec4(c/6.,1.);
    }`,
    }),
  );
  const origin = new T.Vector2();
  return {
    draw(x, y, w, h, p, options) {
      if (!options.motion || options.quality === "Economy" || p.v <= 31) return;
      const ratio = renderer.getPixelRatio();
      const W = Math.floor(w * ratio),
        H = Math.floor(h * ratio);
      let tex = uniforms.frame.value;
      if (!tex || tex.image.width !== W || tex.image.height !== H) {
        tex?.dispose();
        tex = uniforms.frame.value = new T.FramebufferTexture(W, H);
        tex.minFilter = tex.magFilter = T.LinearFilter;
      }
      uniforms.force.value = (p.v - 31) * 0.00052;
      renderer.copyFramebufferToTexture(
        tex,
        origin.set(Math.floor(x * ratio), Math.floor(y * ratio)),
      );
      renderer.render(scene, camera);
    },
    dispose() {
      uniforms.frame.value?.dispose();
      quad.geometry.dispose();
      quad.material.dispose();
    },
  };
}
