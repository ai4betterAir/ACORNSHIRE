// Synthetic unit checks for the report decision. No device or FPS evidence.
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";
const template = readFileSync(
  new URL("../motacorn-test.html", import.meta.url),
  "utf8",
);
const decision = template.slice(
  template.indexOf("function gpuType("),
  template.indexOf('$("run").onclick = async'),
);
assert.ok(decision.includes("function report("));
const noop = () => {};
const ctx = { clearRect: noop, fillRect: noop };
const node = () => ({
  style: {},
  append: noop,
  focus: noop,
  replaceChildren: noop,
  getContext: () => ctx,
});
function check({
  seconds = 60,
  renderer = "Apple GPU",
  quality = "High",
  locked = true,
  buffer = "1180×820",
  stop = false,
  interval = 1000 / 60,
  hitches = 0,
  duration = 51,
} = {}) {
  const samples = Array(Math.round((seconds * 1000) / interval)).fill(interval);
  samples.fill(duration, 0, hitches);
  const choices = {
    device: { value: "Tablet" },
    quality: { value: quality },
    lock: { checked: locked },
  };
  return runInNewContext(
    decision +
      '; report(samples,buffers,seconds,renderer,"1180×820","0:00",endClock);result.hardwareTargetMet;',
    {
      $: (id) => choices[id] ?? node(),
      document: { createElement: node },
      embeddedGame: null,
      File,
      end: noop,
      scrollTo: noop,
      devicePixelRatio: 2,
      navigator: { userAgent: "synthetic unit test" },
      samples,
      buffers: new Set([buffer]),
      seconds,
      renderer,
      endClock: stop ? "0:00" : "1:00",
    },
  );
}
assert.equal(check(), true);
for (const options of [
  { renderer: "SwiftShader" },
  { renderer: "WebKit WebGL" },
  { quality: "Balanced" },
  { locked: false },
  { buffer: "900×600" },
  { seconds: 10 },
  { stop: true },
  { interval: 1000 / 58 },
  { hitches: 1 },
  { hitches: 60, duration: 24 },
]) {
  assert.equal(check(options), false, JSON.stringify(options));
}
console.log(
  "Passed 11 synthetic checks for the hardware-test decision. No physical performance measurements.",
);
