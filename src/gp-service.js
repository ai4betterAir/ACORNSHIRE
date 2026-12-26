import * as T from "three";
import { box, part, batch, rod, V } from "./gp-parts.js";

// One service box beside the timing line. Its components share the bank
// and grade of the track. The timing clock continues while the car is up.
export function pitBox(scene, position, orientation) {
  const bay = new T.Group(),
    tools = new T.Group();
  scene.add(bay);
  bay.add(tools);
  bay.visible = false;
  bay.position.copy(position);
  bay.quaternion.copy(orientation);
  const mat = (color) =>
    new T.MeshStandardMaterial({ color, roughness: 0.39, metalness: 0.34 });
  const graphite = mat(0x1a2430),
    steel = mat(0xbecbd3),
    gold = mat(0xffae18),
    cyan = new T.MeshBasicMaterial({ color: 0x60ffcb });
  const rubber = mat(0x11131b);
  for (const sign of [-1, 1]) {
    box(bay, gold, sign * 1.57, 0.035, 0, 0.095, 0.03, 6.5);
    box(bay, gold, 0, 0.035, sign * 3.22, 3.24, 0.03, 0.105);
    for (let j = 0; j < 7; j++)
      box(
        bay,
        graphite,
        sign * 1.57,
        0.055,
        j * 0.92 - 2.8,
        0.102,
        0.025,
        0.41,
      ).rotation.y = 0.12;
    for (const z of [-1.32, 1.32]) {
      box(tools, graphite, sign * 1.05, 0.087, z, 0.7, 0.16, 0.32, 0.03);
      box(tools, gold, sign * 0.83, 0.2, z, 0.3, 0.36, 0.23, 0.03);
      box(tools, steel, sign * 0.83, 0.4, z, 0.17, 0.19, 0.14, 0.01);
    }
  }
  for (const z of [-2.8, 2.8]) {
    box(bay, gold, 1.84, 1.61, z, 0.12, 3.28, 0.12);
    box(bay, graphite, 1.84, 0.47, z, 0.25, 0.88, 0.25, 0.05);
    box(bay, cyan, 1.84, 2.07, z, 0.14, 0.8, 0.14);
    box(bay, graphite, 0.37, 3.24, z, 3.14, 0.16, 0.18);
    box(bay, cyan, 0.37, 3.14, z, 2.96, 0.04, 0.14);
    rod(bay, steel, V(1.84, 2.52, z), V(0.89, 3.24, z), 0.044);
  }
  box(bay, graphite, 1.84, 3.24, 0, 0.19, 0.22, 5.6);
  box(bay, gold, 1.84, 3.38, 0, 0.14, 0.09, 5.6);
  for (let j = 0; j < 3; j++) {
    part(
      bay,
      new T.TorusGeometry(0.29, 0.121, 9, 32),
      rubber,
      1.9,
      0.17 + j * 0.245,
      -1.92,
    ).rotation.x = 1.571;
  }
  box(bay, graphite, 1.88, 0.63, 1.74, 0.52, 1.25, 1.35, 0.04);
  for (let j = 0; j < 5; j++) {
    box(bay, gold, 1.608, 0.27 + j * 0.203, 1.74, 0.04, 0.176, 1.25);
    box(bay, steel, 1.58, 0.302 + j * 0.203, 1.74, 0.04, 0.022, 0.8);
  }
  // Ribbed back wall, protective pads and a high-visibility service fascia.
  box(bay, graphite, 2.04, 1.31, 0, 0.12, 2.6, 5.56);
  for (let i = -8; i <= 8; i++)
    box(bay, steel, 1.964, 1.29, i * 0.31, 0.042, 2.51, 0.028);
  box(bay, gold, 1.924, 0.61, 0, 0.072, 0.117, 5.58);
  box(bay, gold, 1.926, 2.26, 0, 0.072, 0.117, 5.58);
  box(bay, graphite, 1.89, 2.81, 0, 0.17, 0.74, 5.58);
  for (const end of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      box(
        bay,
        gold,
        1.78,
        2.81,
        end * (1.81 + i * 0.29),
        0.06,
        0.45,
        0.14,
      ).rotation.x = -0.32;
  }
  // Suspended wheel guns. The upper rails stay fixed as each reel pays out.
  const rigs = [];
  for (const z of [-1.4, 1.4]) {
    box(bay, graphite, 0, 3.28, z, 3.62, 0.15, 0.19);
    box(bay, cyan, 0, 3.195, z, 3.06, 0.024, 0.06);
    for (const side of [-1, 1]) {
      const gun = new T.Group();
      bay.add(gun);
      const reel = new T.Group();
      bay.add(reel);
      reel.position.set(side * 1.55, 3.1, z);
      rod(reel, gold, V(0, 0, -0.146), V(0, 0, 0.146), 0.147, 16);
      rod(reel, graphite, V(0, 0, -0.158), V(0, 0, 0.158), 0.074, 16);
      const cord = box(bay, rubber, 0, 0, 0, 0.039, 1, 0.039);
      box(gun, gold, 0, 0, 0, 0.32, 0.152, 0.186, 0.031);
      box(
        gun,
        graphite,
        0.058,
        -0.111,
        0,
        0.085,
        0.239,
        0.111,
        0.02,
      ).rotation.z = 0.18;
      rod(gun, steel, V(-0.246, 0, 0), V(-0.114, 0, 0), 0.057, 12);
      box(gun, cyan, 0, 0.034, 0.095, 0.159, 0.021, 0.006);
      batch(gun);
      batch(reel);
      rigs.push({ gun, reel, cord, side, z });
    }
  }
  const release = new T.MeshBasicMaterial({ color: 0xff4321 });
  box(bay, graphite, 0, 3.04, -2.79, 1.35, 0.27, 0.25);
  for (const x of [-0.45, -0.15, 0.15, 0.45])
    rod(bay, release, V(x, 3.04, -2.69), V(x, 3.04, -2.61), 0.093, 14);
  batch(bay);
  batch(tools);
  const label = document.createElement("canvas");
  label.width = 768;
  label.height = 128;
  const ctx = label.getContext("2d");
  ctx.fillStyle = "#102338";
  ctx.fillRect(0, 0, 768, 128);
  ctx.fillStyle = "#ffcd43";
  ctx.font = "italic 900 78px Arial";
  ctx.textAlign = "center";
  ctx.fillText("COASTLINE GP", 384, 94);
  const stamp = new T.CanvasTexture(label);
  stamp.colorSpace = T.SRGBColorSpace;
  const sign = part(
    bay,
    new T.PlaneGeometry(3.42, 0.57),
    new T.MeshBasicMaterial({ map: stamp }),
    1.79,
    2.8,
    0,
  );
  sign.rotation.y = -Math.PI / 2;
  return (p, menu) => {
    const s = p.pit;
    bay.visible =
      !menu &&
      !!s &&
      (s.phase === "in" ||
        s.phase === "service" ||
        s.exit > 0 ||
        (s.phase === "booked" && s.target - p.d < 250));
    const remaining = s?.phase === "service" ? s.remaining : 0;
    const reach = toolReach(remaining);
    release.color.set(
      s?.phase === "service" && remaining < 0.63 ? 0x41ff93 : 0xff4321,
    );
    for (const { gun, reel, cord, side, z } of rigs) {
      const x = side * (1.56 + 0.19 * Math.sin(reach * 3.14) - reach * 0.218);
      gun.position.set(x, 2.67 - 2.04 * reach, z);
      gun.scale.x = side;
      gun.rotation.x = reach * Math.sin(remaining * 37) * 0.16;
      reel.position.x = x;
      reel.rotation.z = reach * 12;
      cord.position.set(x, (3.1 + gun.position.y) / 2, z);
      cord.scale.y = 3.1 - gun.position.y;
    }
    tools.visible = s?.phase === "service";
    tools.scale.y = tools.visible ? 0.23 + 0.77 * lift(s.remaining) : 1;
  };
}
export function toolReach(t) {
  const f = Math.min(
    1,
    Math.max(0, (5 - t) * 1.05),
    Math.max(0, (t - 0.29) * 1.28),
  );
  return (
    f *
    f *
    (3 - 2 * f) *
    (1 - 0.37 * Math.max(0, 1 - Math.abs(t - 2.65) / 1.28))
  );
}
export const lift = (t) => Math.min(1, (5 - t) * 1.6, t * 1.65);
export function service(car, p) {
  const t = p.pit?.phase === "service" ? p.pit.remaining : 0;
  if (t) car.root.position.y += lift(t) * 0.25;
  for (const wheel of car.wheels) {
    const x = (wheel.userData.mount ??= wheel.position.x);
    const slide = Math.max(0, 1 - Math.abs(t - 2.65) / 1.4);
    wheel.position.x = x + Math.sign(x) * 0.62 * Math.sin(slide * 1.57);
    wheel.visible = !(t > 2.41 && t < 2.86);
  }
}
