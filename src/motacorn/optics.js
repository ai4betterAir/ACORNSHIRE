import * as T from "three";
import { mesh, V, group, box, metal, solid, rod, batch } from "./bike.js";
// Distant riders share a simplified, fully three-dimensional silhouette.
export function distantBike(parent, tint) {
  const lo = group(parent),
    rubber = metal(0x14161b, 0.05, 0.65),
    paint = metal(tint),
    steel = metal(0x899499);
  for (const z of [-0.71, 0.71]) {
    const wheel = mesh(
      lo,
      new T.TorusGeometry(0.247, 0.066, 6, 14),
      rubber,
      0,
      0.306,
      z,
    );
    wheel.rotation.y = Math.PI / 2;
    rod(lo, steel, [0, 0.306, z], [0, 0.6, z * 0.53], 0.075);
  }
  box(lo, paint, 0, 0.604, -0.04, 0.39, 0.49, 1.09);
  rod(lo, rubber, [0, 0.81, 0.24], [0, 1.18, -0.13], 0.21);
  mesh(lo, new T.SphereGeometry(0.162, 10, 7), paint, 0, 1.36, -0.2);
  box(lo, solid(0xf13124), 0, 0.896, 0.715, 0.19, 0.068, 0.077);
  batch(lo);
  return lo;
}
// Off-screen views never contain the overlay or the visor. Split screen uses the sky approximation.
export function optics(scene, game, road, asphalt, sky, camKit) {
  const { cockpit, lamps, racers, dome, rain } = camKit;
  const high = game.config.quality === "High" && !game.config.twin;
  const mirror = high ? new T.WebGLRenderTarget(384, 216) : null;
  const reverse =
    high && game.config.rearCamera ? new T.WebGLRenderTarget(288, 96) : null;
  const reflection = new T.PerspectiveCamera(),
    rear = new T.PerspectiveCamera(56, 3, 0.12, 360);
  const coatWet = { value: 0 },
    projection = { value: new T.Matrix4() },
    nearWet = { value: 0 };
  const screen = reverse
    ? mesh(
        cockpit,
        new T.PlaneGeometry(0.238, 0.074),
        new T.MeshBasicMaterial({ map: reverse.texture, toneMapped: false }),
        0,
        0.208,
        -0.081,
      )
    : null;
  if (screen)
    (screen.geometry.scale(-1, 1, 1), (screen.material.side = T.DoubleSide));
  asphalt.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      coatWet,
      projection,
      nearWet,
      coastSky: { value: sky },
      roadView: { value: mirror?.texture || sky },
    });
    shader.vertexShader =
      "varying vec4 groundPoint;uniform mat4 projection;\n" +
      shader.vertexShader.replace(
        "#include <project_vertex>",
        "#include <project_vertex>\n groundPoint=projection*modelMatrix*vec4(position,1.);",
      );
    shader.fragmentShader =
      "uniform sampler2D coastSky; uniform sampler2D roadView; uniform float coatWet;uniform float nearWet;varying vec4 groundPoint;\n" +
      shader.fragmentShader
        .replace(
          "#include <roughnessmap_fragment>",
          `
 #include <roughnessmap_fragment>
 float xRoad=abs(vMapUv.x-1.);
 float lane=1.-smoothstep(.035,.142,abs(xRoad-.29));
 float roughGrain=texture2D(map,vMapUv*vec2(.67,2.79)).r;
 float seam=abs(fract(vMapUv.y*.219+floor(vMapUv.x*.99)*.19)-.5);
 float joint=1.-smoothstep(.001,.004,seam);
 float repair=smoothstep(.8,.817,fract(vMapUv.y*.108))*step(.49,xRoad)*step(xRoad,.82);
 roughnessFactor=clamp(roughnessFactor+.07*roughGrain-.079*lane+.07*repair,.15,.96);
 diffuseColor.rgb*=1.-.14*lane-.28*joint-.19*repair;
 `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
 if(coatWet>0.0){
 vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
 vec2 uv=equirectUv(ray);
 vec2 ripple=vec2(.023,.053)*(roughGrain-.19);
 vec3 env=texture2D(coastSky,uv+ripple).rgb;
 if(nearWet>.5&&groundPoint.w>0.){
 vec2 localUV=groundPoint.xy/groundPoint.w*.5+.5+ripple;
 float edge=max(abs(localUV.x-.5),abs(localUV.y-.5));
 float blend=(1.-smoothstep(.403,.5,edge))*(1.-smoothstep(22.,70.,groundPoint.w));
 env=mix(env,texture2D(roadView,localUV).rgb,blend);
 }
 float fresnel=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.);
 float streak=pow(max(0.,1.-abs(xRoad-.84)*5.),4.);
 float pools=pow(max(0.,cos(vMapUv.y*1.178)),6.);
 outgoingLight=mix(outgoingLight*.72,env,.09+.47*fresnel+.07*lane)+vec3(1.,.72,.39)*streak*pools*(.12+roughGrain);
 }
 #include <opaque_fragment>`,
        );
  };
  let last = -20,
    lastBack = false;
  function prepass(renderer, cam) {
    const wet = mirror && coatWet.value,
      back = reverse && cockpit.visible;
    if (!wet && !back) return;
    if (last === game.ticks && nearWet.value === +!!wet && !!back === lastBack)
      return;
    last = game.ticks;
    lastBack = !!back;
    const target = renderer.getRenderTarget(),
      r = game.p,
      t = game.track.at(r.d);
    const hidden = [cockpit, ...lamps, rain].filter((o) => o.visible);
    hidden.forEach((o) => (o.visible = false));
    const domePosition = dome.position.clone();
    try {
      if (wet) {
        const n = t.y,
          center = t.p;
        reflection.copy(cam);
        reflection.position.addScaledVector(
          n,
          -2 * cam.position.clone().sub(center).dot(n),
        );
        reflection.up.copy(cam.up).reflect(n);
        reflection.lookAt(
          reflection.position
            .clone()
            .add(cam.getWorldDirection(V()).reflect(n)),
        );
        reflection.updateMatrixWorld();
        projection.value.multiplyMatrices(
          reflection.projectionMatrix,
          reflection.matrixWorldInverse,
        );
        dome.position.copy(reflection.position);
        renderer.setRenderTarget(mirror);
        road.visible = false;
        renderer.render(scene, reflection);
        road.visible = true;
        nearWet.value = 1;
      }
      if (back) {
        rear.position
          .copy(racers[0].root.position)
          .addScaledVector(t.f, -0.98)
          .addScaledVector(t.y, 1.06);
        rear.up.copy(t.y);
        rear.lookAt(
          rear.position
            .clone()
            .addScaledVector(t.f, -12)
            .addScaledVector(t.y, -0.7),
        );
        dome.position.copy(rear.position);
        renderer.setRenderTarget(reverse);
        renderer.render(scene, rear);
      }
    } finally {
      renderer.setRenderTarget(target);
      road.visible = true;
      dome.position.copy(domePosition);
      hidden.forEach((o) => (o.visible = true));
    }
  }
  return {
    coatWet,
    prepass,
    dispose() {
      mirror?.dispose();
      reverse?.dispose();
    },
  };
}
