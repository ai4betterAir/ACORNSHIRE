import * as T from "three";
import { part, batch, box, rod, V } from "./gp-parts.js";

// One tub serves the physical car and the garage cutaway. Scale the roof
// clearance, seat spacing and centre console with the chassis.
export function tub(index, paint, kit = []) {
  const root = new T.Group(),
    wheel = new T.Group();
  const race = [2, 5, 8, 11].includes(index),
    utility = [1, 4, 7, 10].includes(index);
  const mat = (color, roughness = 0.58, metalness = 0.09) =>
    new T.MeshStandardMaterial({ color, roughness, metalness });
  const leather = mat(
    index === 3
      ? [0xb46735, 0x48291c, 0xf1dbac][kit[6] || 0]
      : [
          0xad6440, 0x2b5379, 0x574332, 0, 0x875941, 0x263c4a, 0x773b35,
          0x465e59, 0x305461, 0x893848, 0x715139, 0x534b75,
        ][index],
  );
  const shell = mat(0x161c25),
    grain = mat(0x292e38, 0.82),
    pad = mat(0x0d121a),
    stitch = mat(0xede0bd),
    accent = mat(paint, 0.3, 0.43),
    alloy = mat(0xbfc9cf, 0.25, 0.74);
  const glow = new T.MeshBasicMaterial({ color: 0x73f7ed }),
    amber = new T.MeshBasicMaterial({ color: 0xffae36 });
  const b = (...a) => box(root, ...a);
  const ring = (group, m, x, y, z, r, t) =>
    part(group, new T.TorusGeometry(r, t, 7, 32), m, x, y, z);
  b(pad, 0, 0.038, 0, 1.51, 0.066, 1.58, 0.025);
  for (const s of [-1, 1]) {
    const x = s * 0.387;
    b(shell, x, 0.139, 0.23, 0.56, 0.153, 0.576, 0.061);
    b(leather, x, 0.23, 0.184, 0.508, 0.125, 0.526, 0.059).rotation.x = 0.11;
    b(shell, x, 0.539, 0.44, 0.515, 0.776, 0.124, 0.057).rotation.x = 0.153;
    b(leather, x, 0.546, 0.364, 0.44, 0.608, 0.124, 0.061).rotation.x = 0.153;
    b(leather, x, 0.923, 0.478, 0.319, 0.226, 0.149, 0.06).rotation.x = 0.155;
    b(pad, x, 0.792, 0.467, 0.202, 0.071, 0.091, 0.02);
    for (const k of [-1, 1]) {
      const side = x + k * 0.218;
      b(grain, side, 0.573, 0.302, 0.12, 0.574, 0.212, 0.058).rotation.x = 0.15;
      b(grain, side, 0.268, 0.165, 0.125, 0.176, 0.54, 0.054);
      b(stitch, x + k * 0.154, 0.536, 0.292, 0.005, 0.48, 0.006).rotation.x =
        0.15;
      b(stitch, x + k * 0.144, 0.264, 0.139, 0.005, 0.016, 0.39).rotation.x =
        0.11;
      b(alloy, x + 0.084 * k, 0.819, 0.479, 0.018, 0.122, 0.021);
      b(pad, x + k * 0.084, 0.71, 0.328, 0.098, 0.052, 0.05, 0.019);
      if (race || utility) {
        b(
          accent,
          x + k * 0.091,
          0.508,
          0.265,
          0.05,
          0.42,
          0.017,
          0.006,
        ).rotation.x = 0.17;
        b(alloy, x + k * 0.091, 0.59, 0.269, 0.063, 0.054, 0.02, 0.007);
      }
    }
    for (let j = 0; j < 7; j++) {
      const y = 0.368 + j * 0.044;
      b(leather, x, y, 0.299 + (y - 0.54) * 0.15, 0.29, 0.039, 0.026, 0.008);
    }
    b(accent, x, 0.916, 0.396, 0.122, 0.021, 0.009);
    b(shell, s * 0.744, 0.35, 0.014, 0.065, 0.61, 1.48, 0.032);
    b(leather, s * 0.704, 0.48, 0.033, 0.036, 0.19, 1.08, 0.015);
    b(alloy, s * 0.682, 0.532, -0.054, 0.024, 0.021, 0.17);
    b(grain, s * 0.669, 0.379, 0.031, 0.111, 0.073, 0.606, 0.032);
    b(accent, s * 0.695, 0.611, 0, 0.023, 0.013, 1.21);
    b(amber, s * 0.175, 0.328, 0.249, 0.025, 0.047, 0.073);
  }
  // Centre tunnel with handbrake, shift gate and circular climate knobs.
  b(shell, 0, 0.235, -0.032, 0.217, 0.317, 1.18, 0.056);
  b(leather, 0, 0.402, 0.223, 0.191, 0.092, 0.382, 0.036);
  b(alloy, 0, 0.394, -0.137, 0.155, 0.016, 0.245, 0.008);
  b(pad, 0, 0.406, -0.144, 0.111, 0.018, 0.185, 0.008);
  b(alloy, 0, 0.467, -0.115, 0.018, 0.14, 0.023);
  b(shell, 0, 0.53, -0.115, 0.064, 0.056, 0.078, 0.022);
  b(alloy, 0.083, 0.448, 0.001, 0.019, 0.023, 0.207, 0.009).rotation.x = -0.17;
  // Brushed dead pedal, textured heel plate and illuminated footwell.
  b(grain, -0.401, 0.079, -0.434, 0.574, 0.015, 0.61, 0.006);
  b(pad, -0.401, 0.085, -0.438, 0.554, 0.017, 0.591, 0.006);
  for (let j = -8; j <= 8; j++)
    b(grain, -0.4 + j * 0.03, 0.096, -0.432, 0.011, 0.007, 0.526);
  b(alloy, -0.628, 0.173, -0.604, 0.092, 0.193, 0.019, 0.009).rotation.x =
    -0.28;
  for (let j = -2; j <= 2; j++)
    b(
      pad,
      -0.628,
      0.171 + j * 0.026,
      -0.588 - j * 0.007,
      0.073,
      0.013,
      0.008,
    ).rotation.x = -0.28;
  b(glow, -0.4, 0.43, -0.701, 0.49, 0.007, 0.008);
  // Pedal faces pivot independently with the live controls.
  const pedals = [-0.47, -0.308].map((x, i) => {
    const pedal = new T.Group();
    pedal.position.set(x, 0.328, -0.655);
    root.add(pedal);
    box(pedal, shell, 0, -0.061, 0, 0.021, 0.154, 0.022);
    box(
      pedal,
      alloy,
      0,
      -0.15,
      0.02,
      i ? 0.069 : 0.103,
      i ? 0.154 : 0.11,
      0.025,
      0.01,
    );
    for (let k = -2; k <= 2; k++)
      box(
        pedal,
        pad,
        0,
        -0.15 + k * 0.018,
        0.034,
        i ? 0.048 : 0.082,
        0.006,
        0.004,
      );
    for (const s of [-1, 1])
      for (const k of [-1, 1])
        box(
          pedal,
          grain,
          s * (i ? 0.023 : 0.039),
          -0.15 + k * (i ? 0.065 : 0.044),
          0.034,
          0.007,
          0.007,
          0.004,
        );
    batch(pedal);
    return pedal;
  });
  b(shell, 0, 0.641, -0.605, 1.39, 0.24, 0.304, 0.068);
  b(grain, 0, 0.763, -0.637, 1.41, 0.132, 0.296, 0.052);
  b(accent, 0, 0.634, -0.446, 1.345, 0.018, 0.011);
  b(pad, 0, 0.661, -0.433, 0.278, 0.163, 0.032, 0.014);
  for (let j = 0; j < 11; j++)
    b(
      j > 8 ? amber : glow,
      (j - 5) * 0.02,
      0.654,
      -0.415,
      0.013,
      0.046 + 0.036 * Math.sin(0.76 * j),
      0.005,
    );
  for (let j = 0; j < 3; j++)
    ring(root, alloy, -0.072 + j * 0.072, 0.545, -0.419, 0.023, 0.006);
  for (const s of [-1, 1]) {
    b(pad, s * 0.598, 0.681, -0.448, 0.15, 0.067, 0.03, 0.014);
    for (let i = -1; i < 2; i++)
      b(alloy, s * 0.598, 0.68 + 0.016 * i, -0.429, 0.136, 0.004, 0.005);
    ring(root, alloy, -0.386 + s * 0.079, 0.714, -0.432, 0.065, 0.006);
    ring(root, glow, -0.386 + s * 0.079, 0.714, -0.426, 0.05, 0.002);
    for (let j = 0; j < 15; j++) {
      const a = 0.68 + j * 0.35;
      b(
        stitch,
        -0.386 + s * 0.079 + 0.056 * Math.sin(a),
        0.714 - 0.056 * Math.cos(a),
        -0.42,
        0.002,
        0.008,
        0.004,
      ).rotation.z = a;
    }
    b(amber, -0.386 + s * 0.079, 0.721, -0.42, 0.004, 0.055, 0.005).rotation.z =
      -0.62;
  }
  ring(root, amber, -0.245, 0.619, -0.429, 0.019, 0.003);
  b(pad, -0.245, 0.619, -0.431, 0.024, 0.024, 0.009, 0.004);
  b(amber, -0.245, 0.619, -0.424, 0.016, 0.004, 0.003);
  for (let k = 0; k < 4; k++)
    b(alloy, 0.315 + k * 0.043, 0.597, -0.442, 0.03, 0.017, 0.022, 0.004);
  rod(root, grain, V(-0.386, 0.6, -0.49), V(-0.386, 0.685, -0.244), 0.051);
  wheel.position.set(-0.386, 0.69, -0.24);
  wheel.rotation.x = -0.22;
  root.add(wheel);
  ring(wheel, grain, 0, 0, 0, 0.173, 0.022);
  ring(wheel, stitch, 0, 0, 0.018, 0.17, 0.002);
  for (const a of [0, Math.PI, Math.PI * 1.5]) {
    const ux = Math.cos(a),
      uy = Math.sin(a);
    box(
      wheel,
      alloy,
      ux * 0.098,
      uy * 0.098,
      0,
      0.138,
      0.031,
      0.024,
      0.009,
    ).rotation.z = a;
  }
  box(wheel, grain, 0, 0, 0.017, 0.131, 0.102, 0.048, 0.022);
  box(wheel, accent, 0, 0.17, 0, 0.019, 0.044, 0.047, 0.006);
  box(wheel, accent, 0, 0.004, 0.042, 0.044, 0.014, 0.005);
  for (const s of [-1, 1])
    for (let j = -1; j <= 1; j++)
      box(wheel, pad, s * (0.089 + 0.016 * j), 0, 0.016, 0.011, 0.014, 0.008);
  batch(wheel);
  batch(root);
  root.name = "Passenger cell";
  root.scale.set(
    race ? 0.77 : 1,
    [
      0.965, 1.126, 0.86, 0.93, 1.235, 0.805, 1.012, 1.161, 0.821, 1.035, 1.248,
      0.848,
    ][index],
    0.92,
  );
  root.position.y = [
    0.221, 0.29, 0.18, 0.185, 0.383, 0.176, 0.215, 0.294, 0.166, 0.222, 0.35,
    0.164,
  ][index];
  return {
    root,
    move(p) {
      wheel.rotation.z = -p.turn * 1.28;
      pedals[0].rotation.x = p.brake ? 0.36 : 0.06;
      pedals[1].rotation.x = 0.07 + p.throttle * 0.34;
    },
  };
}
export function cabinStudio(renderer, car, preset, aspect) {
  const studio = new T.Scene(),
    camera = new T.PerspectiveCamera(46, aspect, 0.015, 22);
  const tub = car.cabin.clone();
  tub.visible = true;
  tub.position.set(0, 0, 0);
  tub.scale.set(1, 1, 1);
  studio.background = new T.Color(0x0d1929);
  if (preset === 0) {
    const plinth = new T.Mesh(
      new T.CylinderGeometry(1.31, 1.38, 0.086, 64),
      new T.MeshStandardMaterial({ color: 0x162a40, roughness: 0.4 }),
    );
    plinth.position.y = -0.048;
    studio.add(plinth);
    const rim = new T.Mesh(
      new T.TorusGeometry(1.318, 0.007, 5, 80),
      new T.MeshBasicMaterial({ color: 0x4fbfae }),
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = -0.02;
    studio.add(rim);
  }
  const key = new T.DirectionalLight(0xffedd7, 3.3);
  key.position.set(2, 4, -2);
  const fill = new T.DirectionalLight(0xbcd9ff, 2.2);
  fill.position.set(-2, 2, 3);
  studio.add(tub, key, fill, new T.HemisphereLight(0xeaf5ff, 0x8897ae, 1.45));
  const [at, focus, lens] = [
    [[1.74, 2.7, -1.18], [0, 0.45, 0], 43],
    [[0.06, 1.09, -0.524], [0, 0.626, 0.377], 87],
    [[-0.38, 0.262, -0.031], [-0.443, 0.19, -0.62], 43],
    [[-0.246, 0.985, 0.241], [-0.188, 0.656, -0.385], 76],
  ][preset];
  const target = V(...focus);
  camera.position.set(...at);
  if (preset === 0)
    camera.position
      .sub(target)
      .multiplyScalar(Math.max(1, 1.04 / aspect))
      .add(target);
  camera.fov =
    preset === 0
      ? lens
      : Math.min(
          139,
          2 *
            T.MathUtils.radToDeg(
              Math.atan(
                Math.tan(T.MathUtils.degToRad(lens / 2)) *
                  Math.max(1, 1 / aspect),
              ),
            ),
        );
  camera.updateProjectionMatrix();
  camera.lookAt(target);
  renderer.setScissorTest(false);
  renderer.setViewport(0, 0, innerWidth, innerHeight);
  renderer.render(studio, camera);
  for (const obj of studio.children)
    if (obj.isMesh) {
      obj.geometry.dispose();
      obj.material.dispose();
    }
}
