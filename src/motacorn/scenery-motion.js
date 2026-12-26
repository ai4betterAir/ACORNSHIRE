import * as T from "three";

// Partition immutable transforms once. Each group has a conservative world
// bound and retains its original draw order. Only upload the changed suffix.
export function instanceWindow(mesh, items) {
  const sets = [];
  const stride = 16;
  for (let a = 0; a < items.length; a += stride) {
    const end = Math.min(items.length, a + stride);
    let x0 = Infinity,
      x1 = -Infinity,
      z0 = Infinity,
      z1 = -Infinity;
    for (let i = a; i < end; i++) {
      const v = items[i].elements;
      x0 = Math.min(x0, v[12]);
      x1 = Math.max(x1, v[12]);
      z0 = Math.min(z0, v[14]);
      z1 = Math.max(z1, v[14]);
    }
    sets.push({ a, end, x0, x1, z0, z1 });
  }
  const slots = new Int32Array(items.length).fill(-1);
  return (p, radius) => {
    let count = 0,
      first = Infinity,
      last = -1;
    const r2 = radius * radius;
    for (const cell of sets) {
      const dx = Math.max(0, cell.x0 - p.x, p.x - cell.x1),
        dz = Math.max(0, cell.z0 - p.z, p.z - cell.z1);
      if (dx * dx + dz * dz >= r2) continue;
      for (let i = cell.a; i < cell.end; i++) {
        const v = items[i].elements;
        if ((v[12] - p.x) ** 2 + (v[14] - p.z) ** 2 >= r2) continue;
        if (slots[count] !== i) {
          mesh.setMatrixAt(count, items[i]);
          slots[count] = i;
          first = Math.min(first, count);
          last = count;
        }
        count++;
      }
    }
    mesh.count = count;
    mesh.visible = count > 0;
    if (last < 0) return;
    // Multiple split-screen cameras can write before a hidden batch uploads.
    // Three merges overlapping ranges on the next actual draw.
    const a = mesh.instanceMatrix;
    if (a.updateRanges.length >= 6) {
      a.clearUpdateRanges();
      a.addUpdateRange(0, a.array.length);
    } else a.addUpdateRange(first * 16, (last + 1 - first) * 16);
    a.needsUpdate = true;
  };
}

// The twelve wisps share one camera-facing quad. All wisps use the same
// artwork and tint. The shader moves their centres with the original phase.
export function hazeBank(texture, centres, opacity, clock) {
  const material = new T.MeshBasicMaterial({
    map: texture,
    opacity,
    transparent: true,
    depthWrite: false,
  });
  const geometry = new T.PlaneGeometry(80, 12);
  const data = centres.flatMap((p, i) => [p.x, p.y, p.z, i]);
  geometry.setAttribute(
    "anchor",
    new T.InstancedBufferAttribute(new Float32Array(data), 4),
  );
  material.onBeforeCompile = (shader) => {
    shader.uniforms.motionClock = clock;
    shader.vertexShader =
      "attribute vec4 anchor;uniform float motionClock;\n" +
      shader.vertexShader.replace(
        "#include <project_vertex>",
        `
    vec3 centre=anchor.xyz;
    centre.x+=sin(motionClock*.11+anchor.w)*10.;
    vec4 mvPosition=viewMatrix*vec4(centre,1.);
    mvPosition.xy+=position.xy;
    gl_Position=projectionMatrix*mvPosition;
   `,
      );
  };
  const patches = new T.InstancedMesh(geometry, material, centres.length);
  patches.frustumCulled = false;
  patches.renderOrder = -1;
  return patches;
}

export function flutter(fabric, clock) {
  fabric.onBeforeCompile = (shader) => {
    shader.uniforms.motionClock = clock;
    shader.vertexShader =
      "uniform float motionClock;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
    #include <begin_vertex>
    float u=position.x+1.65;
    transformed.z=u*.095*sin(4.*u-motionClock*3.6);
   `,
      );
  };
}
