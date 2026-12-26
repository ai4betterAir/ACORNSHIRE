import * as T from "three";

// Project a reduced-resolution view of the cars and lights onto the local
// tangent plane. The sky and distant shore already have an environment map.
export function reflectionPass(renderer, scene, road, point) {
  const eye = new T.PerspectiveCamera(),
    target = new T.WebGLRenderTarget(1, 1);
  eye.layers.set(2);
  const matrix = new T.Matrix4(),
    normal = new T.Vector3(),
    direction = new T.Vector3();
  const uniforms = (road.userData.mirror = {
    mirrorProjection: { value: matrix },
    mirrorFrame: { value: target.texture },
    mirrorGain: { value: 0 },
  });
  const tint = new T.Color();
  let frame = 0;
  return {
    dispose() {
      target.dispose();
    },
    render(camera, p, options, split, menu, night, factor, reviewing = false) {
      const wet = options.weather === "Rain";
      const enabled =
        (wet || night) &&
        !menu &&
        options.quality !== "Economy" &&
        factor > 0.81;
      if (!enabled) {
        uniforms.mirrorGain.value = 0;
        return;
      }
      // Keep the projection and texture from the same frame at reduced cadence.
      if (
        !reviewing &&
        !split &&
        options.quality !== "High" &&
        uniforms.mirrorGain.value > 0 &&
        ++frame % 2
      )
        return;
      const width = options.quality === "High" ? 768 : 384;
      target.setSize(width, Math.min(592, Math.round(width / camera.aspect)));
      const pos = point(p.d),
        tangent = point(p.d + 1).sub(pos);
      normal.crossVectors(point(p.d, 1).sub(pos), tangent).normalize();
      camera.updateMatrixWorld();
      eye.position.copy(camera.position).sub(pos).reflect(normal).add(pos);
      camera.getWorldDirection(direction).reflect(normal);
      eye.up.set(0, 1, 0).applyQuaternion(camera.quaternion).reflect(normal);
      eye.lookAt(direction.add(eye.position));
      eye.projectionMatrix.copy(camera.projectionMatrix);
      eye.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
      eye.updateMatrixWorld();
      matrix.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse);
      const oldTarget = renderer.getRenderTarget(),
        alpha = renderer.getClearAlpha();
      renderer.getClearColor(tint);
      renderer.setRenderTarget(target);
      renderer.setClearColor(0, 0);
      renderer.render(scene, eye);
      renderer.setRenderTarget(oldTarget);
      renderer.setClearColor(tint, alpha);
      uniforms.mirrorGain.value = wet ? 0.61 : 0.27;
    },
  };
}
export function mirrorShader(shader, material) {
  Object.assign(shader.uniforms, material.userData.mirror);
  shader.vertexShader =
    "uniform mat4 mirrorProjection;varying vec4 mirrorCoord;\n" +
    shader.vertexShader.replace(
      "#include <project_vertex>",
      "#include <project_vertex>\nmirrorCoord=mirrorProjection*modelMatrix*vec4(transformed,1.);",
    );
  shader.fragmentShader =
    "uniform float mirrorGain;uniform sampler2D mirrorFrame;varying vec4 mirrorCoord;\n" +
    shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
    if(mirrorGain>0. && mirrorCoord.w>.1){
     vec2 q=mirrorCoord.xy/mirrorCoord.w*.5+.5;
     q+=((grain.rg-.075)*vec2(.012,.052)+(mineral.xy-.5)*vec2(.009,.035))*(1.-filmDepth*.81);
     vec2 bounds=smoothstep(vec2(.0),vec2(.026),min(q,1.-q));
     vec4 echo=texture2D(mirrorFrame,q);
     float weight=mirrorGain*bounds.x*bounds.y*clamp(.37+3.*(grain.r-.061)+1.4*cloudy+.61*filmDepth,.18,1.);
     outgoingLight=outgoingLight*(1.-echo.a*weight)+echo.rgb*weight;
    }
    #include <opaque_fragment>`,
    );
}
