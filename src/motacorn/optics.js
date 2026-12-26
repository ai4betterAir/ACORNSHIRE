import { roadFrame, readFrame } from "./motion.js";
import * as T from "three";
import { mesh, V, group, box, metal, solid, rod, batch } from "./bike.js";
// Distant riders share a simplified, fully three-dimensional silhouette.
export function distantBike(parent, tint) {
  const lo = Object.assign(group(parent), { lod: 3 }),
    rubber = solid(0x131921),
    paint = solid(tint),
    steel = solid(0x596469);
  for (const z of [-0.71, 0.71]) {
    const wheel = mesh(
      lo,
      new T.TorusGeometry(0.247, 0.066, 4, 11),
      rubber,
      0,
      0.306,
      z,
    );
    wheel.rotation.y = Math.PI / 2;
    rod(lo, steel, [0, 0.306, z], [0, 0.6, z * 0.53], 0.075);
  }
  rod(lo, paint, [0, 0.44, -0.13], [0, 0.86, -0.45], 0.19, 0.235, 6);
  rod(lo, paint, [0, 0.67, -0.25], [0, 0.9, 0.74], 0.215, 0.077, 6);
  for (const side of [-1, 1]) {
    rod(
      lo,
      rubber,
      [0.15 * side, 1.13, -0.18],
      [0.29 * side, 0.91, -0.39],
      0.082,
      0.053,
    );
    rod(
      lo,
      rubber,
      [0.11 * side, 0.86, 0.22],
      [0.25 * side, 0.59, -0.08],
      0.105,
      0.085,
    );
    rod(
      lo,
      rubber,
      [0.25 * side, 0.59, -0.08],
      [0.22 * side, 0.46, 0.21],
      0.085,
      0.055,
    );
  }
  rod(lo, steel, [0.18, 0.4, 0.26], [0.22, 0.58, 0.75], 0.052, 0.07);
  rod(lo, rubber, [0, 1.34, -0.2], [0, 1.38, -0.2], 0.167, 0.16, 7);
  rod(lo, rubber, [0, 0.81, 0.24], [0, 1.18, -0.13], 0.21);
  mesh(lo, new T.SphereGeometry(0.162, 8, 5), paint, 0, 1.36, -0.2);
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
  const dryLine = { value: 0 },
    tunnel = { value: game.track.id === 8 ? 1 : 0 };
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
      dryLine,
      tunnel,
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
      "uniform sampler2D coastSky; uniform sampler2D roadView; uniform float dryLine;uniform float tunnel;uniform float coatWet;uniform float nearWet;varying vec4 groundPoint;\n" +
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
 float metres=vMapUv.y*6.;
 float cover=1.-tunnel*smoothstep(269.,289.,metres)*(1.-smoothstep(353.,378.,metres));
 float damp=coatWet*cover*(1.-.8*dryLine*(1.-smoothstep(.1,.4,xRoad)));
 if(damp>0.0){
 vec3 baseLit=outgoingLight;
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
 float fresnel=1.-clamp(dot(normalize(vViewPosition),normal),0.,1.); fresnel*=fresnel;
 float streak=max(0.,1.-abs(xRoad-.84)*5.); streak*=streak;streak*=streak;
 float pools=max(0.,cos(vMapUv.y*1.178));pools*=pools;pools=pools*pools*pools;
 outgoingLight=mix(outgoingLight*.72,env,.09+.47*fresnel+.07*lane)+vec3(1.,.72,.39)*streak*pools*(.12+roughGrain);
 outgoingLight=mix(baseLit,outgoingLight,damp);
 }
 #include <opaque_fragment>`,
        );
  };
  if (!high) {
    // A single asphalt sample and a sky reflection. No secondary view or
    // per-fragment environment convolution in the two mobile presets.
    asphalt.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, {
        coatWet,
        dryLine,
        tunnel,
        coastSky: { value: sky },
      });
      shader.vertexShader =
        "varying vec3 vista;\n" +
        shader.vertexShader.replace(
          "#include <project_vertex>",
          `
          #include <project_vertex>
          vista=reflect(position-cameraPosition,normal);
        `,
        );
      shader.fragmentShader =
        "varying vec3 vista;uniform float coatWet,dryLine,tunnel;uniform sampler2D coastSky;\n" +
        shader.fragmentShader
          .replace("#include <colorspace_fragment>", "")
          .replace(
            "#include <color_fragment>",
            `
          #include <color_fragment>
          float norm=abs(vMapUv.x-1.);
          float metres=vMapUv.y*6.;
          float cover=1.-tunnel*smoothstep(269.,289.,metres)*(1.-smoothstep(353.,378.,metres));
          float wet=cover*coatWet*(1.-.8*dryLine*(1.-smoothstep(.1,.4,norm)));
          float rubber=1.-smoothstep(.045,.24,abs(norm-.29));
          float grit=diffuseColor.r-.41;
          diffuseColor.rgb*=1.-.12*rubber;
          if(wet>.005){
            vec3 dir=normalize(vista);
            // Match the horizon while keeping vertical ripples on the road.
            vec2 uv=vec2(atan(dir.z,dir.x)*.15915494+.5,.5+dir.y*.329)+grit*vec2(.019,.046);
            vec3 reflection=texture2D(coastSky,uv).rgb;
            float fresnel=.74-.62*abs(dir.y);
            float spark=max(0.,1.-abs(norm-.83)*5.);
            float glint=max(0.,1.-abs(fract(metres*.03125)-.5)*6.);
            float flare=spark*glint;
            vec3 wetRoad=diffuseColor.rgb*.59+reflection*reflection*fresnel+vec3(.33,.24,.16)*flare*flare;
            diffuseColor.rgb=mix(diffuseColor.rgb,wetRoad,wet);
          }
        `,
          );
    };
  }
  if (game.config.quality === "Performance") {
    // Kerbs follow the same banked road surface. Keep the 3D barriers
    // separate so there is no distortion on steep sections.
    const half = game.track.width / 2;
    asphalt.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, {
        coatWet,
        dryLine,
        tunnel,
        coastSky: { value: sky },
      });
      shader.vertexShader =
        "varying vec3 reflectAxis;\n" +
        shader.vertexShader.replace(
          "#include <project_vertex>",
          `
        #include <project_vertex>
        reflectAxis=reflect(position-cameraPosition,normal);
      `,
        );
      shader.fragmentShader =
        "varying vec3 reflectAxis;uniform float coatWet,dryLine,tunnel;uniform sampler2D coastSky;\n" +
        shader.fragmentShader
          .replace("#include <colorspace_fragment>", "")
          .replace(
            "#include <color_fragment>",
            `
        #include <color_fragment>
        float norm=abs(vMapUv.x-1.);
        float edge=norm*${(half + 1.2).toFixed(3)}-${half.toFixed(3)};
        float d=vMapUv.y*6.;
        float damp=coatWet*(1.-tunnel*smoothstep(269.,289.,d)*(1.-smoothstep(353.,378.,d)));
        float line=1.-smoothstep(.07,.33,abs(norm-.235));
        damp*=1.-dryLine*line*.83;
        float rough=diffuseColor.r-.42;
        diffuseColor.rgb*=1.-line*.11;
        if(edge>=0.)diffuseColor.rgb=edge>.56?vec3(.29,.29,.3):mix(vec3(.83,.18,.1),vec3(.9),step(.5,fract(d*.125)));
        else if(abs(edge+.24)<.067)diffuseColor.rgb=vec3(.9);
        if(damp>.005){
          vec3 dir=normalize(reflectAxis);
          vec2 uv=vec2(atan(dir.z,dir.x)*.15915494+.5,.5+dir.y*.329)+rough*vec2(.023,.061);
          vec3 c=texture2D(coastSky,uv).rgb;
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.62+c*c*(.65-.46*abs(dir.y)),damp);
        }
      `,
          );
    };
  }
  let lastWet = -20,
    lastBack = -20,
    lastView = null;
  const frame = roadFrame(),
    tmp = V(),
    targetPoint = V(),
    eye = V(),
    hidden = [],
    excluded = [cockpit, ...lamps, rain];
  function prepass(renderer, cam, focusD = game.p.d) {
    const tick = game.ticks,
      wet = !!(mirror && coatWet.value),
      back = !!(reverse && cockpit.visible);
    if (!wet) {
      nearWet.value = 0;
      lastWet = -20;
    }
    if (!back) lastBack = -20;
    if (!wet && !back) return;
    const changed = lastView !== cockpit.visible;
    lastView = cockpit.visible;
    const refreshWet =
      wet && (changed || tick < lastWet || tick - lastWet >= 2);
    // Offset the rear pass one tick after entry. Refresh both immediately
    // on cuts or replay seeks. Neither display ever waits over two ticks.
    const refreshBack =
      back &&
      (changed ||
        tick < lastBack ||
        tick - lastBack >= 2 ||
        (!refreshWet && wet && lastWet !== tick && tick - lastBack >= 1));
    if (!refreshWet && !refreshBack) return;
    if (refreshWet) lastWet = tick;
    if (refreshBack) lastBack = tick;
    const target = renderer.getRenderTarget(),
      t = readFrame(frame, game.track, focusD);
    hidden.length = 0;
    for (const o of excluded)
      if (o.visible) {
        hidden.push(o);
        o.visible = false;
      }
    const domePosition = eye.copy(dome.position);
    const shadows = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    try {
      if (refreshWet) {
        const n = t.y,
          center = t.p;
        reflection.copy(cam);
        reflection.position.addScaledVector(
          n,
          -2 * tmp.copy(cam.position).sub(center).dot(n),
        );
        reflection.up.copy(cam.up).reflect(n);
        reflection.lookAt(
          targetPoint
            .copy(reflection.position)
            .add(cam.getWorldDirection(tmp).reflect(n)),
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
      if (refreshBack) {
        rear.position
          .copy(racers[0].root.position)
          .addScaledVector(t.f, -0.98)
          .addScaledVector(t.y, 1.06);
        rear.up.copy(t.y);
        rear.lookAt(
          targetPoint
            .copy(rear.position)
            .addScaledVector(t.f, -12)
            .addScaledVector(t.y, -0.7),
        );
        dome.position.copy(rear.position);
        renderer.setRenderTarget(reverse);
        renderer.render(scene, rear);
      }
    } finally {
      renderer.shadowMap.autoUpdate = shadows;
      renderer.setRenderTarget(target);
      road.visible = true;
      dome.position.copy(domePosition);
      hidden.forEach((o) => (o.visible = true));
    }
  }
  return {
    coatWet,
    dryLine,
    prepass,
    dispose() {
      mirror?.dispose();
      reverse?.dispose();
    },
  };
}
