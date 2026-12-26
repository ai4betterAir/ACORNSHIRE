import * as T from "three";
import { bikes } from "./model.js";
// The cockpit display is a surface on the instrument binnacle. It turns with
// the bars. The HUD retains large numerals for narrow screens.
export function instrument(cockpit) {
  const panel = document.createElement("canvas");
  panel.width = 448;
  panel.height = 168;
  const ctx = panel.getContext("2d"),
    tex = new T.CanvasTexture(panel);
  tex.colorSpace = T.SRGBColorSpace;
  const surface = new T.Mesh(
    new T.PlaneGeometry(0.296, 0.111),
    new T.MeshBasicMaterial({ map: tex, toneMapped: false }),
  );
  surface.position.set(0, 0.064, -0.037);
  surface.rotation.x = -0.32;
  cockpit.add(surface);
  let previous = "";
  function type(text, x, y, size, color) {
    ctx.fillStyle = color;
    ctx.font = "bold " + size + "px monospace";
    ctx.fillText(text, x, y);
  }
  return (p) => {
    const b = bikes[p.b],
      v = Math.round(p.v * 3.6),
      rpm = Math.round(p.rpm / 100) * 100;
    const token = [p.b, p.gear, v, rpm].join("/");
    if (token === previous) return;
    previous = token;
    const theme = [
      "#ffcf8b",
      "#b2dec8",
      "#46f3d2",
      "#efe146",
      "#c8e9d6",
      "#f47b41",
      "#31ccff",
      "#e3f1ff",
      "#ee9561",
      "#ff984b",
      "#6da9ff",
      "#ed405f",
    ][p.b];
    const ratio = Math.min(1, p.rpm / b.rpm),
      mode = p.b % 3;
    ctx.fillStyle = "#091016";
    ctx.fillRect(0, 0, 448, 168);
    ctx.fillStyle = theme;
    ctx.fillRect(0, 0, 448, 4);
    const orange = "#ff6449";
    if (mode === 0) {
      for (let j = 0; j <= 32; j++) {
        const a = 2.53 + j * 0.135;
        ctx.beginPath();
        ctx.strokeStyle = j / 32 > ratio ? "#37515a" : j > 27 ? orange : theme;
        ctx.lineWidth = j % 4 ? 5 : 8;
        ctx.moveTo(92 + 62 * Math.cos(a), 89 + 62 * Math.sin(a));
        ctx.lineTo(92 + 74 * Math.cos(a), 89 + 74 * Math.sin(a));
        ctx.stroke();
      }
      type(p.gear, 73, 109, 62, "white");
      type(v, 188, 114, 88, theme);
      type("KM/H", 371, 112, 23, "white");
      type(b.id + " / " + rpm + " RPM", 208, 150, 21, "#c2d2df");
    } else {
      const n = mode === 1 ? 24 : 34;
      for (let j = 0; j < n; j++) {
        const h = mode === 1 ? 15 + j * 0.89 : 30;
        ctx.fillStyle =
          j / n > ratio ? "#2a3a43" : j / n > 0.85 ? orange : theme;
        ctx.fillRect(13 + j * (421 / n), 47 - h, 421 / n - 3, h);
      }
      const off = mode === 1 ? 0 : 329;
      ctx.fillStyle = theme;
      ctx.fillRect(12 + off, 57, 94, 98);
      type(p.gear, 35 + off, 135, 77, "#0c1517");
      type(v, mode === 1 ? 122 : 17, 131, 84, "white");
      type("KM/H", mode === 1 ? 294 : 187, 131, 26, theme);
      type(
        b.id + "   " + rpm + " RPM",
        mode === 1 ? 133 : 17,
        156,
        20,
        "#c0d7e3",
      );
    }
    tex.needsUpdate = true;
  };
}
