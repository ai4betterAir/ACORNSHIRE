import * as T from "three";
import { surface, loft, mirror, part } from "./gp-parts.js";

// Body stations [lengthwise position, half width, deck height, shoulder height].
// The axle coordinates also drive the arch openings and suspension assemblies.
import { masters, mastersDetails } from "./gp-masters.js";
export const designs = {
  ...masters,
  1: {
    base: 0.176,
    track: 0.939,
    radius: 0.35,
    axles: [-1.276, 1.244],
    flare: [1.07, 1.074],
    body: [
      [-2.084, 0.914, 0.667, 0.673],
      [-1.981, 0.981, 0.727, 0.759],
      [-1.674, 1.035, 0.824, 0.893],
      [-1.282, 1.048, 0.889, 0.955],
      [-1.04, 1.022, 0.934, 0.933],
      [-0.86, 0.97, 0.948, 0.927],
      [-0.476, 0.942, 0.923, 0.918],
      [0.451, 0.951, 0.921, 0.939],
      [0.896, 1.006, 0.953, 0.965],
      [1.244, 1.058, 0.985, 0.996],
      [1.645, 1.039, 1.013, 0.98],
      [1.973, 0.967, 1.061, 0.951],
    ],
    optics: {
      head: [0.734, 0.663, -2.062, 0.91, 0.29],
      tail: [0.807, 0.976, 1.941, 0.46, 0.94],
      pipe: [0.099, 0.304, 2.09, 0.49, 0.46],
    },
  },
  2: {
    base: 0.112,
    track: 0.988,
    radius: 0.366,
    axles: [-1.414, 1.395],
    flare: [1.116, 1.127],
    body: [
      [-2.438, 0.652, 0.298, 0.357],
      [-2.297, 0.922, 0.397, 0.514],
      [-2.019, 1.055, 0.518, 0.728],
      [-1.691, 1.081, 0.561, 0.846],
      [-1.413, 1.074, 0.573, 0.896],
      [-1.104, 1.027, 0.58, 0.839],
      [-0.633, 0.942, 0.618, 0.714],
      [0.125, 0.931, 0.622, 0.658],
      [0.57, 0.968, 0.664, 0.708],
      [1.052, 1.058, 0.705, 0.852],
      [1.398, 1.107, 0.734, 0.961],
      [1.82, 1.103, 0.73, 0.919],
      [2.249, 1.05, 0.755, 0.846],
      [2.423, 0.954, 0.786, 0.782],
    ],
    optics: {
      head: [0.71, 0.515, -2.265, 0.823, 0.271],
      tail: [0.552, 0.67, 2.453, 1.35, 0.329],
      pipe: [0.11, 0.483, 2.556, 0.51, 0.46],
    },
  },
  3: {
    base: 0.143,
    track: 0.947,
    radius: 0.354,
    axles: [-1.359, 1.324],
    flare: [1.075, 1.09],
    body: [
      [-2.224, 0.821, 0.535, 0.535],
      [-2.117, 0.953, 0.592, 0.636],
      [-1.867, 1.012, 0.676, 0.786],
      [-1.407, 1.048, 0.738, 0.89],
      [-1.06, 1.007, 0.782, 0.838],
      [-0.868, 0.975, 0.802, 0.807],
      [-0.571, 0.966, 0.801, 0.802],
      [0.151, 0.946, 0.817, 0.831],
      [0.688, 0.992, 0.855, 0.889],
      [0.888, 1.026, 0.868, 0.92],
      [1.323, 1.066, 0.87, 0.961],
      [1.74, 1.034, 0.849, 0.899],
      [2.021, 0.985, 0.851, 0.854],
      [2.172, 0.896, 0.875, 0.811],
    ],
    optics: {
      head: [0.772, 0.561, -2.207, 0.984, 0.281],
      tail: [0.674, 0.688, 2.189, 0.818, 0.331],
      pipe: [0.708, 0.267, 2.249, 0.611, 0.45],
    },
  },
};
const sides = [-1, 1];
function greenhouse({
  body,
  glass,
  lip,
  trim,
  enamel,
  line,
  index,
  b,
  black,
  kit,
}) {
  const rally = index === 1;
  const sections = loft(
    rally
      ? [
          [-1.076, 0.834, 0.87, 0.925, 0.741],
          [-0.813, 0.872, 0.865, 1.073, 0.749],
          [-0.333, 0.879, 0.875, 1.406, 0.727],
          [-0.114, 0.879, 0.876, 1.487, 0.728],
          [0.532, 0.875, 0.88, 1.521, 0.729],
          [1.16, 0.88, 0.913, 1.51, 0.736],
          [1.491, 0.885, 0.92, 1.469, 0.756],
          [1.701, 0.873, 0.94, 1.316, 0.785],
          [1.879, 0.837, 0.95, 1.026, 0.779],
        ]
      : [
          [-1.36, 0.37, 0.51, 0.586, 0.23],
          [-1.085, 0.572, 0.538, 0.755, 0.406],
          [-0.677, 0.699, 0.547, 0.987, 0.484],
          [-0.222, 0.748, 0.55, 1.137, 0.501],
          [0.193, 0.716, 0.565, 1.154, 0.482],
          [0.635, 0.64, 0.6, 1.077, 0.446],
          [1.17, 0.479, 0.623, 0.884, 0.353],
          [1.854, 0.302, 0.656, 0.725, 0.213],
        ],
    6,
  );
  const rows = sections.map(([z, w, y, h, r]) => {
    const bow = z < -0.23 ? 0.226 : z > 0.678 ? -0.113 : 0;
    return mirror(
      [
        [0, h],
        [r * 0.45, h - 0.009],
        [r * 0.805, h - 0.028],
        [r, h - 0.061],
        [r + 0.039, h - 0.108],
        [w - 0.054, y + (h - y) * 0.466],
        [w, y],
      ].map(([x, v]) => [x, v, z + bow * x * x]),
    );
  });
  const start = rally ? 15 : 19,
    end = rally ? 36 : 30;
  surface(body, glass, rows.slice(0, start + 1));
  surface(body, glass, rows.slice(end));
  surface(
    body,
    lip,
    rows.slice(start, end + 1).map((row) => row.slice(3, -3)),
  );
  for (const s of sides) {
    const side = rows.map((row) =>
      s === 1 ? row.slice(-4) : row.slice(0, 4).reverse(),
    );
    surface(body, glass, side.slice(start, end + 1));
    line(
      lip,
      side.slice(start, end + 1).map((r) => r[0]),
      0.021,
    );
    line(
      trim,
      [side[2][3], side[7][2], side[11][1], side[start][0]],
      rally ? 0.036 : 0.019,
    );
    surface(
      body,
      enamel,
      side
        .slice(end)
        .map((row) =>
          row.map(([x, y, z]) => [x + s * 0.008, y + 0.008, z + 0.006]),
        ),
    );
    if (rally) {
      line(trim, side[25], 0.042);
      line(enamel, side[34], 0.045);
      surface(
        body,
        enamel,
        side
          .slice(34, end + 1)
          .map((row) => row.map(([x, y, z]) => [x + s * 0.007, y + 0.004, z])),
      );
    } else {
      const spine = loft([
        [0.44, 0.453, 1.044, 0.038],
        [0.792, 0.512, 0.973, 0.121],
        [1.16, 0.526, 0.894, 0.154],
        [1.491, 0.621, 0.844, 0.117],
        [1.81, 0.743, 0.821, 0.031],
      ]);
      surface(
        body,
        enamel,
        spine.map(([z, x, h, w]) => [
          [s * (x - w), 0.676, z],
          [s * (x - 0.42 * w), h - 0.012, z],
          [s * x, h, z],
          [s * (x + w), h - 0.029, z],
          [s * (x + 1.23 * w), 0.689, z],
        ]),
      );
    }
  }
  const c = rally ? 0.11 : 0.196,
    y = rally ? 1.512 : 1.15;
  if (!rally || kit[6] !== 1) {
    const shell = loft(
      [
        [-0.291, 0.19, 0.042],
        [-0.244, 0.218, 0.083],
        [-0.186, 0.225, 0.096],
        [0.142, 0.172, 0.043],
        [0.291, 0.084, 0.002],
      ],
      5,
    ).map(([z, w, h]) =>
      mirror([
        [0, y + h, z + c],
        [w * 0.862, y + h - 0.01, z + c],
        [w, y + h * 0.39, z + c],
        [w, y - 0.037, z + c],
      ]),
    );
    surface(body, rally && kit[6] === 2 ? enamel : lip, shell, true);
    b(black, 0, y + 0.024, c - 0.3, 0.348, 0.059, 0.022, 0.011);
  }
}
// Use a transparent, bowed windscreen. Seats and rollover hoops stay visible
// from both ends of the car, including the chase camera in a split race.
function cockpit({
  body,
  b,
  line,
  tube,
  mat,
  kit,
  black,
  trim,
  lip,
  enamel,
  chrome,
}) {
  const tan = mat([0xb56d37, 0x3a302d, 0xdad1bc][kit[6] || 0], 0.61, 0.033);
  const piping = mat([0xe1ac6a, 0xbba698, 0xa4693f][kit[6] || 0], 0.44, 0.12);
  const mesh = mat(0x548190, 0.091, 0.18);
  Object.assign(mesh, { transparent: true, opacity: 0.252, depthWrite: false });
  const glassRows = Array.from({ length: 21 }, (_, j) => {
    const f = (j - 10) / 10;
    return [
      [f * 0.852, 0.792, -0.872 + 0.154 * f * f],
      [f * 0.801, 1.02 - 0.027 * f * f, -0.626 + 0.089 * f * f],
      [f * 0.745, 1.247 - 0.048 * f * f, -0.375 + 0.064 * f * f],
    ];
  });
  surface(body, mesh, glassRows);
  line(
    lip,
    glassRows.map((row) => row[2]),
    0.023,
    24,
  );
  line(
    trim,
    glassRows.map((row) => row[0]),
    0.034,
    24,
  );
  b(black, 0, 0.662, -0.663, 1.556, 0.252, 0.359, 0.105);
  b(trim, 0, 0.583, 0.012, 0.185, 0.216, 1.3, 0.071);
  b(black, 0, 0.503, 0.671, 1.608, 0.634, 0.212, 0.094);
  for (const s of sides) {
    line(trim, glassRows[s < 0 ? 0 : 20], 0.028);
    const x = s * 0.406;
    b(black, x, 0.436, 0.018, 0.651, 0.13, 0.904, 0.062);
    b(tan, x, 0.574, 0.103, 0.574, 0.153, 0.622, 0.072);
    b(tan, x, 0.807, 0.371, 0.568, 0.597, 0.186, 0.092).rotation.x = 0.178;
    b(tan, x, 1.119, 0.434, 0.334, 0.277, 0.191, 0.084).rotation.x = 0.121;
    for (const e of sides) {
      line(
        tan,
        [
          [x + e * 0.252, 0.621, 0.192],
          [x + e * 0.244, 0.817, 0.223],
          [x + e * 0.223, 1.013, 0.292],
          [x + e * 0.115, 1.082, 0.359],
        ],
        0.055,
      );
      line(
        piping,
        [
          [x + e * 0.195, 0.603, 0.215],
          [x + e * 0.19, 0.812, 0.236],
          [x + e * 0.178, 1.013, 0.288],
          [x + e * 0.135, 1.064, 0.321],
        ],
        0.006,
      );
      for (let j = 0; j < 5; j++) {
        const a = 0.73 + j * 0.064;
        tube(
          piping,
          [x - 0.149 * e, a - 0.057, 0.27 + (a - 0.86) * 0.178],
          [x + 0.149 * e, a + 0.057, 0.27 + (a - 0.746) * 0.178],
          0.0032,
          5,
        );
      }
    }
    const hoop = Array.from({ length: 17 }, (_, j) => [
      x + 0.226 * Math.cos((j * Math.PI) / 16),
      0.976 + 0.363 * Math.sin((j * Math.PI) / 16),
      0.676,
    ]);
    line(
      chrome,
      [[x + 0.226, 0.749, 0.676], ...hoop, [x - 0.226, 0.749, 0.676]],
      0.04,
      28,
    );
    const pods = loft(
      [
        [0.654, 0.234, 1.073],
        [0.737, 0.269, 1.112],
        [0.938, 0.287, 1.043],
        [1.235, 0.244, 0.962],
        [1.588, 0.166, 0.869],
        [1.699, 0.109, 0.826],
      ],
      6,
    );
    surface(
      body,
      enamel,
      pods.map(([z, w, h]) =>
        mirror([
          [0, h, z],
          [w * 0.461, h - 0.028, z],
          [w * 0.843, h - 0.088, z],
          [w, 0.768, z],
        ]).map(([dx, y, z]) => [x + dx, y, z]),
      ),
      true,
    );
  }
  const wheel = part(
    body,
    new T.TorusGeometry(0.163, 0.019, 7, 32),
    lip,
    0.401,
    0.871,
    -0.345,
  );
  wheel.rotation.x = -0.287;
  tube(trim, [0.401, 0.817, -0.605], [0.401, 0.871, -0.345], 0.05);
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    tube(
      chrome,
      [0.401, 0.871, -0.345],
      [
        0.401 + 0.16 * Math.cos(a),
        0.871 + 0.152 * Math.sin(a),
        -0.345 - 0.048 * Math.sin(a),
      ],
      0.011,
    );
  }
}
function aeroKit({ index, kit, body, rear, lip, trim, enamel, line, b }) {
  const mode = kit[2],
    hatch = index === 1,
    gt = index === 2;
  if (index === 3 && !mode) return;
  const wing = mode !== 1;
  const y = wing
    ? (hatch ? 1.569 : gt ? 1.061 : 1.095) + (mode === 2 ? 0.06 : 0)
    : hatch
      ? 1.058
      : gt
        ? 0.787
        : 0.875;
  const z = rear - (hatch && wing ? 0.188 : 0.139);
  if (wing)
    for (const s of sides) {
      line(
        lip,
        hatch
          ? [
              [s * 0.488, 1.339, 1.391],
              [s * 0.506, 1.505, 1.551],
              [s * 0.521, y + 0.026, z],
            ]
          : [
              [s * 0.613, 0.689, z - 0.076],
              [s * 0.551, y - 0.121, z - 0.012],
              [s * 0.518, y + 0.021, z],
            ],
        0.035,
      );
      if (!gt || mode)
        b(
          trim,
          s * 0.997,
          y + 0.029,
          z,
          0.039,
          mode === 3 ? 0.228 : 0.155,
          0.418,
          0.019,
        ).rotation.x = -0.137;
    }
  for (let j = 0; j < (mode === 3 ? 2 : 1); j++) {
    const rows = Array.from({ length: 29 }, (_, i) => {
      const x = ((i - 14) * (wing ? 1 : 0.871)) / 14,
        h = y + 0.109 * j + (gt ? -0.054 * x ** 4 : 0.024 * x * x),
        d = z - 0.101 * x * x;
      return [
        [x, h, d - 0.171],
        [x, h + 0.025, d - 0.119],
        [x, h + 0.048, d + 0.102],
        [x, h + 0.044, d + 0.147],
        [x, h + 0.016, d + 0.151],
        [x, h - 0.009, d - 0.124],
        [x, h, d - 0.171],
      ];
    });
    surface(body, gt && !mode ? enamel : lip, rows, true);
  }
}
export function buildDetails(ctx) {
  if (masters[ctx.index]) return mastersDetails(ctx);
  const {
    index,
    kit,
    body,
    trim,
    black,
    chrome,
    enamel,
    glass,
    lip,
    lamps,
    mat,
    b,
    tube,
    line,
    base,
  } = ctx;
  const hatch = index === 1,
    gt = index === 2;
  const accent = mat(
    hatch
      ? 0xf1f8ff
      : gt
        ? [0xffc223, 0xe0ebfd, 0xf25a22][kit[6] || 0]
        : 0xc49768,
    0.259,
    0.47,
  );
  const data = { ...ctx, accent };
  if (index === 3) cockpit(data);
  else greenhouse(data);
  aeroKit(data);
  for (const s of sides) {
    const signal = lamps[Number(s > 0)];
    const y = hatch ? 1.061 : gt ? 0.934 : 0.945,
      z = hatch ? -0.564 : gt ? -0.702 : -0.596;
    const x = gt ? 0.936 : 1.063;
    tube(
      lip,
      [s * (gt ? 0.812 : 0.836), gt ? 0.702 : y - 0.119, z + 0.07],
      [s * x, y, z],
      gt ? 0.022 : 0.033,
    );
    b(hatch || gt ? lip : enamel, s * x, y, z, 0.231, 0.114, 0.168, 0.057);
    b(glass, s * x, y, z + 0.084, 0.188, 0.077, 0.012, 0.006);
    b(signal, s * x, y - 0.014, z - 0.084, 0.153, 0.014, 0.009);
    const skirt = loft([
      [-0.995, 0.998, 0.022],
      [-0.782, 1.036, 0.003],
      [-0.03, 1.006, 0.011],
      [0.611, 1.02, 0.015],
      [0.972, 1.071, 0.098],
    ]);
    surface(
      body,
      lip,
      skirt.map(([z, w, h]) => [
        [s * (w - 0.147), base + 0.088 + h, z],
        [s * w, base + 0.044 + h, z],
        [s * w, base - 0.012 + h, z],
        [s * (w - 0.109), base - 0.01, z],
      ]),
    );
    line(
      hatch ? trim : accent,
      skirt.map(([z, w, h]) => [s * w, base + 0.021 + h, z]),
      gt ? 0.008 : 0.013,
    );
    if (hatch) kestrel(data, s, signal);
    else if (gt) skyrill(data, s, signal);
    else solara(data, s, signal);
  }
}
function kestrel(
  {
    body,
    b,
    tube,
    line,
    facet,
    trace,
    front,
    rear,
    zAt,
    kit,
    trim,
    lip,
    black,
    chrome,
    led,
    red,
    enamel,
    accent,
    axles,
  },
  s,
  signal,
) {
  facet(
    s,
    front,
    black,
    [
      [0, 0.186, 0.509],
      [0.349, 0.187, 0.502],
      [0.508, 0.197, 0.389],
      [0.573, 0.242, 0.269],
    ],
    0.032,
  );
  // Hexagonal wire grille follows the curve of the front fascia.
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 8; i++) {
      const x = (i + 0.52 * (j % 2)) * 0.068,
        y = 0.223 + j * 0.077;
      if (x > 0.462 - j * 0.032 || (!i && s < 0 && !(j % 2))) continue;
      const cell = part(
        body,
        new T.TorusGeometry(0.038, 0.0035, 3, 6),
        lip,
        x * s,
        y,
        zAt(x, front) - 0.04,
      );
      cell.rotation.z = Math.PI / 6;
    }
  facet(
    s,
    front,
    trim,
    [
      [0.558, 0.34, 0.384],
      [0.65, 0.218, 0.512],
      [0.828, 0.216, 0.519],
      [0.904, 0.291, 0.442],
    ],
    0.029,
  );
  const f = zAt(0.732, front);
  for (const [m, r, d] of [
    [lip, 0.136, 0.052],
    [chrome, 0.113, 0.063],
    [led, 0.091, 0.069],
  ]) {
    tube(m, [s * 0.732, 0.373, f - 0.018], [s * 0.732, 0.373, f - d], r, 24);
  }
  for (let i = -2; i <= 2; i++)
    b(chrome, s * 0.732 + i * 0.032, 0.373, f - 0.07, 0.008, 0.149, 0.006);
  facet(
    s,
    front,
    black,
    [
      [0.38, 0.589, 0.594],
      [0.508, 0.577, 0.642],
      [0.787, 0.592, 0.689],
      [0.905, 0.668, 0.703],
    ],
    0.034,
  );
  trace(
    s,
    front,
    led,
    [
      [0.414, 0.592],
      [0.622, 0.609],
      [0.766, 0.623],
      [0.843, 0.676],
    ],
    0.014,
    0.055,
  );
  trace(
    s,
    front,
    signal,
    [
      [0.772, 0.611],
      [0.815, 0.621],
      [0.886, 0.684],
    ],
    0.012,
    0.056,
  );
  for (const z of axles) {
    b(
      black,
      s * 0.948,
      0.235,
      z + 0.466,
      0.291,
      0.326,
      0.042,
      0.02,
    ).rotation.x = -0.081;
  }
  if (!kit[1])
    surface(
      body,
      accent,
      loft(
        [
          [0.853, 1.035, 0.631, 0.665],
          [1.029, 1.062, 0.831, 0.889],
          [1.239, 1.073, 0.907, 0.954],
          [1.462, 1.069, 0.859, 0.906],
          [1.609, 1.055, 0.768, 0.781],
        ],
        6,
      ).map(([z, x, y, h]) => [
        [s * x, y, z],
        [s * (x - 0.012), h, z],
      ]),
    );
  for (const y of [0.451, 0.622])
    b(black, s * 0.944, y, -0.626, 0.049, 0.102, 0.257, 0.018).rotation.x =
      -0.21;
  b(lip, s * 0.941, 0.834, 0.487, 0.036, 0.044, 0.187, 0.016);
  const tower = [
    [s * 0.715, 1.413, 1.523],
    [s * 0.798, 1.178, 1.776],
    [s * 0.855, 1.009, 1.884],
    [s * 0.789, 0.879, 1.94],
    [s * 0.805, 0.661, 1.94],
  ];
  line(black, tower, 0.071);
  line(
    red,
    tower.map(([x, y, z]) => [x + s * 0.021, y, z + 0.064]),
    0.028,
  );
  line(
    signal,
    [
      [s * 0.759, 0.623, 1.937],
      [s * 0.821, 0.623, 1.937],
    ],
    0.018,
  );
  facet(
    s,
    rear,
    lip,
    [
      [0, 0.169, 0.49],
      [0.443, 0.17, 0.483],
      [0.619, 0.174, 0.411],
      [0.88, 0.221, 0.377],
      [0.94, 0.239, 0.257],
    ],
    0.038,
  );
  trace(
    s,
    rear,
    chrome,
    [
      [0, 0.472],
      [0.476, 0.456],
      [0.669, 0.337],
      [0.869, 0.327],
    ],
    0.011,
    0.06,
  );
  for (const x of [0.293, 0.434, 0.569])
    b(trim, s * x, 0.23, 2.012, 0.03, 0.174, 0.179, 0.009).rotation.x = -0.27;
  if (s === 1) {
    line(
      trim,
      [
        [-0.063, 1.112, 1.854],
        [0.09, 1.132, 1.855],
        [0.508, 1.124, 1.847],
      ],
      0.016,
    );
    tube(black, [-0.064, 1.103, 1.83], [-0.064, 1.103, 1.879], 0.033);
  }
  exhaust(body, 0.094 * s, 0.311, 2.067, 0.076, 1, chrome, black);
}
function skyrill(
  {
    body,
    rows,
    b,
    line,
    facet,
    trace,
    front,
    rear,
    chrome,
    lip,
    black,
    trim,
    led,
    red,
    enamel,
    accent,
  },
  s,
  signal,
) {
  // Follow the actual front shoulder using fractional station and profile
  // coordinates, so the three light strips sit just above the recessed lens.
  function onWing(t, u, offset) {
    const a = Math.floor(t),
      k = Math.floor(u),
      fraction = u - k;
    const coord = (i, j) => rows[i][16 + j];
    const at = (i) =>
      coord(i, k).map((v, j) => v + (coord(i, k + 1)[j] - v) * fraction);
    const start = at(a),
      end = at(a + 1);
    const [x, y, z] = start.map((v, j) => v + (end[j] - v) * (t - a));
    return [s * x, y + offset, z - offset * 0.55];
  }
  const lens = loft(
    [
      [3, 4.66, 4.68],
      [5, 4.231, 6.301],
      [9, 4.457, 7.331],
      [12, 4.942, 7.293],
      [15, 5.461, 6.91],
      [17, 6.313, 6.341],
    ],
    3,
  );
  surface(
    body,
    black,
    lens.map(([t, u, v]) =>
      Array.from({ length: 9 }, (_, i) =>
        onWing(t, u + ((v - u) * i) / 8, 0.01),
      ),
    ),
  );
  for (let j = 0; j < 3; j++)
    line(
      led,
      Array.from({ length: 9 }, (_, i) =>
        onWing(6 + j * 2.2 + i * 0.561, 4.58 + j * 0.545 + i * 0.095, 0.022),
      ),
      0.014,
    );
  line(
    signal,
    [onWing(10, 7.2, 0.021), onWing(12, 7.1, 0.021), onWing(14, 6.921, 0.021)],
    0.009,
  );
  facet(
    s,
    front,
    black,
    [
      [0, 0.119, 0.267],
      [0.359, 0.112, 0.286],
      [0.57, 0.115, 0.32],
      [0.648, 0.171, 0.285],
    ],
    0.04,
  );
  surface(
    body,
    black,
    loft(
      [
        [0.54, 0.126, 0.257, -2.447],
        [0.756, 0.119, 0.332, -2.363],
        [0.926, 0.163, 0.308, -2.224],
        [1.034, 0.227, 0.234, -2.049],
      ],
      5,
    ).map(([x, y, h, z]) => [
      [s * x, y, z],
      [s * x, h, z + 0.042],
    ]),
  );
  for (let i = 0; i < 4; i++) {
    const z = -1.642 + i * 0.074;
    b(
      trim,
      s * 0.884,
      0.859 + 0.012 * i,
      z,
      0.168,
      0.019,
      0.041,
      0.008,
    ).rotation.x = -0.147;
  }
  const duct = loft(
    [
      [0.128, 0.935, 0.294, 0.312],
      [0.402, 0.966, 0.252, 0.411],
      [0.678, 1.011, 0.239, 0.608],
      [0.891, 1.066, 0.315, 0.701],
      [0.995, 1.093, 0.446, 0.65],
      [1.018, 1.096, 0.548, 0.579],
    ],
    5,
  );
  surface(
    body,
    black,
    duct.map(([z, x, y, h]) => [
      [s * (x - 0.006), y, z],
      [s * (x + 0.002), h, z],
    ]),
  );
  line(
    enamel,
    duct.map(([z, x, y, h]) => [s * (x + 0.005), h, z]),
    0.018,
  );
  surface(
    body,
    enamel,
    loft(
      [
        [-0.731, 0.942, 0.208, 0.222],
        [-0.051, 0.933, 0.198, 0.267],
        [0.328, 0.957, 0.195, 0.271],
        [0.604, 1.012, 0.192, 0.26],
        [0.89, 1.066, 0.317, 0.362],
      ],
      4,
    ).map(([z, x, y, h]) => [
      [s * (x - 0.099), y, z],
      [s * x, y, z],
      [s * (x + 0.006), h, z],
      [s * (x - 0.091), h + 0.027, z],
    ]),
  );
  facet(
    s,
    rear,
    black,
    [
      [0, 0.113, 0.745],
      [0.605, 0.116, 0.751],
      [0.806, 0.157, 0.742],
      [0.95, 0.262, 0.713],
      [0.992, 0.609, 0.676],
    ],
    0.036,
  );
  trace(
    s,
    rear,
    red,
    [
      [0, 0.588],
      [0.228, 0.651],
      [0.549, 0.669],
      [0.856, 0.682],
      [0.947, 0.706],
    ],
    0.013,
    0.063,
  );
  trace(
    s,
    rear,
    signal,
    [
      [0.742, 0.592],
      [0.909, 0.615],
    ],
    0.013,
    0.062,
  );
  trace(
    s,
    rear,
    lip,
    [
      [0, 0.342],
      [0.451, 0.336],
      [0.731, 0.294],
      [0.915, 0.129],
    ],
    0.026,
    0.129,
  );
  for (const x of [0.212, 0.483, 0.736])
    b(trim, s * x, 0.203, 2.419, 0.037, 0.258, 0.319, 0.015).rotation.x =
      -0.221;
  line(
    accent,
    [
      [s * 0.139, 0.111, -2.513],
      [s * 0.564, 0.109, -2.428],
      [s * 0.848, 0.132, -2.208],
    ],
    0.007,
  );
  exhaust(body, 0.111 * s, 0.481, 2.513, 0.093, 1, chrome, black);
}
function exhaust(body, x, y, z, r, stretch, metal, black) {
  const tube = part(
    body,
    new T.CylinderGeometry(r, r, 0.171, 28, 1, true),
    metal,
    x,
    y,
    z - 0.085,
  );
  tube.rotation.x = Math.PI / 2;
  tube.scale.x = stretch;
  const core = part(
    body,
    new T.CylinderGeometry(r * 0.903, r * 0.91, 0.142, 28),
    black,
    x,
    y,
    z - 0.08,
  );
  core.rotation.x = Math.PI / 2;
  core.scale.x = stretch;
  const rim = part(body, new T.TorusGeometry(r, 0.007, 6, 32), metal, x, y, z);
  rim.scale.x = stretch;
}
function solara(
  {
    body,
    b,
    line,
    facet,
    trace,
    front,
    rear,
    zAt,
    black,
    lip,
    led,
    red,
    enamel,
    accent,
  },
  s,
  signal,
) {
  const eye = loft(
    [
      [0.356, 0.503, -2.218, 0.003],
      [0.554, 0.522, -2.194, 0.049],
      [0.798, 0.557, -2.148, 0.078],
      [0.883, 0.596, -2.11, 0.072],
      [0.948, 0.667, -2.023, 0.003],
    ],
    5,
  );
  surface(
    body,
    black,
    eye.map(([x, y, z, r]) => [
      [s * x, y - r * 0.497, z],
      [s * x, y, z - 0.012],
      [s * x, y + r, z + 0.048],
    ]),
  );
  line(
    led,
    eye.map(([x, y, z, r]) => [s * x, y - r * 0.283, z - 0.014]),
    0.013,
    23,
  );
  line(
    signal,
    [
      [s * 0.794, 0.604, -2.122],
      [s * 0.886, 0.645, -2.082],
    ],
    0.011,
  );
  facet(
    s,
    front,
    black,
    [
      [0, 0.133, 0.309],
      [0.431, 0.141, 0.302],
      [0.597, 0.146, 0.228],
      [0.667, 0.156, 0.171],
    ],
    0.033,
  );
  for (let j = 0; j < 4; j++)
    trace(
      s,
      front,
      lip,
      [
        [0, 0.174 + j * 0.032],
        [0.214, 0.174 + j * 0.032],
        [0.56 - j * 0.037, 0.174 + j * 0.032],
      ],
      0.006,
      0.044,
    );
  facet(
    s,
    front,
    black,
    [
      [0.751, 0.359, 0.392],
      [0.816, 0.208, 0.444],
      [0.884, 0.182, 0.433],
      [0.919, 0.215, 0.299],
    ],
    0.023,
  );
  const scallop = loft([
    [-0.862, 1.031, 0.463, 0.536],
    [-0.784, 1.014, 0.303, 0.649],
    [-0.638, 0.988, 0.246, 0.688],
    [-0.541, 0.974, 0.374, 0.684],
    [-0.464, 0.961, 0.661, 0.682],
  ]);
  surface(
    body,
    lip,
    scallop.map(([z, x, y, h]) => [
      [s * x, y, z],
      [s * x, h, z],
    ]),
  );
  line(
    enamel,
    [
      [s * 0.996, 0.72, -0.808],
      [s * 0.958, 0.704, -0.476],
      [s * 0.944, 0.707, 0.029],
      [s * 0.98, 0.763, 0.703],
    ],
    0.018,
  );
  facet(
    s,
    rear,
    black,
    [
      [0.351, 0.653, 0.666],
      [0.502, 0.591, 0.759],
      [0.721, 0.6, 0.77],
      [0.893, 0.646, 0.742],
      [0.936, 0.701, 0.722],
    ],
    0.031,
  );
  for (const x of [0.556, 0.774]) {
    const lamp = part(
      body,
      new T.TorusGeometry(0.065, 0.011, 7, 32),
      red,
      s * x,
      0.682,
      zAt(x, rear) + 0.061,
    );
    lamp.scale.set(1.441, 0.79, 1);
    lamp.rotation.y = s * 0.169;
  }
  trace(
    s,
    rear,
    signal,
    [
      [0.578, 0.565],
      [0.794, 0.581],
    ],
    0.011,
    0.046,
  );
  facet(
    s,
    rear,
    lip,
    [
      [0, 0.119, 0.387],
      [0.434, 0.121, 0.389],
      [0.729, 0.124, 0.382],
      [0.884, 0.196, 0.306],
      [0.912, 0.23, 0.257],
    ],
    0.036,
  );
  for (const x of [0.171, 0.359])
    b(black, s * x, 0.207, 2.19, 0.038, 0.182, 0.236, 0.012).rotation.x =
      -0.281;
  exhaust(body, 0.702 * s, 0.259, 2.158, 0.069, 1.64, accent, black);
}
