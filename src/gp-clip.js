import { vp8Frame, webm } from "./gp-webm.js";
// Advance one replay interval per encoded frame. A slow GPU takes longer to
// export, but does not introduce missing frames or variable playback speed.
export function videoControls(
  canvas,
  button,
  status,
  advance,
  begin,
  complete,
) {
  const surface = document.createElement("canvas");
  const ctx = surface.getContext("2d", {
    alpha: false,
    willReadFrequently: true,
  });
  let active = false,
    timer,
    frames = [],
    bytes = 0;
  const ms = 50;
  const supported =
    !!ctx &&
    surface.toDataURL("image/webp", 0.84).startsWith("data:image/webp;");
  button.disabled = !supported;
  button.textContent = supported ? "Video" : "No video";
  button.title = supported
    ? "Export up to 30 seconds. Stop to download."
    : "Video needs a browser with WebP canvas export";
  function stop() {
    if (!active) return;
    clearTimeout(timer);
    active = false;
    button.textContent = "Video";
    try {
      if (frames.length < 2) {
        status("Play a longer clip to save video");
        return;
      }
      const file = webm(frames, surface.width, surface.height, ms);
      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.download = "Coastline-GP-" + Date.now() + ".webm";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      status(
        "Video ready · " + ((frames.length * ms) / 1000).toFixed(1) + " s",
      );
    } finally {
      frames = [];
      complete();
    }
  }
  function encode() {
    if (!active) return;
    const start = performance.now();
    try {
      const done = advance(frames.length ? ms / 1000 : 0);
      const { width, height } = surface;
      const fit = Math.min(width / canvas.width, height / canvas.height);
      const w = canvas.width * fit,
        h = canvas.height * fit;
      ctx.fillStyle = "#081320";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(canvas, (width - w) / 2, (height - h) / 2, w, h);
      const frame = vp8Frame(surface.toDataURL("image/webp", 0.84));
      frames.push(frame);
      bytes += frame.length;
      button.textContent =
        "■ Stop · " + ((frames.length * ms) / 1000).toFixed(1) + " s";
      if (done || frames.length * ms >= 30000 || bytes > 56000000)
        return stop();
      timer = setTimeout(encode, Math.max(0, ms - (performance.now() - start)));
    } catch {
      active = false;
      frames = [];
      complete();
      button.textContent = "Video";
      status("Video unavailable in this browser");
    }
  }
  button.onclick = () => {
    if (active) return stop();
    begin();
    const ratio = Math.min(1, 1024 / Math.max(canvas.width, canvas.height));
    surface.width = Math.max(2, 2 * Math.round((canvas.width * ratio) / 2));
    surface.height = Math.max(2, 2 * Math.round((canvas.height * ratio) / 2));
    bytes = 0;
    active = true;
    status("Exporting · Stop to download");
    encode();
  };
  return {
    stop,
    get active() {
      return active;
    },
  };
}
