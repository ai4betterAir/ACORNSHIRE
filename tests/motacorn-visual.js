import * as T from "three";
import { studio, landscape, dispose } from "../src/motacorn/scene.js";
import { circuit, step, race } from "../src/motacorn/model.js";
import { conditions, roadWater } from "../src/motacorn/conditions.js";
const r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }),
  cam = new T.PerspectiveCamera(60, 16 / 9, 0.035, 850);
r.setSize(896, 504);
document.body.replaceChildren(r.domElement);
document.body.style.margin = "0";
let show, stage, g;
window.closeStage = () => {
  if (show) dispose(show.s);
  if (stage) dispose(stage.scene);
  show = stage = null;
  r.renderLists.dispose();
  return { ...r.info.memory };
};
window.exhibit = (id, front) => {
  if (!show) show = studio();
  show.set(id, {}, false);
  show.view(cam, front ? 0 : Math.PI, 1, 0.125);
  r.render(show.s, cam);
};
window.buildStage = async (id, weather = "Dry", quality = "Balanced") => {
  const t = circuit(id);
  g = race(t, {
    time: id === 11 ? "Night" : t.time,
    weather,
    quality,
    bike: id,
    laps: 2,
    skill: "Sport",
    assist: true,
    rearCamera: true,
    seed: 1,
  });
  stage = await landscape(g, {});
  for (let j = 0; j < 344; j++) step(g, { go: true });
};
window.captureRide = (v, second = null) => {
  if (second !== null) {
    g.ticks = second * 60;
    g.sky = conditions(g.config.weather, g.ticks, 1);
    for (const p of g.riders) p.water = roadWater(g.track, g.sky, p.d, p.x);
  }
  stage.draw(cam, v, 1, false);
  stage.prepass(r, cam);
  r.render(stage.scene, cam);
  const error = r.getContext().getError();
  if (error) throw new Error("GL error " + error);
  return [g.sky.phase, g.p.water, g.p.d];
};
