import { reflectionGLSL } from "./gp-radiance.js";
import { tub } from "./gp-cabin.js";
import { bodyFinish } from "./gp-finish.js";
import { skyShader } from "./gp-weather.js";
import * as T from "three";
import { paint } from "./gp-model.js";
import { part, batch, box } from "./gp-parts.js";
export { V, part, box, batch, rod } from "./gp-parts.js";
import { coachwork } from "./gp-signature.js";
function lacquer(material, panorama, road, glass, model, livery = 0) {
  const whiteSlash = model === 1 && !livery;
  const clean =
    livery === 1 || (!livery && [2, 3, 4, 7, 8, 9, 11].includes(model));
  const stripeColor = whiteSlash
    ? "vec3(.94,.97,1.)"
    : model === 5 && !livery
      ? "vec3(.0,.47,.50)"
      : [
          "vec3(.009,.013,.021)",
          "vec3(0.)",
          "vec3(.93,.95,1.)",
          "vec3(1.,.19,.012)",
          "vec3(.014,.69,.86)",
          "vec3(.94,.016,.031)",
          "vec3(.98,.60,.048)",
          "vec3(.96,.94,.84)",
          "vec3(.22,1.,.69)",
          "vec3(1.,.37,.009)",
          "vec3(.84,.97,1.)",
        ][livery];
  material.onBeforeCompile = (shader) => {
    skyShader(shader, panorama);
    Object.assign(shader.uniforms, road);
    shader.uniforms.treesByTrack = { value: panorama.userData.along };
    shader.uniforms.scenery = { value: panorama };
    shader.vertexShader =
      "varying vec3 chassis;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nchassis=position;",
      );
    shader.fragmentShader =
      "uniform sampler2D scenery,treesByTrack; uniform vec3 trackSide,trackForward;uniform vec4 trackPose; varying vec3 chassis;\n" +
      shader.fragmentShader
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
  ${
    glass
      ? ""
      : `
    float stripe=abs(chassis.x${whiteSlash ? "-.45" : ""});
    float topPanel=step(.24,chassis.y)*step(abs(chassis.x),.57);
    float width=${whiteSlash ? ".054" : model === 2 ? ".196" : model === 0 ? ".208" : ".128"};
    ${model === 5 && !livery ? "width=.038; stripe=abs(chassis.x+.13)+.023;" : ""}
    ${whiteSlash ? "topPanel*=step(chassis.z,-.72)*step(.661,chassis.y);" : ""}
    float centreBand=${whiteSlash ? "1." : "step(.021,stripe)"}*(1.-smoothstep(width-.003,width+.002,stripe))*topPanel;
    ${livery === 4 ? "centreBand=(1.-smoothstep(.034,.041,abs(stripe-.34)))*topPanel;" : livery === 5 ? "centreBand=(1.-smoothstep(.08,.087,abs(chassis.x+.31)))*topPanel;" : livery === 6 ? "centreBand=max(centreBand,(1.-smoothstep(.009,.013,abs(stripe-width-.033)))*topPanel);" : ""}
    ${livery === 7 ? "centreBand=step(.17,stripe)*step(stripe,.45)*mod(floor(stripe*14.)+floor(chassis.z*14.),2.)*topPanel;" : livery === 8 ? "centreBand=(1.-smoothstep(.017,.021,abs(stripe-.15-.09*sin(chassis.z*2.3))))*topPanel;" : ""}
    ${livery === 9 ? "centreBand=(1.-smoothstep(.012,.023,abs(stripe-.27-.085*cos(1.13*chassis.z))))*topPanel;" : livery === 10 ? "centreBand=(1.-smoothstep(.023,.027,abs(stripe-.35*abs(sin(1.26*chassis.z)))))*topPanel;" : ""}
    diffuseColor.rgb=mix(diffuseColor.rgb,${stripeColor},centreBand*${clean ? "0." : ".96"});
    diffuseColor.rgb*=.67+.33*smoothstep(.19,.53,chassis.y);
  `
  }`,
        )
        .replace(
          "#include <opaque_fragment>",
          `
  vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float angle=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
  vec2 coord=vec2(atan(r.z,-r.x)* .15915494+step(r.z,0.),asin(clamp(r.y,-1.,1.))*.31831+.5);
  vec3 sceneryColor=skyGrade(texture2D(scenery,coord,1.).rgb);
  // The broad sky reflection breaks into narrower bands towards the horizon.
  vec3 horizon=skyGrade(texture2D(scenery,vec2(coord.x,.505+.05*r.y),.46).rgb);
  sceneryColor=mix(sceneryColor,horizon,.47*(1.-smoothstep(.07,.54,abs(r.y))));
  float shine=smoothstep(-.12,.055,r.y);
  vec3 reflected=mix(vec3(.018,.021,.025),sceneryColor,shine);
 ${reflectionGLSL}
  ${
    glass
      ? `
    outgoingLight=vec3(.004,.009,.017)+reflected*(.44+angle*.78); diffuseColor.a=.43+.45*angle;
    outgoingLight*=.6+.4*smoothstep(0.,.83,r.y);
    outgoingLight+=vec3(.049,.063,.078)*smoothstep(.85,.99,r.y);
    outgoingLight*=.58+.42*smoothstep(.78,1.35,chassis.y);
  `
      : `

    float fleck=fract(sin(dot(floor(chassis*490.),vec3(21.43,37.61,47.02)))*17453.3);
    // Body-space microflakes use a derivative fade to avoid distant sparkle.
    float detail=1.-smoothstep(.0015,.016,length(fwidth(chassis)));
    float flake2=fract(sin(dot(floor(chassis*1100.),vec3(73.2,17.28,19.68)))*27143.);
    float glint=pow(shineDot,76.)*(1.-treeMix);
    outgoingLight*=.982+.032*fleck+detail*(flake2-.5)*.056;
    outgoingLight+=solarRGB*glint*(.24+detail*.34*fleck);
    float ribbon=exp(-abs(r.y-.19-.042*sin(7.*r.x))*47.);
    outgoingLight+=ribbon*(.032+.12*angle)*skyGrade(vec3(.76,.87,.97));
    outgoingLight+=detail*pow(flake2,19.)*sceneryColor*.142;
    outgoingLight+=vec3(.078,.087,.091)*smoothstep(.976,1.,fleck)*max(r.y,0.);
    // The clear coat picks up narrow horizon highlights as the car turns.
    outgoingLight*=.56+.45*smoothstep(.19,.8,chassis.y);
    outgoingLight*=.71+.29*smoothstep(.13,.79,abs(normal.y)+.3);
    float sideStep=step(.894,abs(chassis.x));
    float doorLine=abs(abs(chassis.z+.083+(.49-chassis.y)*.13)-.766);
    ${model === 4 ? "doorLine=min(doorLine,abs(chassis.z-.012));" : ""}
    float seal=sideStep*(1.-smoothstep(.002,.009,doorLine))*step(${model === 4 ? ".47" : ".26"},chassis.y)*step(chassis.y,${model === 4 ? "1.18" : ".894"});
    outgoingLight*=1.-.89*seal;

    outgoingLight+=reflected*(.068+angle*.48)+horizon*.022;
    outgoingLight+=vec3(.13,.145,.17)*exp(-abs(r.y-.065)*65.);
    outgoingLight+=vec3(.032,.032,.034)*exp(-abs(r.y+.28)*35.);

    outgoingLight+=solarRGB*.068*smoothstep(.97,1.,r.y);
    outgoingLight*=1.-.36*trackPose.w;
  `
  }
  #include <opaque_fragment>`,
        );
  };
  material.customProgramCacheKey = () =>
    glass ? "gp-glass" : "gp-lacquer-" + model + "-" + livery;
}
let shadeTexture;
function underbody(root) {
  if (!shadeTexture) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    function patch(x, y, w, h, alpha, blur) {
      ctx.filter = "blur(" + blur + "px)";
      ctx.fillStyle = "rgba(3,6,13," + alpha + ")";
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h / 2, w, h, w * 0.21);
      ctx.fill();
    }
    patch(128, 256, 148, 342, 0.68, 13);
    patch(128, 256, 147, 343, 0.91, 4);
    for (const x of [52, 204])
      for (const y of [149, 363]) patch(x, y, 28, 46, 0.99, 3);
    shadeTexture = new T.CanvasTexture(canvas);
  }
  const mat = new T.MeshBasicMaterial({
    map: shadeTexture,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -2,
  });
  part(root, new T.PlaneGeometry(3.3, 6.6), mat, 0, 0.033, 0).rotation.x =
    -Math.PI / 2;
}
export function vehicle(index, shade, panorama, kit = [0, 0, 0, 0, 0, 0]) {
  const root = new T.Group(),
    body = new T.Group(),
    wheels = [];
  root.add(body);
  const [alloy, stripe, , lights] = kit;
  const mat = (color, roughness = 0.45, metalness = 0.12) =>
    new T.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      side: T.DoubleSide,
    });
  const enamel = new T.MeshPhysicalMaterial({
      color: paint[shade],
      roughness: 0.185,
      metalness: 0.43,
      clearcoat: 0.96,
      clearcoatRoughness: 0.088,
      side: T.DoubleSide,
    }),
    glass = mat(0x09161f, 0.095, 0.54),
    trim = mat(0x101621),
    tyre = mat(0x0e1014, 0.91),
    rim = mat(
      [
        0xc4ccd5, 0x414652, 0xd88650, 0xffcd47, 0xdbe0eb, 0x74c9ff, 0xde2846,
        0x1ee0a4, 0xff966e, 0xf7fcff, 0xe9ad56, 0x171721,
      ][alloy],
      0.2,
      0.67,
    ),
    disc = mat(0x57646b, 0.5, 0.6);
  const road = {
    trackPose: { value: new T.Vector4() },
    trackSide: { value: new T.Vector3() },
    trackForward: { value: new T.Vector3() },
  };
  lacquer(enamel, panorama, road, false, index, stripe);
  lacquer(glass, panorama, road, true, index);
  glass.transparent = true;
  glass.depthWrite = false;
  glass.opacity = 0.39;
  glass.forceSinglePass = true;
  const cell = tub(index, paint[shade], kit);
  body.add(cell.root);
  cell.root.visible = index !== 3;
  const lip = mat(0x171c21, 0.26, 0.49),
    brass = mat(0xdf9033, 0.34, 0.45);
  const led = new T.MeshBasicMaterial({
      color: [
        0xeaffff, 0x34dbff, 0xffb117, 0xcf7cff, 0x65ffbe, 0xff77a3, 0xfff45f,
        0xff9970, 0x9bb8ff,
      ][lights],
    }),
    red = new T.MeshBasicMaterial({ color: 0xff2538 });
  if (!alloy)
    rim.color.set(
      [
        0x78808c, 0xfafafa, 0x454344, 0xd39a61, 0xb57941, 0x45515e, 0xc3ced2,
        0x283341, 0xe0cf97, 0xd9b580, 0x222735, 0xdde7ef,
      ][index],
    );
  if (index === 1 && !alloy) rim.metalness = 0.21;
  const optics = coachwork({
    body,
    root,
    wheels,
    index,
    enamel,
    glass,
    trim,
    tyre,
    rim,
    disc,
    lip,
    brass,
    led,
    red,
    mat,
    kit,
  });
  // Rolled titanium tips follow each model's outlet shape and spacing.
  const [x, y, z, r, stretch] = [
    [0.711, 0.31, 2.247, 0.095, 1.34],
    [0.094, 0.311, 2.07, 0.074, 1],
    [0.111, 0.481, 2.517, 0.09, 1],
    [0.702, 0.259, 2.163, 0.067, 1.64],
    [0.799, 0.333, 2.5, 0.061, 1],
    [0.11, 0.516, 2.34, 0.095, 1],
    [0.693, 0.301, 2.39, 0.084, 1],
    [0.687, 0.366, 2.35, 0.084, 1],
    [0.141, 0.433, 2.49, 0.084, 1],
    [0.663, 0.279, 2.448, 0.084, 1],
    [0.714, 0.381, 2.27, 0.084, 1],
    [0.33, 0.345, 2.547, 0.084, 1],
  ][index];
  for (const sign of [-1, 1]) {
    for (const [finish, radius, d] of [
      [disc, r, 0],
      [lip, r * 0.82, 0.004],
    ]) {
      part(
        body,
        new T.TorusGeometry(radius, 0.006, 6, 32),
        finish,
        sign * x,
        y,
        z + d,
      ).scale.x = stretch;
    }
    // Underside channels and a satin leading edge on the diffuser vanes.
    const offset = [
      0.36, 0.43, 0.52, 0.39, 0.42, 0.46, 0.36, 0.35, 0.54, 0.34, 0.431, 0.535,
    ][index];
    const base = index === 4 ? 0.265 : 0.142;
    for (const u of [offset, offset + 0.122]) {
      const fin = box(
        body,
        lip,
        sign * u,
        base,
        z - 0.395,
        0.026,
        0.109,
        0.66,
        0.01,
      );
      fin.rotation.x = -0.13;
      box(
        body,
        disc,
        sign * u,
        base - 0.011,
        z - 0.068,
        0.028,
        0.088,
        0.013,
      ).rotation.x = -0.13;
    }
  }
  batch(body);
  const finish = bodyFinish(body, enamel, glass, lip, disc, wheels);
  underbody(root);
  root.traverse((m) => {
    if (m.isMesh && !m.material.transparent) m.receiveShadow = true;
  });
  const flap = index === 11 && !kit[2] ? new T.Group() : null;
  if (flap) {
    body.add(flap);
    flap.position.set(0, 0.826, 2.18);
    box(flap, lip, 0, 0.035, 0.123, 1.873, 0.052, 0.304, 0.021);
    box(flap, red, 0, 0.045, 0.282, 0.721, 0.014, 0.012);
    for (const s of [-1, 1])
      box(flap, lip, s * 0.9, 0.075, 0.12, 0.028, 0.102, 0.309, 0.01);
  }
  const light = lamps(body, optics, led.color);
  return {
    root,
    body,
    wheels,
    cabin: cell.root,
    locate(p, sample, length, shade) {
      road.trackPose.value.set(p.x, p.d, 1 / length, shade);
      road.trackSide.value.copy(sample.right);
      road.trackForward.value.copy(sample.t);
    },
    red,
    finish(p, weather) {
      cell.move(p);
      finish(p, weather);
      if (flap)
        flap.rotation.x =
          -Math.min(1, p.v / 38) * (0.135 + (p.brake ? 0.787 : 0));
    },
    lightColor: led.color,
    glow(brake, boost, turn, blinkSeconds, strength = 0) {
      light(brake, boost, strength);
      optics.indicate(turn, blinkSeconds);
    },
  };
}

let flare;
function lamps(parent, optics, tint) {
  if (!flare) {
    const c = document.createElement("canvas");
    c.width = c.height = 96;
    const ctx = c.getContext("2d"),
      g = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
    for (const [p, a] of [
      [0, 1],
      [0.12, 0.75],
      [0.34, 0.28],
      [0.7, 0.065],
      [1, 0],
    ])
      g.addColorStop(p, "rgba(255,255,255," + a + ")");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 96, 96);
    flare = new T.CanvasTexture(c);
  }
  const glow = (color, opacity) =>
    new T.SpriteMaterial({
      map: flare,
      color,
      opacity,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    });
  const front = glow(tint, optics.strength),
    rear = glow(0xff1608, 0.47),
    jet = glow(0x66eaff, 0);
  for (const side of [-1, 1]) {
    for (const [m, x, y, z, w, h] of [
      [front, ...optics.head],
      [rear, ...optics.tail],
      [jet, ...optics.pipe],
    ]) {
      const sprite = new T.Sprite(m);
      sprite.position.set(x * side, y, z);
      sprite.scale.set(w, h, 1);
      parent.add(sprite);
    }
  }
  return (braking, boost, strength) => {
    front.opacity = optics.strength + 0.34 * strength;
    rear.opacity = braking ? 1 : 0.44 + 0.28 * strength;
    jet.opacity = boost > 0 ? 0.96 : 0;
  };
}
