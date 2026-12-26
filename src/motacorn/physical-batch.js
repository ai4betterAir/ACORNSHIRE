import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Keep the standard lighting, environment and shadows. Only combine meshes
// whose surface parameters can be supplied exactly as vertex attributes.
function surfaceKind(m) {
  if (
    !m ||
    m.type !== "MeshStandardMaterial" ||
    m.map ||
    m.emissiveMap ||
    m.emissive.getHex() !== 0 ||
    m.transparent ||
    m.alphaTest ||
    m.side !== T.DoubleSide ||
    !m.depthWrite ||
    m.vertexColors ||
    m.flatShading ||
    m.normalMap ||
    m.envMap ||
    m.roughnessMap ||
    m.metalnessMap ||
    m.alphaMap ||
    m.aoMap ||
    m.bumpMap ||
    m.polygonOffset ||
    m.wireframe ||
    m.displacementMap
  )
    return null;
  if (!Object.hasOwn(m, "onBeforeCompile")) return "plain";
  const id = m.customProgramCacheKey();
  return /^moto-finish-[012]$/.test(id) ? id : null;
}

function decorate(shader, pose, depth) {
  if (pose) {
    shader.uniforms.rigMatrices = { value: pose };
    shader.vertexShader =
      `attribute float rigIndex;
 uniform mat4 rigMatrices[${pose.length}];
 ` +
      shader.vertexShader.replace(
        "#include <skinning_vertex>",
        `#include <skinning_vertex>
 transformed=(rigMatrices[int(rigIndex)]*vec4(transformed,1.)).xyz;`,
      );
    if (!depth) {
      // Apply the inverse transpose up to a positive scalar. The standard shader
      // normalises after applying the model-view normal matrix.
      shader.vertexShader = shader.vertexShader.replace(
        "#include <skinnormal_vertex>",
        `#include <skinnormal_vertex>
 mat3 rAxes=mat3(rigMatrices[int(rigIndex)]);
 objectNormal=mat3(cross(rAxes[1],rAxes[2]),cross(rAxes[2],rAxes[0]),cross(rAxes[0],rAxes[1]))*objectNormal;`,
      );
    }
  }
  if (depth) return;
  shader.vertexShader =
    "attribute vec2 surfaceRM; varying vec2 vSurfaceRM;\n" +
    shader.vertexShader.replace(
      "#include <color_vertex>",
      "#include <color_vertex>\nvSurfaceRM=surfaceRM;",
    );
  shader.fragmentShader =
    "varying vec2 vSurfaceRM;\n" +
    shader.fragmentShader
      .replace(
        "#include <roughnessmap_fragment>",
        "#include <roughnessmap_fragment>\nroughnessFactor=vSurfaceRM.x;",
      )
      .replace(
        "#include <metalnessmap_fragment>",
        "#include <metalnessmap_fragment>\nmetalnessFactor=vSurfaceRM.y;",
      );
}

function combine(parent, kind, items, rider) {
  const pieces = [],
    bones = [];
  const base = items[0].material;
  const identity = new T.Matrix4();
  for (const part of items) {
    const m = part.material,
      source = part.geometry;
    const g = new T.BufferGeometry();
    g.setAttribute("position", source.attributes.position);
    g.setAttribute("normal", source.attributes.normal);
    g.setIndex(source.index);
    const n = g.attributes.position.count,
      rgb = new Float32Array(n * 3),
      rm = new Float32Array(n * 2);
    for (let j = 0; j < n; j++) {
      m.color.toArray(rgb, 3 * j);
      rm[2 * j] = m.roughness;
      rm[2 * j + 1] = m.metalness;
    }
    g.setAttribute("color", new T.BufferAttribute(rgb, 3));
    g.setAttribute("surfaceRM", new T.BufferAttribute(rm, 2));
    if (rider) {
      part.updateMatrix();
      const articulated = rider.arms.some((a) =>
        Object.values(a).includes(part),
      );
      const joint =
        articulated || !part.matrix.equals(identity) ? part : part.parent;
      if (!bones.includes(joint)) bones.push(joint);
      g.setAttribute(
        "rigIndex",
        new T.BufferAttribute(new Uint8Array(n).fill(bones.indexOf(joint)), 1),
      );
    }
    pieces.push(g);
  }
  // Stay below WebGL 2's minimum uniform budget even with lighting enabled.
  if (bones.length > 40) return;
  const geometry = mergeGeometries(pieces);
  if (!geometry) return;
  const pose = rider ? bones.map(() => new T.Matrix4()) : null;
  const material = base.clone();
  material.color.setHex(0xffffff);
  material.vertexColors = true;
  const key = "motacorn-physical-" + kind + "-" + bones.length;
  material.customProgramCacheKey = () => key;
  material.onBeforeCompile = (shader, renderer) => {
    base.onBeforeCompile(shader, renderer);
    decorate(shader, pose, false);
  };
  const mesh = new T.Mesh(geometry, material);
  mesh.name = key;
  if (rider) {
    const depth = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking });
    depth.customProgramCacheKey = () => key + "-depth";
    depth.onBeforeCompile = (shader) => decorate(shader, pose, true);
    mesh.customDepthMaterial = depth;
    mesh.castShadow = true;
    // The camera can see the player in the mirror and the main pass.
    // Calculate the pose once per animation update, before either shadow draw.
    const inverse = new T.Matrix4();
    let dirty = true;
    const update = () => {
      if (!dirty) return;
      inverse.copy(parent.matrixWorld).invert();
      for (let j = 0; j < bones.length; j++)
        pose[j].multiplyMatrices(inverse, bones[j].matrixWorld);
      dirty = false;
    };
    mesh.onBeforeRender = mesh.onBeforeShadow = update;
    mesh.frustumCulled = false;
    mesh.userData.invalidate = () => {
      dirty = true;
    };
  }
  for (const part of items) {
    if (bones.includes(part)) part.visible = false;
    else part.removeFromParent();
    part.geometry.dispose();
  }
  parent.add(mesh);
  return mesh;
}

export function batchPhysical(parent, rider = null, changing = []) {
  const groups = new Map(),
    batches = [];
  parent.traverse((part) => {
    if (
      !part.isMesh ||
      part.isInstancedMesh ||
      !part.visible ||
      !part.geometry.index ||
      !part.geometry.attributes.normal ||
      part.receiveShadow ||
      changing.includes(part.material) ||
      part.children.length
    )
      return;
    if (
      !rider &&
      (part.parent !== parent ||
        part.position.lengthSq() ||
        part.quaternion.w !== 1 ||
        part.scale.x !== 1 ||
        part.scale.y !== 1 ||
        part.scale.z !== 1)
    )
      return;
    const kind = surfaceKind(part.material);
    if (!kind) return;
    if (!groups.has(kind)) groups.set(kind, []);
    groups.get(kind).push(part);
  });
  for (const [kind, list] of groups) {
    if (list.length < 2) continue;
    const mesh = combine(parent, kind, list, rider);
    if (mesh) batches.push(mesh);
  }
  if (rider && batches.length) {
    const original = rider.update;
    rider.update = function (pose, roll) {
      original.call(this, pose, roll);
      for (const m of batches) m.userData.invalidate();
    };
  }
  return batches;
}
