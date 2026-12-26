// Local renderer inspection entry point. Bundle separately from the game.
import * as T from "three";
import { landscape, dispose } from "../src/motacorn/scene.js";
import { circuit, race, bikes, routes, step } from "../src/motacorn/model.js";
const renderer = new T.WebGLRenderer({ antialias: false }),
  cam = new T.PerspectiveCamera(60, 16 / 9, 0.035, 850);
renderer.setSize(384, 216);
document.body.replaceChildren(renderer.domElement);
renderer.info.autoReset = false;
window.inspectVenue = async (
  id,
  quality = "Balanced",
  weather = "Dry",
  time = "Dusk",
) => {
  const t = circuit(id),
    g = race(t, {
      time,
      weather,
      bike: 11,
      quality,
      laps: 2,
      skill: "Sport",
      assist: true,
      rearCamera: true,
    });
  const stage = await landscape(g, {});
  const root = stage.scene;
  const gl = renderer.getContext(),
    snap = () => ({ ...renderer.info.memory });
  const draw = (v, reverse) => {
    stage.draw(cam, v, 1, true);
    if (reverse) cam.rotateY(Math.PI);
    renderer.info.reset();
    stage.prepass(renderer, cam);
    const calls = renderer.info.render.calls;
    renderer.render(root, cam);
    const err = gl.getError();
    if (err) throw Error("GL error " + err);
    return [calls, renderer.info.render.calls, renderer.info.render.triangles];
  };
  const samples = [];
  for (let [i, zone] of t.zones.entries()) {
    const d = zone.apex - 100;
    g.p.d = g.p.prevD = d;
    g.p.lean = g.p.prevLean = i % 2 ? 1.03 : -1.03;
    g.ticks++;
    samples.push(draw(2, false));
    if (i === 0) samples.push(draw(2, true));
  }
  const active = snap();
  const objects = stage.plants.length;
  dispose(root);
  renderer.renderLists.dispose();
  return {
    id,
    quality,
    weather,
    objects,
    active,
    after: snap(),
    calls: samples[0],
  };
};
