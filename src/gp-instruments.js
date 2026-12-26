import * as T from "three";
import { cars } from "./gp-model.js";
import { part, box } from "./gp-parts.js";
export function instruments(cabin) {
  const c = document.createElement("canvas");
  c.width = 1440;
  c.height = 450;
  const ctx = c.getContext("2d");
  ctx.scale(1.5, 1.5);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.minFilter = T.LinearFilter;
  map.generateMipmaps = false;
  const display = part(
    cabin,
    new T.PlaneGeometry(0.78, 0.244),
    new T.MeshBasicMaterial({ map, fog: false }),
    0,
    -0.517,
    -0.853,
  );
  const colours = [
    "#ff6847",
    "#62ccff",
    "#f6c643",
    "#f8af7c",
    "#ffb849",
    "#4fffff",
    "#ff7840",
    "#b0fa7a",
    "#5af8e1",
    "#ff86ad",
    "#ffdb47",
    "#cbb8ff",
  ];
  function label(x, y, val, size, ink = "#f5f9ff") {
    ctx.font = "bold " + size + "px Arial";
    ctx.fillStyle = ink;
    ctx.fillText(val, x, y);
  }
  function gauge(x, ratio, range, unit, colour) {
    ctx.save();
    ctx.translate(x, 150);
    const angle = (f) => (0.76 + 1.48 * f) * Math.PI;
    function arc(r, width, ink, start = 0, end = 1) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.arc(0, 0, r, angle(start), angle(end));
      ctx.stroke();
    }
    arc(127, 4, "#5a6974");
    arc(118, 9, "#273746");
    arc(118, 9, colour, 0, Math.min(1, ratio));
    arc(125, 7, "#ff4930", 0.84, 1);
    const ticks = range === 10 ? 50 : 40;
    for (let i = 0; i <= ticks; i++) {
      const t = angle(i / ticks),
        co = Math.cos(t),
        si = Math.sin(t);
      ctx.lineWidth = i % 5 ? 2 : 5;
      ctx.strokeStyle = i > ticks * 0.84 ? "#ff6657" : "#dcf5ff";
      ctx.beginPath();
      ctx.moveTo(110 * co, 110 * si);
      ctx.lineTo((i % 5 ? 103 : 95) * co, (i % 5 ? 103 : 95) * si);
      ctx.stroke();
      if (!(i % 5))
        label(
          77 * co,
          77 * si + 8,
          Math.round(((range * i) / ticks) * 10) / 10,
          21,
        );
    }
    label(0, 95, unit, 21, "#93adbe");
    ctx.rotate(angle(Math.min(1, ratio)));
    ctx.fillStyle = "#ff4b27";
    ctx.beginPath();
    ctx.moveTo(-19, -6);
    ctx.lineTo(111, 0);
    ctx.lineTo(-19, 6);
    ctx.fill();
    ctx.fillStyle = "#9aaab3";
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, 7);
    ctx.fill();
    ctx.restore();
  }
  let prev;
  return (p, scale, rpm, gear, rev) => {
    display.scale.setScalar(scale);
    const speed = Math.round(p.v * 3.6),
      tone = colours[p.car];
    const key = [
      speed,
      Math.floor(p.tyres.temperature),
      Math.floor(p.tyres.rotor),
      Math.round(p.gear.damage * 100),
      Math.round(p.tyres.plane * 10),
      Math.round(p.throttle * 10),
      p.pit?.tyre,
      p.car,
      gear,
      Math.round(rpm / 50),
      p.brake,
      p.gear.sliding,
      p.boost > 0,
    ].join("-");
    if (key === prev) return;
    prev = key;
    const bg = ctx.createLinearGradient(0, 0, 0, 300);
    bg.addColorStop(0, "#233344");
    bg.addColorStop(0.55, "#08121e");
    bg.addColorStop(1, "#03060b");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 960, 300);
    ctx.textAlign = "center";
    const prototype = [2, 5, 8, 11].includes(p.car),
      rally = [1, 4, 7, 10].includes(p.car);
    if (prototype) {
      for (const [x, value, ratio, title] of [
        [153, rpm, rev, "ENGINE RPM"],
        [
          807,
          Math.floor(p.tyres.temperature) + "°",
          p.tyres.temperature / 125,
          "TYRE TEMP",
        ],
      ]) {
        label(x, 79, title, 30, tone);
        label(x, 166, value, 64);
        for (let i = 0; i < 16; i++) {
          ctx.fillStyle =
            i < ratio * 16 ? (i > 13 ? "#ff6040" : tone) : "#223f52";
          ctx.fillRect(x - 111 + i * 14, 200, 10, 32);
        }
      }
      label(801, 271, "BRAKES " + Math.round(p.tyres.rotor) + "°", 23);
      label(
        153,
        271,
        "BODY " + Math.round(100 - 100 * p.gear.damage) + "%",
        23,
      );
    } else {
      gauge(158, rpm / 10000, 10, "RPM × 1000", tone);
      if (rally) {
        label(802, 65, "TYRES", 27, tone);
        label(802, 132, Math.floor(p.tyres.temperature) + "°C", 53);
        label(802, 191, "BRAKES", 27, tone);
        label(802, 252, Math.floor(p.tyres.rotor) + "°C", 53);
      } else gauge(802, speed / 240, 240, "KM/H", tone);
    }
    for (const x of [307, 647]) {
      const value = x === 307 ? Number(p.brake) : p.throttle;
      ctx.fillStyle = "#192f46";
      ctx.fillRect(x, 98, 10, 106);
      ctx.fillStyle = x === 307 ? "#f85342" : tone;
      ctx.fillRect(x, 204 - 106 * value, 10, 106 * value);
    }
    const warning =
      p.tyres.plane > 0.15
        ? "AQUAPLANING"
        : p.tyres.rotor > 500
          ? "BRAKE TEMP"
          : p.gear.damage > 0.58
            ? "BODY DAMAGE"
            : "";
    label(
      480,
      48,
      warning || cars[p.car].name.toUpperCase(),
      30,
      warning ? "#ff9b54" : tone,
    );
    if (p.pit) label(568, 274, p.pit.tyre.toUpperCase(), 19, tone);
    for (let i = 0; i < 24; i++) {
      ctx.fillStyle =
        i > rev * 24
          ? "#2e4053"
          : i > 19
            ? "#ff4932"
            : i > 15
              ? "#ffc400"
              : tone;
      ctx.fillRect(312 + i * 14, 63, 11, 12);
    }
    label(438, 191, speed, 127);
    label(591, 183, gear, 86, tone);
    label(435, 229, "KM/H", 26);
    label(589, 224, "GEAR", 23);
    label(
      p.pit ? 427 : 480,
      275,
      p.gear.sliding
        ? "DRIFT"
        : p.brake
          ? "BRAKE"
          : p.boost
            ? "BOOST"
            : rpm + " RPM",
      26,
      p.brake ? "#ff7c44" : tone,
    );
    map.needsUpdate = true;
  };
}

// One rear camera shared between the active viewports. Hide the cabin itself
// and restore the same render target before the ordinary forward pass.
export function rearMirror(cabin) {
  const rear = new T.PerspectiveCamera(27, 4, 0.16, 360);
  const target = new T.WebGLRenderTarget(352, 88);
  const frame = new T.Group();
  cabin.add(frame);
  frame.position.set(0.16, 0.77, -0.977);
  const dark = new T.MeshBasicMaterial({ color: 0x0a0c13, fog: false });
  box(frame, dark, 0, 0.15, -0.021, 0.06, 0.21, 0.065);
  box(frame, dark, 0, 0, 0, 0.68, 0.195, 0.051, 0.022);
  const g = new T.PlaneGeometry(0.626, 0.156);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
  const material = new T.MeshBasicMaterial({ map: target.texture, fog: false });
  part(frame, g, material, 0, 0, 0.029);
  return {
    render(renderer, scene, p, point, enabled) {
      frame.visible = enabled;
      if (!enabled) return;
      rear.position.copy(point(p.d - 1.6, p.x, 1.48));
      rear.lookAt(point(p.d - 15, p.x * 0.94, 1.03));
      const old = renderer.getRenderTarget();
      cabin.visible = false;
      renderer.setRenderTarget(target);
      renderer.render(scene, rear);
      renderer.setRenderTarget(old);
      cabin.visible = true;
    },
    dispose() {
      target.dispose();
    },
  };
}
