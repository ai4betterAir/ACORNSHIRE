import { shapeShell, panels } from "./gp-form.js";
import { surface, loft, path, mirror } from "./gp-parts.js";
import { designs, buildDetails } from "./gp-series.js";
import * as T from "three";
import { V, part, box, batch, rod } from "./gp-parts.js";

// Sections run from the nose towards the tail. Each row gives the station,
// half beam, bonnet/deck height and outside shoulder height in metres.
const coupe = [
  [-2.32, 0.86, 0.55, 0.51],
  [-2.19, 0.98, 0.63, 0.635],
  [-1.91, 1.031, 0.692, 0.799],
  [-1.42, 1.069, 0.754, 0.898],
  [-1.14, 1.034, 0.799, 0.886],
  [-0.88, 0.989, 0.846, 0.86],
  [-0.36, 0.965, 0.85, 0.856],
  [0.36, 0.98, 0.896, 0.905],
  [0.87, 1.033, 0.916, 0.986],
  [1.36, 1.094, 0.96, 1.036],
  [1.73, 1.07, 0.979, 1.02],
  [2.04, 1.013, 0.984, 0.965],
  [2.22, 0.942, 1.012, 0.878],
];
const pickup = [
  [-2.49, 0.953, 1.035, 1.01],
  [-2.35, 1.055, 1.134, 1.115],
  [-1.67, 1.08, 1.19, 1.196],
  [-1.12, 1.028, 1.196, 1.184],
  [-0.72, 1.013, 1.18, 1.161],
  [0.76, 1.015, 1.18, 1.18],
  [1.49, 1.098, 1.15, 1.205],
  [2.21, 1.068, 1.15, 1.194],
  [2.43, 1.01, 1.158, 1.17],
];
const prototype = [
  [-2.435, 0.59, 0.31, 0.32],
  [-2.31, 0.877, 0.381, 0.463],
  [-2.08, 1.046, 0.46, 0.662],
  [-1.8, 1.086, 0.503, 0.801],
  [-1.425, 1.093, 0.538, 0.863],
  [-1.03, 1.017, 0.59, 0.804],
  [-0.52, 0.935, 0.64, 0.697],
  [0.24, 0.925, 0.645, 0.647],
  [0.73, 1.023, 0.652, 0.782],
  [1.39, 1.131, 0.677, 0.94],
  [1.86, 1.112, 0.715, 0.912],
  [2.246, 1.012, 0.767, 0.802],
];
const TAU = 2 * Math.PI;
const sides = [-1, 1];
function wheelSet(
  { wheels, root, index, tyre, rim, disc, lip, trim, kit },
  truck,
  hyper,
  radius,
  axles,
) {
  const style = kit[5] || 0;
  const hatch = index === 1,
    endurance = index === 2;
  disc.color.set(0x444a52);
  const caliper = new T.MeshStandardMaterial({
    color: endurance
      ? [0xffb81c, 0xcddae9, 0xed5928][kit[6] || 0]
      : index === 3
        ? 0xc9822b
        : hyper
          ? 0x00c7c1
          : truck
            ? 0xe69131
            : 0xd71919,
  });
  const rr = hatch ? 0.248 : endurance ? 0.289 : truck ? 0.249 : 0.267,
    depth = truck ? 0.176 : 0.147;
  // Build a single master wheel. The four nodes share its geometry and finishes.
  const hub = new T.Group();
  const ring = (mat, r, thick, x) => {
    part(hub, new T.TorusGeometry(r, thick, 6, 40), mat, x).rotation.y =
      Math.PI / 2;
  };
  const circular = (mat, r, x, len) =>
    rod(hub, mat, V(x - len / 2, 0, 0), V(x + len / 2, 0, 0), r, 36);
  const profile = [
    [-depth, rr],
    [-depth, radius - 0.047],
    [-depth + 0.012, radius - 0.018],
    [-depth + 0.036, radius - 0.004],
    ...[-0.084, -0.025, 0.034, 0.093].flatMap((x) => [
      [x - 0.007, radius],
      [x - 0.004, radius - 0.013],
      [x + 0.004, radius - 0.013],
      [x + 0.007, radius],
    ]),
    [depth - 0.028, radius - 0.006],
    [depth - 0.006, radius - 0.031],
    [depth + 0.004, radius - 0.057],
    [depth, rr],
    [depth - 0.018, rr - 0.012],
  ];
  part(
    hub,
    new T.LatheGeometry(
      profile.map(([x, r]) => new T.Vector2(r, x)),
      48,
    ),
    tyre,
  ).rotation.z = -Math.PI / 2;
  ring(tyre, rr + 0.022, 0.007, depth);
  ring(lip, rr + 0.046, 0.003, depth + 0.004);
  circular(trim, rr, 0.015, 0.132);
  const rotor = disc.clone();
  circular(rotor, rr * 0.81, 0.099, 0.021);
  for (let k = 0; k < 4; k++)
    ring(rotor, rr * (0.54 + k * 0.067), 0.0017, 0.11);
  for (let k = 0; k < 16; k++) {
    const a = (k * TAU) / 16;
    const slot = box(
      hub,
      lip,
      0.111,
      Math.cos(a) * rr * 0.63,
      Math.sin(a) * rr * 0.63,
      0.003,
      0.062,
      0.005,
    );
    slot.rotation.x = a + 0.62;
    const sidewall = box(
      hub,
      tyre,
      depth + 0.004,
      Math.cos(a) * (radius - 0.034),
      Math.sin(a) * (radius - 0.034),
      0.004,
      0.012,
      0.043,
    );
    sidewall.rotation.x = a;
  }
  // Valve stem, raised shoulder blocks and staggered tread.
  box(hub, lip, depth + 0.006, rr * 0.93, 0.02, 0.019, 0.025, 0.012);
  for (let i = 0; i < 48; i++) {
    const a = (i * TAU) / 48;
    for (const sign of [-1, 1]) {
      const groove = box(
        hub,
        trim,
        0.059 * sign,
        (radius - 0.001) * Math.cos(a),
        (radius - 0.001) * Math.sin(a),
        0.095,
        0.003,
        0.006,
      );
      groove.rotation.x = a;
      groove.rotateY(sign * 0.38);
    }
  }
  ring(rim, rr, 0.012, depth);
  // Machined bead, concentric braking surfaces and offset vent holes.
  ring(disc, rr + 0.007, 0.0035, depth + 0.009);
  ring(disc, rr * 0.78, 0.0035, 0.111);
  ring(lip, rr * 0.48, 0.006, 0.111);
  ring(tyre, radius - 0.048, 0.004, depth + 0.003);
  ring(lip, rr - 0.018, 0.008, depth - 0.009);
  for (let i = 0; i < 32; i++) {
    const a = (i * TAU) / 32,
      c = Math.cos(a),
      s = Math.sin(a);
    box(hub, trim, 0.112, c * rr * 0.704, s * rr * 0.704, 0.005, 0.012, 0.012);
    const phase = a + 0.052;
    box(
      hub,
      trim,
      0.111,
      Math.cos(phase) * rr * 0.605,
      Math.sin(phase) * rr * 0.605,
      0.006,
      0.011,
      0.011,
    );
    if (!truck) {
      const groove = box(
        hub,
        trim,
        0.117,
        c * (radius - 0.003),
        s * (radius - 0.003),
        0.045,
        0.003,
        0.006,
      );
      groove.rotation.x = a;
      groove.rotation.y = 0.38;
    }
    if (truck)
      for (const sign of sides) {
        const tread = box(
          hub,
          tyre,
          sign * 0.092,
          c * (radius - 0.004),
          s * (radius - 0.004),
          0.162,
          0.029,
          0.054,
        );
        tread.rotation.order = "XYZ";
        tread.rotation.x = a;
        tread.rotation.y = sign * 0.19;
      }
  }
  if (endurance) {
    ring(caliper, rr + 0.009, 0.004, depth + 0.007);
    circular(caliper, 0.046, 0.161, 0.014);
    circular(lip, 0.031, 0.171, 0.015);
  }
  const spokes = [hatch ? 12 : truck ? 8 : hyper ? 9 : 5, 6, 12, 7, 10, 8, 16][
    style
  ];
  for (let i = 0; i < spokes; i++) {
    const a = (i * TAU) / spokes;
    for (const branch of style === 1 ||
    style === 3 ||
    style === 4 ||
    style === 6 ||
    (!style && (truck || hatch))
      ? [0]
      : sides) {
      const v = (r, angle, x) => [x, Math.cos(angle) * r, Math.sin(angle) * r];
      const sweep =
        style === 6
          ? -0.24
          : style === 5
            ? 0.204
            : style === 3
              ? 0.37
              : style === 2
                ? 0.185
                : truck
                  ? 0.09
                  : 0.055;
      const w = branch
        ? index === 3
          ? 0.017
          : endurance
            ? 0.015
            : 0.012
        : style === 3
          ? 0.033
          : 0.022;
      const sections = [
        [0.046, a, 0.12],
        [0.12, a + sweep * 0.49 + branch * 0.02, depth + 0.012],
        [rr, a + sweep + branch * 0.186, depth],
      ];
      surface(
        hub,
        rim,
        sections.map(([r, t, x]) => [
          v(r, t - w / r, x - 0.018),
          v(r, t - w / r, x),
          v(r, t, x + 0.005),
          v(r, t + w / r, x),
          v(r, t + w / r, x - 0.018),
        ]),
      );
    }
  }
  circular(rim, 0.067, 0.129, 0.039);
  circular(lip, 0.035, 0.153, 0.014);
  for (let i = 0; i < 5; i++) {
    const a = (i * TAU) / 5;
    rod(
      hub,
      disc,
      V(0.146, 0.05 * Math.cos(a), 0.05 * Math.sin(a)),
      V(0.159, 0.05 * Math.cos(a), 0.05 * Math.sin(a)),
      0.008,
      6,
    );
  }
  // Serrated sidewall, stud index and contrasting valve stem.
  for (let i = 0; i < 56; i++) {
    const t = (TAU * i) / 56;
    if (i % 14 < 4) continue;
    const r = radius - 0.062;
    box(
      hub,
      trim,
      depth + 0.003,
      r * Math.cos(t),
      r * Math.sin(t),
      0.003,
      0.019,
      0.005,
    ).rotation.x = t + 0.27;
  }
  box(hub, trim, depth - 0.005, -rr + 0.019, 0, 0.032, 0.029, 0.014, 0.004);
  box(hub, disc, depth + 0.013, -rr + 0.019, 0, 0.011, 0.012, 0.013);
  batch(hub);
  for (const sign of sides)
    for (const z of axles) {
      const x =
        designs[index]?.track ?? (truck ? 0.985 : hyper ? 1.004 : 0.959);
      const w = hub.clone();
      w.scale.x = sign;
      w.position.set(sign * x, radius, z);
      w.userData.radius = radius;
      w.userData.rotor = rotor;
      root.add(w);
      wheels.push(w);
      w.userData.brake = box(
        root,
        caliper,
        sign * (x + 0.119),
        radius,
        z + 0.164,
        0.032,
        0.196,
        0.069,
        0.015,
      );
    }
}
export function coachwork(ctx) {
  const {
    body,
    index,
    enamel,
    glass,
    trim,
    tyre,
    rim,
    disc,
    lip,
    brass,
    led,
    red,
    mat,
    kit,
  } = ctx;
  const truck = index === 4,
    hyper = index === 5;
  const [, , aero, , extras] = kit;
  const design = designs[index];
  const spec = design?.body ?? (truck ? pickup : hyper ? prototype : coupe);
  const front = spec[0][0],
    rear = spec.at(-1)[0];
  const radius = design?.radius ?? (truck ? 0.451 : 0.359),
    axles = design?.axles ?? (truck ? [-1.544, 1.513] : [-1.412, 1.401]);
  const base = design?.base ?? (truck ? 0.325 : hyper ? 0.12 : 0.148);
  const black = mat(0x060810, 0.54, 0.21),
    chrome = mat(0xadb6c3, 0.21, 0.72),
    accent = mat(hyper ? 0x00caca : 0xff6e0a, 0.28, 0.46);
  const amber = new T.MeshBasicMaterial({ color: 0xff940f });
  const lamps = sides.map(() => new T.MeshBasicMaterial({ color: 0x441709 }));
  const b = (...args) => box(body, ...args);
  const line = (...args) => path(body, ...args);
  const tube = (m, a, b, r, n = 10) => rod(body, m, V(...a), V(...b), r, n);
  const arch = radius + (truck ? 0.071 : 0.046);
  const zAt = (x, z) =>
    z +
    ((truck ? 0.056 : 0.14) * Math.exp(-((z - front) ** 2) * 3) -
      0.126 * Math.exp(-((z - rear) ** 2) * 3)) *
      x *
      x;
  const sections = loft(spec, 9);
  const rows = sections.map(([z, w, deck, shoulder]) => {
    const dz = Math.min(...axles.map((a) => Math.abs(a - z)));
    const lipHeight =
      dz <= arch ? radius + Math.sqrt(arch ** 2 - dz ** 2) : base;
    const low = Math.max(base, lipHeight);
    const edge = Math.max(shoulder, low + 0.034);
    const belt = (q) => low + (edge - low) * q;
    const flare = Math.exp(-dz * dz * 6);
    const extreme = w + 0.04 * flare;
    const half = [
      [0, deck],
      [w * 0.26, deck - 0.007],
      [w * 0.485, deck - 0.025],
      [w * 0.53, deck - 0.019],
      [w * 0.61, deck + (edge - deck) * 0.24 - 0.014],
      [w * 0.722, deck + (edge - deck) * 0.79],
      [w * 0.84, edge],
      [w * 0.905, edge - 0.009],
      [w * 0.96, belt(0.925)],
      [w * 0.985, belt(0.832)],
      [extreme, belt(0.712)],
      [extreme - 0.008, belt(0.66)],
      [extreme - 0.026, belt(0.57)],
      [extreme - 0.043, belt(0.29)],
      [extreme - 0.029, belt(0.17)],
      [extreme - 0.019, low],
      [w - 0.127, low + 0.014],
    ];
    // Lower the central tub between the dashboard and rear bulkhead.
    if (index === 3 && z > -0.875 && z < 0.786) {
      const depth = Math.min(1, (z + 0.875) * 10, (0.786 - z) * 10);
      for (let j = 0; j <= 5; j++) half[j][1] -= 0.39 * depth;
      half[5][0] = 0.754;
      half[6][0] = 0.777;
    }
    if (index !== 3 && z > -0.94 && z < 0.92) {
      const recess = Math.min(1, (z + 0.94) * 5, (0.92 - z) * 5);
      for (let i = 0; i <= 5; i++)
        half[i][1] += (base + 0.079 - half[i][1]) * recess;
    }
    return mirror(half.map(([x, y]) => [x, y, zAt(x, z)]));
  });
  surface(body, enamel, shapeShell(rows, index, axles, radius));
  panels({ ...ctx, black }, rows, sections, axles, radius, base, zAt);
  // Rolled front and rear bumpers follow the edge of the upper skin.
  for (const row of [rows[0], rows.at(-1)]) {
    const top = row.slice(6, -6);
    const normal = Math.sign(top[0][2]);

    const faces = [0, 0.09, 0.21, 0.49, 0.73, 0.89, 1].map((t, i) =>
      top.map(([x, y, z]) => [
        x,
        y + (base - y) * t,
        z + normal * [0, 0.014, 0.017, 0.001, 0.017, 0.009, 0][i],
      ]),
    );
    surface(body, enamel, faces);
    for (const s of sides) {
      const curve = s < 0 ? row.slice(0, 7) : row.slice(-7).reverse();
      surface(body, enamel, [
        curve,
        curve.map(() => [curve.at(-1)[0], base, curve.at(-1)[2]]),
      ]);
    }
  }
  b(black, 0, base + 0.028, 0, 1.62, 0.085, index === 1 ? 3.81 : 4.32, 0.035);
  const roof = truck ? mat(0xf5f3e9, 0.23, 0.4) : hyper ? lip : enamel;
  if (!design) {
    // Glazing, roof crown and side glass are separate curved surfaces.
    const cabin = loft(
      truck
        ? [
            [-1.186, 0.919, 1.136, 1.206, 0.88],
            [-0.68, 0.94, 1.12, 1.71, 0.822],
            [-0.553, 0.945, 1.125, 1.784, 0.817],
            [0.33, 0.944, 1.137, 1.792, 0.807],
            [0.669, 0.937, 1.14, 1.762, 0.813],
            [0.762, 0.928, 1.14, 1.667, 0.84],
            [0.791, 0.923, 1.14, 1.154, 0.88],
          ]
        : hyper
          ? [
              [-1.419, 0.437, 0.497, 0.564, 0.386],
              [-1.127, 0.567, 0.509, 0.701, 0.485],
              [-0.68, 0.674, 0.545, 0.949, 0.532],
              [-0.294, 0.706, 0.575, 1.092, 0.537],
              [0.18, 0.677, 0.57, 1.119, 0.509],
              [0.54, 0.602, 0.598, 1.05, 0.449],
              [1.19, 0.407, 0.63, 0.796, 0.328],
              [1.58, 0.286, 0.65, 0.709, 0.26],
            ]
          : [
              [-1.124, 0.805, 0.745, 0.807, 0.71],
              [-0.942, 0.871, 0.753, 0.929, 0.735],
              [-0.407, 0.87, 0.761, 1.245, 0.679],
              [-0.184, 0.861, 0.761, 1.305, 0.668],
              [0.232, 0.872, 0.78, 1.337, 0.668],
              [0.571, 0.883, 0.794, 1.31, 0.677],
              [0.911, 0.882, 0.829, 1.225, 0.713],
              [1.38, 0.841, 0.882, 1.051, 0.72],
              [1.742, 0.802, 0.903, 0.954, 0.725],
            ],
      6,
    );
    const cabinRows = cabin.map(([z, w, low, h, cap]) => {
      const bow =
        z < -0.27
          ? truck
            ? 0.134
            : 0.217
          : z > 0.56
            ? truck
              ? -0.027
              : -0.227
            : 0;
      const d = h - low;
      return mirror(
        [
          [0, h],
          [cap * 0.47, h - 0.008],
          [cap * 0.81, h - 0.022],
          [cap * 0.954, h - 0.041],
          [cap, h - 0.057],
          [cap + 0.033, h - 0.079],
          [cap + (w - cap) * 0.57, low + d * 0.568],
          [w - 0.017, low + 0.082],
          [w, low],
        ].map(([x, y]) => [x, y, z + bow * x * x]),
      );
    });
    const roofStart = truck ? 10 : hyper ? 18 : 16,
      roofEnd = truck ? 25 : hyper ? 30 : 33;
    surface(body, glass, cabinRows.slice(0, roofStart + 1));
    surface(
      body,
      roof,
      cabinRows.slice(roofStart, roofEnd + 1).map((r) => r.slice(4, -4)),
    );
    surface(body, glass, cabinRows.slice(roofEnd));
    for (const s of sides) {
      const edge = (row, j) => (s < 0 ? row[j] : row.at(-1 - j));
      surface(
        body,
        glass,
        cabinRows
          .slice(roofStart, roofEnd + 1)
          .map((r) => (s < 0 ? r.slice(0, 5) : r.slice(-5))),
      );
      const rail = cabinRows
        .slice(roofStart, roofEnd + 1)
        .map((row) => edge(row, 4));
      line(hyper ? lip : enamel, rail, 0.022);
      const pillar = (start, end, width, m) => {
        const pts = cabinRows.slice(start, end + 1).map((r, i) => {
          const u = (i / (end - start)) * 4,
            j = Math.floor(u);
          return V(...edge(r, j))
            .lerp(V(...edge(r, j + 1)), u - j)
            .toArray();
        });
        line(m, pts, width);
      };
      pillar(
        truck ? 1 : 2,
        roofStart,
        truck ? 0.045 : 0.029,
        hyper ? lip : enamel,
      );
      const tail = cabinRows.slice(roofEnd);
      surface(
        body,
        hyper ? lip : enamel,
        tail.map((r, i) =>
          [edge(r, 4), edge(r, 3), edge(r, 2), edge(r, 1), edge(r, 0)].map(
            ([x, y, z], j) => [x + s * 0.009, y + 0.004, z + (j / 4) * 0.012],
          ),
        ),
      );
      if (!hyper) {
        const row = cabinRows[truck ? 16 : 27];
        line(
          trim,
          [0, 1, 2, 3, 4].map((j) => edge(row, j)),
          truck ? 0.041 : 0.022,
        );
      }
    }
  }
  for (const s of sides) {
    // Locate small fittings on the loft, rather than a fixed-width block.
    const section = (z) =>
      sections.reduce((a, b) =>
        Math.abs(a[0] - z) < Math.abs(b[0] - z) ? a : b,
      );
    const sporty = [2, 5, 8, 11].includes(index);
    const hatch = [1, 4, 7, 10].includes(index);
    const handleZ = [
      0.45, 0.27, 0.52, 0.41, 0.17, 0.52, 0.49, 0.18, 0.55, 0.38, 0.19, 0.51,
    ][index];
    const [, width, , height] = section(handleZ);
    const y = base + (height - base) * 0.714;
    const chromeStrip = sporty ? lip : chrome;
    b(black, s * width, y, handleZ, 0.029, 0.053, 0.246, 0.013);
    b(
      chromeStrip,
      s * (width + 0.02),
      y + 0.003,
      handleZ,
      0.018,
      0.026,
      0.193,
      0.009,
    );
    if (hatch && index !== 4) {
      const [, backWidth, , backHeight] = section(0.71);
      b(
        black,
        s * backWidth,
        base + (backHeight - base) * 0.714,
        0.71,
        0.035,
        0.05,
        0.195,
        0.012,
      );
      b(
        chrome,
        s * (backWidth + 0.02),
        base + (backHeight - base) * 0.714,
        0.71,
        0.018,
        0.021,
        0.156,
      );
    }
    const sill = [-0.86, -0.61, -0.31, 0, 0.31, 0.61, 0.86].map((z) => [
      s * (section(z)[1] - 0.017),
      base + 0.087,
      z,
    ]);
    line(chromeStrip, sill, 0.012);
    // Recessed ducts with individual aero vanes and side reflectors.
    const station = sporty ? 0.726 : -0.746;
    const [, sideWidth, , belt] = section(station);
    const ventY = base + (belt - base) * 0.52;
    b(
      lip,
      s * (sideWidth - 0.024),
      ventY,
      station,
      0.055,
      sporty ? 0.245 : 0.134,
      0.18,
      0.014,
    );
    for (let k = -1; k <= 1; k++)
      b(
        sporty ? disc : chrome,
        s * (sideWidth + 0.009),
        ventY + k * (sporty ? 0.067 : 0.034),
        station,
        0.019,
        0.011,
        0.136,
      ).rotation.x = sporty ? -0.12 : 0.08;
    b(
      amber,
      s * (sideWidth + 0.006),
      ventY + 0.1,
      station,
      0.012,
      0.018,
      0.081,
    );
    // Flared wheel openings, dark inner liners and folding mirror pods.
    for (const z of axles) {
      const surround = (offset, depth) =>
        Array.from({ length: 33 }, (_, i) => {
          const a = (Math.PI * i) / 32;
          return [
            s * depth,
            radius + (arch + offset) * Math.sin(a),
            z + (arch + offset) * Math.cos(a),
          ];
        });
      const x = design
        ? design.flare[z < 0 ? 0 : 1]
        : truck
          ? 1.162
          : hyper
            ? z < 0
              ? 1.109
              : 1.14
            : z < 0
              ? 1.085
              : 1.11;
      surface(body, black, [surround(0.012, 0.76), surround(0, x - 0.02)]);
      const archRows = [
        surround(-0.003, x - 0.027),
        surround(0.012, x),
        surround(truck ? 0.071 : 0.028, x - 0.008),
        surround(truck ? 0.104 : 0.046, x - 0.093),
      ];
      for (const row of archRows) {
        const [xx, , zz] = row[0],
          last = row.at(-1);
        row.unshift([xx - s * 0.028, base, zz + 0.036]);
        row.push([xx - s * 0.028, base, last[2] - 0.036]);
      }
      surface(body, truck ? trim : enamel, archRows);
      if (truck)
        for (const end of [-1, 1])
          b(black, s * 1.058, 0.335, z + end * 0.54, 0.206, 0.27, 0.062, 0.019);
    }
    if (design) continue;
    const h = truck ? 1.258 : hyper ? 0.799 : 0.973,
      z = truck ? -0.614 : hyper ? -0.38 : -0.579;
    tube(
      trim,
      [s * (hyper ? 0.625 : 0.841), h - 0.093, z + 0.046],
      [s * 1.072, h, z],
      0.03,
    );
    b(trim, s * 1.1, h, z, 0.241, 0.119, 0.162, 0.055);
    b(
      truck ? accent : hyper ? lip : enamel,
      s * 1.1,
      h + 0.032,
      z - 0.016,
      0.245,
      0.081,
      0.16,
      0.04,
    );
    b(glass, s * 1.1, h + 0.003, z + 0.083, 0.197, 0.075, 0.014, 0.007);
    b(lamps[s > 0 ? 1 : 0], s * 1.105, h - 0.008, z - 0.084, 0.16, 0.014, 0.01);
    b(
      lip,
      s * (truck ? 1.055 : 1.005),
      base + 0.039,
      0,
      truck ? 0.19 : 0.119,
      0.096,
      truck ? 1.956 : 2.025,
      0.03,
    );
    b(
      hyper ? accent : truck ? disc : enamel,
      s * (truck ? 1.104 : 1.058),
      base + 0.073,
      0,
      0.028,
      0.018,
      1.913,
      0.008,
    );
    if (!hyper) {
      for (const pos of truck ? [-0.135, 0.582] : [0.413])
        b(
          lip,
          s * (truck ? 1.002 : 0.975),
          truck ? 1.064 : 0.758,
          pos,
          0.043,
          0.032,
          0.141,
          0.012,
        );
    }
  }
  wheelSet(ctx, truck, hyper, radius, axles);
  // Cross-sections for radiused intake mouths and light clusters.
  const facet = (s, end, m, points, offset = 0.018) => {
    const row = (x, y) => [s * x, y, zAt(x, end) + Math.sign(end) * offset];
    const strips = loft(points, 4);
    surface(
      body,
      m,
      strips.map(([x, lo, hi]) => [row(x, lo), row(x, hi)]),
    );
  };
  const trace = (s, end, m, pts, r, offset = 0.035) =>
    line(
      m,
      pts.map(([x, y]) => [s * x, y, zAt(x, end) + Math.sign(end) * offset]),
      r,
    );
  const optics = {
    head: truck
      ? [0.809, 0.935, -2.486, 0.89, 0.32]
      : hyper
        ? [0.876, 0.557, -2.141, 0.71, 0.31]
        : [0.789, 0.551, -2.269, 0.864, 0.29],
    tail: truck
      ? [0.887, 0.863, 2.39, 0.62, 0.76]
      : hyper
        ? [0.729, 0.653, 2.24, 1.08, 0.32]
        : [0.681, 0.747, 2.22, 0.99, 0.3],
    pipe: truck
      ? [0.799, 0.333, 2.53, 0.51, 0.44]
      : hyper
        ? [0.11, 0.516, 2.37, 0.51, 0.47]
        : [0.711, 0.31, 2.277, 0.73, 0.47],
    strength: 0.31,
    indicate(turn, blinkSeconds) {
      lamps.forEach((m, j) =>
        m.color.set(
          turn * sides[j] > 0.4 && blinkSeconds < 0.45 ? 0xffa21c : 0x391713,
        ),
      );
    },
  };
  if (design) {
    Object.assign(optics, design.optics);
    buildDetails({
      ...ctx,
      rows,
      black,
      chrome,
      lamps,
      b,
      line,
      tube,
      facet,
      trace,
      base,
      front,
      rear,
      zAt,
      axles,
    });
  }
  for (const s of sides) {
    const signal = lamps[s > 0 ? 1 : 0];
    if (!design) {
      if (truck) {
        facet(
          s,
          front,
          trim,
          [
            [0, 0.597, 1.046],
            [0.586, 0.6, 1.044],
            [0.721, 0.718, 1.042],
            [0.971, 0.747, 1.024],
            [1.013, 0.84, 0.959],
          ],
          0.036,
        );
        for (let j = 0; j < 6; j++)
          b(
            lip,
            s * 0.281,
            0.677 + j * 0.057,
            -2.538,
            0.569,
            0.025,
            0.027,
            0.008,
          );
        b(black, 0.806 * s, 0.89, -2.516, 0.405, 0.269, 0.076, 0.038);
        trace(
          s,
          front,
          led,
          [
            [0.66, 0.958],
            [0.795, 0.971],
            [0.956, 0.971],
          ],
          0.017,
          0.113,
        );
        trace(
          s,
          front,
          led,
          [
            [0.677, 0.873],
            [0.731, 0.819],
            [0.928, 0.824],
            [0.958, 0.868],
          ],
          0.016,
          0.116,
        );
        b(signal, 0.805 * s, 0.763, -2.56, 0.245, 0.018, 0.014);
        b(trim, s * 0.883, 0.843, 2.36, 0.213, 0.591, 0.096, 0.044);
        for (let j = 0; j < 4; j++)
          b(red, s * 0.882, 0.646 + j * 0.132, 2.418, 0.133, 0.086, 0.02, 0.01);
        b(signal, s * 0.883, 1.116, 2.416, 0.146, 0.042, 0.018, 0.009);
        b(black, s * 0.876, 1.249, 1.543, 0.124, 0.126, 1.573, 0.036);
        tube(lip, [s * 0.798, 1.235, 0.913], [s * 0.798, 1.691, 0.902], 0.057);
        tube(lip, [s * 0.798, 1.691, 0.902], [s * 0.798, 1.25, 1.655], 0.058);
        for (const z of [-2.521, 2.465]) {
          b(black, s * 0.802, 0.495, z, 0.513, 0.217, 0.187, 0.053);
          part(
            body,
            new T.TorusGeometry(0.067, 0.022, 8, 18),
            accent,
            s * 0.574,
            0.454,
            z + Math.sign(z) * 0.132,
          );
        }
        for (let j = 0; j < 4; j++)
          b(
            amber,
            s * (0.073 + j * 0.149),
            1.842,
            -0.686,
            0.115,
            0.065,
            0.035,
            0.014,
          );
        for (let j = 0; j < 4; j++)
          b(
            lip,
            s * (0.395 + j * 0.052),
            1.178,
            -1.566,
            0.031,
            0.025,
            0.618,
            0.011,
          );
        // Ratchet straps bridge the spare and end on the corrugated bed.
        line(
          accent,
          [
            [s * 0.188, 1.188, 1.034],
            [s * 0.188, 1.44, 1.149],
            [s * 0.188, 1.464, 1.591],
            [s * 0.188, 1.44, 1.964],
            [s * 0.188, 1.187, 2.13],
          ],
          0.024,
        );
        b(chrome, s * 0.188, 1.44, 1.93, 0.063, 0.028, 0.099, 0.008);
        b(trim, s * 0.972, 0.269, 2.041, 0.274, 0.295, 0.049, 0.014);
        tube(lip, [s * 0.805, 1.637, 0.808], [s * 0.847, 1.191, 0.803], 0.054);
        for (let j = 0; j < 3; j++)
          b(
            lip,
            s * 0.756,
            0.516 + j * 0.039,
            -2.621,
            0.251,
            0.021,
            0.023,
            0.01,
          );
      } else if (hyper) {
        // Separate fender pods with one swept carbon inset on each side.
        const inset = loft(
          [
            [-2.389, 0.047, 0.329, 0.286],
            [-2.241, 0.142, 0.404, 0.336],
            [-1.934, 0.264, 0.5, 0.415],
            [-1.408, 0.344, 0.556, 0.511],
            [-1.081, 0.339, 0.576, 0.547],
          ],
          5,
        );
        surface(
          body,
          lip,
          inset.map(([z, x, y, h]) => [
            [0, y, z],
            [s * x * 0.69, y - 0.005, z],
            [s * x, h, z],
          ]),
        );
        if (!kit[1])
          line(
            accent,
            inset.map(([z, x, y]) => [s * 0.94 * x, y + 0.004, z]),
            0.011,
            20,
          );
        const lampshell = loft(
          [
            [0.731, 0.446, 0.531],
            [0.788, 0.358, 0.601],
            [0.894, 0.287, 0.64],
            [0.973, 0.286, 0.563],
            [1.003, 0.343, 0.411],
          ],
          5,
        );
        surface(
          body,
          black,
          lampshell.map(([x, y, h]) => [
            [s * x, y, -2.284 + 0.41 * (x - 0.761)],
            [s * x, h, -2.202 + 0.36 * (x - 0.761)],
          ]),
        );
        for (let j = 0; j < 3; j++) {
          const z = -2.235 + j * 0.015;
          b(led, s * 0.867, 0.454 + j * 0.078, z, 0.154, 0.022, 0.021, 0.01);
        }
        b(signal, s * 0.871, 0.406, -2.247, 0.134, 0.014, 0.022);
        facet(s, front, black, [
          [0, 0.122, 0.267],
          [0.226, 0.116, 0.26],
          [0.517, 0.147, 0.217],
          [0.563, 0.192, 0.201],
        ]);
        const ducts = loft(
          [
            [0.506, 0.155, 0.183],
            [0.751, 0.123, 0.296],
            [0.947, 0.142, 0.313],
            [1.036, 0.182, 0.227],
          ],
          4,
        );
        surface(
          body,
          black,
          ducts.map(([x, y, h]) => [
            [s * x, y, -2.444 + 0.498 * (x - 0.49)],
            [s * x, h, -2.388 + 0.461 * (x - 0.49)],
          ]),
        );
        line(
          lip,
          [
            [s * 0.5, 0.134, -2.421],
            [s * 0.824, 0.126, -2.292],
            [s * 1.042, 0.165, -2.186],
            [s * 1.079, 0.254, -1.961],
          ],
          0.036,
        );
        line(
          accent,
          [
            [0, 0.107, -2.487],
            [s * 0.642, 0.114, -2.413],
            [s * 1.056, 0.119, -2.218],
            [s * 1.091, 0.185, -1.844],
          ],
          0.013,
        );
        for (let j = 0; j < 5; j++)
          b(
            lip,
            s * 0.875,
            0.871 - j * 0.009,
            -1.433 + j * 0.069,
            0.212,
            0.021,
            0.034,
            0.008,
          );
        const intake = loft(
          [
            [-0.51, 0.935, 0.24, 0.258],
            [0.014, 0.974, 0.208, 0.432],
            [0.591, 1.039, 0.205, 0.675],
            [0.866, 1.077, 0.26, 0.731],
            [0.969, 1.09, 0.361, 0.588],
          ],
          4,
        );
        surface(
          body,
          black,
          intake.map(([z, x, y, h]) => [
            [s * x, y, z],
            [s * (x + 0.019), h, z],
          ]),
        );
        line(
          enamel,
          intake.map(([z, x, y, h]) => [s * (x + 0.019), h, z]),
          0.029,
        );
        line(
          lip,
          [
            [s * 0.531, 1.041, 0.294],
            [s * 0.615, 0.921, 0.864],
            [s * 0.728, 0.864, 1.432],
            [s * 0.841, 0.837, 1.981],
          ],
          0.047,
        );
        facet(
          s,
          rear,
          black,
          [
            [0, 0.332, 0.72],
            [0.413, 0.314, 0.701],
            [0.772, 0.36, 0.765],
            [0.993, 0.439, 0.7],
            [1.018, 0.594, 0.639],
          ],
          0.042,
        );
        for (const y of [0.577, 0.637])
          trace(
            s,
            rear,
            red,
            [
              [0.384, y - 0.047],
              [0.552, y + 0.021],
              [0.78, y + 0.055],
              [0.918, y + 0.021],
              [0.978, y - 0.036],
            ],
            0.014,
            0.068,
          );
        trace(
          s,
          rear,
          signal,
          [
            [0.767, 0.53],
            [0.883, 0.512],
            [0.959, 0.482],
          ],
          0.013,
          0.072,
        );
        for (let i = 0; i < 4; i++)
          b(
            trim,
            s * (0.191 + i * 0.22),
            0.217,
            2.19,
            0.039,
            0.336,
            0.469,
            0.019,
          ).rotation.x = -0.16;
        trace(
          s,
          rear,
          accent,
          [
            [0, 0.087],
            [0.473, 0.087],
            [0.796, 0.12],
            [1.03, 0.306],
          ],
          0.013,
          0.197,
        );
      } else {
        // Sculpted split grille and swept projector housings of the Marlin.
        facet(
          s,
          front,
          black,
          [
            [0.035, 0.17, 0.232],
            [0.123, 0.164, 0.378],
            [0.272, 0.167, 0.448],
            [0.551, 0.169, 0.448],
            [0.672, 0.176, 0.392],
            [0.714, 0.192, 0.253],
          ],
          0.034,
        );
        for (let j = 0; j < 11; j++) {
          const x = 0.13 + j * 0.047;
          const h = 0.177 + Math.sin(j * 0.3) * 0.074;
          b(lip, s * x, 0.185 + h / 2, zAt(x, front) - 0.041, 0.011, h, 0.016);
        }
        for (const y of [0.218, 0.267, 0.316, 0.365])
          trace(
            s,
            front,
            lip,
            [
              [0.13, y],
              [0.368, y],
              [0.622, y],
            ],
            0.006,
            0.048,
          );
        facet(
          s,
          front,
          trim,
          [
            [0.744, 0.196, 0.227],
            [0.812, 0.205, 0.366],
            [0.881, 0.246, 0.427],
            [0.938, 0.278, 0.304],
          ],
          0.019,
        );
        const lamp = loft(
          [
            [0.494, 0.51, -2.316, 0.004],
            [0.664, 0.541, -2.279, 0.066],
            [0.855, 0.572, -2.227, 0.083],
            [0.938, 0.627, -2.134, 0.052],
            [0.964, 0.697, -2.029, 0.004],
          ],
          5,
        );
        surface(
          body,
          black,
          lamp.map(([x, y, z, r]) => [
            [s * x, y - r * 0.61, z],
            [s * x, y, z - 0.016],
            [s * x, y + r * 0.77, z + 0.044],
            [s * x, y + r, z + 0.093],
          ]),
        );
        for (const x of [0.718, 0.826]) {
          const z = x < 0.8 ? -2.29 : -2.259,
            y = x < 0.8 ? 0.557 : 0.58;
          tube(chrome, [s * x, y, z + 0.052], [s * x, y, z], 0.04, 16);
          tube(led, [s * x, y, z], [s * x, y, z - 0.004], 0.024, 16);
        }
        line(
          led,
          lamp.map(([x, y, z, r]) => [s * x, y - r * 0.565, z - 0.008]),
          0.011,
        );
        line(
          signal,
          [
            [s * 0.879, 0.548, -2.23],
            [s * 0.938, 0.598, -2.156],
            [s * 0.966, 0.67, -2.076],
          ],
          0.012,
        );
        facet(
          s,
          rear,
          trim,
          [
            [0.291, 0.767, 0.774],
            [0.535, 0.692, 0.796],
            [0.812, 0.685, 0.815],
            [0.965, 0.764, 0.821],
            [0.981, 0.799, 0.806],
          ],
          0.027,
        );
        trace(
          s,
          rear,
          red,
          [
            [0.327, 0.752],
            [0.543, 0.706],
            [0.804, 0.705],
            [0.949, 0.768],
          ],
          0.012,
          0.043,
        );
        for (let j = 0; j < 3; j++) {
          const x = 0.579 + j * 0.101;
          trace(
            s,
            rear,
            red,
            [
              [x, 0.727],
              [x + 0.032, 0.75],
              [x + 0.055, 0.792],
            ],
            0.015,
            0.047,
          );
        }
        trace(
          s,
          rear,
          signal,
          [
            [0.704, 0.656],
            [0.829, 0.67],
            [0.941, 0.709],
          ],
          0.012,
          0.049,
        );
        facet(
          s,
          rear,
          trim,
          [
            [0, 0.128, 0.401],
            [0.321, 0.128, 0.425],
            [0.639, 0.148, 0.47],
            [0.861, 0.176, 0.419],
            [0.938, 0.219, 0.311],
          ],
          0.023,
        );
        for (let i = 0; i < 3; i++)
          b(
            lip,
            s * (0.067 + i * 0.141),
            0.19,
            2.204,
            0.024,
            0.169,
            0.246,
            0.011,
          ).rotation.x = -0.22;
        line(
          enamel,
          [
            [0, 1.007, 2.212],
            [s * 0.445, 1.005, 2.187],
            [s * 0.733, 0.975, 2.157],
            [s * 0.898, 0.917, 2.103],
          ],
          0.022,
        );
      }
      const [x, y, z] = optics.pipe;
      for (const [m, r, d] of [
        [chrome, truck ? 0.063 : 0.099, 0.011],
        [black, truck ? 0.051 : 0.082, 0.019],
      ]) {
        const exhaust = tube(
          m,
          [s * x, y, z - (hyper ? 0.289 : 0.175)],
          [s * x, y, z - 0.054 + d],
          r,
          28,
        );
        exhaust.scale.x = hyper || truck ? 1 : 1.34;
      }
    }
    if (extras === 1)
      for (const end of [front, rear]) {
        const z = end + Math.sign(end) * (truck ? 0.195 : 0.102),
          x = s * 0.386,
          y = base + 0.124;
        tube(black, [x, y, end - 0.15 * Math.sign(end)], [x, y, z], 0.026);
        part(body, new T.TorusGeometry(0.053, 0.014, 6, 18), brass, x, y, z);
      }
    if (extras === 2)
      for (const x of [0.142, 0.377]) {
        const y = truck ? 0.798 : hyper ? 0.303 : 0.392;
        tube(
          trim,
          [s * x, y, front + 0.056],
          [s * x, y, front - 0.152],
          0.104,
          20,
        );
        tube(
          led,
          [s * x, y, front - 0.152],
          [s * x, y, front - 0.161],
          0.082,
          20,
        );
      }
    if (extras === 4) {
      for (const z of [-0.75, 0.75])
        b(
          lip,
          s * 1.039,
          base + 0.085,
          z,
          0.043,
          0.169,
          0.411,
          0.018,
        ).rotation.x = z * 0.33;
      b(brass, s * 1.04, base + 0.009, 0, 0.045, 0.046, 1.913, 0.015);
    }
    if (extras === 5) {
      const y = base + 0.108;
      b(trim, s * 0.651, y, front - 0.008, 0.377, 0.137, 0.179, 0.04);
      for (let q = -1; q <= 1; q++)
        b(
          led,
          s * 0.651 + q * 0.106,
          y,
          front - 0.102,
          0.083,
          0.072,
          0.017,
          0.008,
        );
    }
    if (extras === 3)
      for (let i = 0; i < 3; i++) {
        b(
          lip,
          s * (0.977 + i * 0.021),
          base + 0.08 + i * 0.072,
          front + 0.316,
          0.225,
          0.028,
          0.462,
          0.012,
        ).rotation.x = -0.165;
      }
  }
  if (truck) {
    b(roof, 0, 1.759, 0.069, 1.681, 0.088, 1.412, 0.044);
    b(trim, 0, 1.828, -0.594, 1.311, 0.132, 0.153, 0.044);
    b(black, 0, 1.175, 1.567, 1.796, 0.075, 1.528, 0.018);
    b(enamel, 0, 1.197, 2.363, 1.786, 0.098, 0.149, 0.032);
    b(trim, 0, 1.041, 2.442, 0.384, 0.084, 0.036, 0.014);
    b(red, 0, 1.687, 0.789, 0.398, 0.036, 0.051, 0.016);
    tube(lip, [-0.806, 1.69, 0.9], [0.806, 1.69, 0.9], 0.056);
    for (let j = -5; j <= 5; j++)
      b(trim, j * 0.14, 1.211, 1.57, 0.048, 0.037, 1.375, 0.012);
    tube(tyre, [0, 1.207, 1.586], [0, 1.442, 1.586], 0.437, 40);
    tube(rim, [0, 1.438, 1.586], [0, 1.448, 1.586], 0.243, 32);
    tube(black, [0, 1.447, 1.586], [0, 1.452, 1.586], 0.193, 32);
    for (let i = 0; i < 32; i++) {
      const a = (i * TAU) / 32;
      b(
        tyre,
        0.417 * Math.cos(a),
        1.333,
        1.586 + 0.417 * Math.sin(a),
        0.075,
        0.225,
        0.048,
      ).rotation.y = -a;
    }
    for (const z of [-2.522, 2.436]) {
      b(trim, 0, 0.493, z, 1.959, 0.211, 0.157, 0.036);
      b(disc, 0, 0.391, z + Math.sign(z) * 0.067, 0.859, 0.209, 0.086, 0.031);
      for (let j = -2; j <= 2; j++)
        b(
          black,
          0.123 * j,
          0.379,
          z + Math.sign(z) * 0.114,
          0.067,
          0.087,
          0.019,
          0.007,
        );
    }
  } else {
    for (const end of [front, rear]) {
      const spoiler = Array.from({ length: 37 }, (_, i) => {
        const x = (i - 18) * 0.056,
          t = x * x,
          sign = Math.sign(end);
        const z =
          end +
          sign *
            (0.072 -
              t * ((hyper || index === 2) && end < 0 ? 0.269 : 0.175) -
              0.209 * t ** 6);
        const y = base - 0.031 + t ** 3 * 0.046;
        return [
          [x, y, z - sign * 0.325],
          [x, y, z],
          [x, y + 0.013, z + sign * 0.008],
          [x, y + 0.045, z],
          [x, y + 0.056, z - sign * 0.281],
        ];
      });
      surface(body, lip, spoiler, true);
    }
    if (hyper) {
      for (let i = 0; i < 8; i++)
        b(
          lip,
          0,
          0.833 - i * 0.012,
          1.18 + i * 0.117,
          0.846,
          0.038,
          0.087,
          0.016,
        ).rotation.x = 0.196;
      b(black, 0, 0.263, 2.251, 1.584, 0.261, 0.141, 0.049);
    }
  }
  // A blade with camber, swept tips and curved supports.
  if (!design && (aero || hyper)) {
    const wing = aero >= 2 || (!aero && hyper);
    const deck = truck ? 1.246 : hyper ? 0.827 : 1.006;
    const y = deck + (wing ? (hyper ? 0.363 : 0.265) : 0.021),
      z = rear - 0.148;
    if (wing)
      for (const s of sides) {
        line(
          lip,
          [
            [s * 0.633, deck - 0.165, z + 0.03],
            [s * 0.587, y - 0.209, z - 0.055],
            [s * 0.547, y, z],
          ],
          0.043,
        );
        b(
          trim,
          s * 1.04,
          y + 0.011,
          z,
          0.038,
          aero === 3 ? 0.245 : 0.141,
          0.396,
          0.017,
        ).rotation.x = -0.1;
      }
    for (let j = 0; j < (aero === 3 ? 2 : 1); j++) {
      const blade = Array.from({ length: 21 }, (_, i) => {
        const x = (i - 10) * (wing ? 0.105 : 0.088),
          h = y + 0.043 * x * x + 0.105 * j,
          l = z - 0.113 * x * x;
        return [
          [x, h, l - 0.156],
          [x, h + 0.022, l - 0.112],
          [x, h + 0.039, l + 0.145],
          [x, h + 0.009, l + 0.158],
          [x, h - 0.017, l - 0.092],
          [x, h, l - 0.156],
        ];
      });
      surface(body, lip, blade, true);
    }
  }
  // Recessed racing plaques sit above the rear valance, clear of the tips.
  const raceCar = index === 2 || hyper;
  const width = raceCar ? 0.32 : 0.462;
  const px = raceCar ? -0.538 : 0,
    py = [
      0.537, 0.724, 0.481, 0.468, 0.831, 0.476, 0.662, 0.586, 0.321, 0.483,
      0.711, 0.548,
    ][index];
  const plane = zAt(px, rear) + (raceCar ? 0.088 : 0.037);
  b(lip, px, py, plane - 0.038, width + 0.053, 0.148, 0.102, 0.021);
  b(chrome, px, py, plane + 0.014, width, 0.119, 0.006);
  b(black, px, py, plane + 0.019, width - 0.012, 0.106, 0.006);
  for (let j = 0; j < 3; j++)
    b(
      j === 2 ? chrome : brass,
      px - 0.102 + 0.026 * j,
      py,
      plane + 0.026,
      0.018,
      0.071,
      0.008,
    ).rotation.z = -0.32;
  // Two stamped numbers in a compact seven-segment face.
  const number = [
    "07",
    "24",
    "38",
    "46",
    "55",
    "91",
    "68",
    "32",
    "86",
    "17",
    "63",
    "99",
  ][index];
  const glyph = [
    "abcdef",
    "bc",
    "abdeg",
    "abcdg",
    "bcfg",
    "acdfg",
    "acdefg",
    "abc",
    "abcdefg",
    "abcdfg",
  ];
  for (let i = 0; i < 2; i++) {
    const x = px + 0.004 + i * 0.072;
    for (const k of glyph[number[i]]) {
      const j = "abcdefg".indexOf(k),
        bar = j === 0 || j === 3 || j === 6;
      const dx = [0, 1, 1, 0, -1, -1, 0][j] * 0.022,
        dy = [2, 1, -1, -2, -1, 1, 0][j] * 0.018;
      b(
        led,
        x + dx + dy * 0.12,
        py + dy,
        plane + 0.026,
        bar ? 0.05 : 0.012,
        bar ? 0.011 : 0.036,
        0.005,
      );
    }
  }
  const stopY = spec.at(-1)[2] - 0.055;
  b(lip, 0, stopY, rear + 0.015, 0.352, 0.044, 0.042, 0.008);
  for (let j = -5; j <= 5; j++)
    b(red, j * 0.029, stopY, rear + 0.04, 0.025, 0.017, 0.008);
  return optics;
}
