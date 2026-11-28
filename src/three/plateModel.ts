import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export type Ingredient = {
  object: T.Group;
  home: T.Vector3;
  order: number;
  drift: T.Vector3;
  spin: number;
};
export type PlateModel = { root: T.Group; ingredients: Ingredient[] };

/** Authored, deterministic culinary miniatures: all food is actual geometry. */
export function createPlateModel(id: string): PlateModel {
  let seed = [...id].reduce((a, c) => a + c.charCodeAt(0), 94);
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const root = new T.Group();
  const ingredients: Ingredient[] = [];
  const material = (color: string, roughness = 0.48, speckle = false) => {
    const mat = new T.MeshPhysicalMaterial({
      color,
      roughness,
      metalness: 0,
      clearcoat: 0.18,
      clearcoatRoughness: 0.4,
    });
    if (speckle) {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 128;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#b9b9b9";
      ctx.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 2200; i++) {
        const v = Math.floor(75 + random() * 160);
        ctx.fillStyle = `rgba(${v},${v},${v},.5)`;
        ctx.fillRect(random() * 128, random() * 128, 1 + random() * 2, 1);
      }
      const map = new T.CanvasTexture(canvas);
      map.wrapS = map.wrapT = T.RepeatWrapping;
      map.repeat.set(3, 3);
      mat.bumpMap = map;
      mat.map = map;
      map.colorSpace = T.SRGBColorSpace;
      mat.bumpScale = 0.035;
    }
    return mat;
  };
  const ceramic = material("#30392c", 0.38, true);
  const green = material("#234610", 0.6, true),
    lightGreen = material("#587d20", 0.43);
  const cream = material("#f2dfb0", 0.48, true),
    orange = material("#be5815", 0.35, true);
  const char = material("#55351b", 0.8, true),
    gold = material("#a57e37", 0.45);
  const red = material("#b82716", 0.28),
    ruby = material("#9e2849", 0.4, true);
  const avocado = material("#bfd06a", 0.43),
    riceMat = material("#f1e5c9", 0.65);
  const fishMat = material("#cc7147", 0.38, true),
    skinMat = material("#8b693f", 0.6, true);
  const sphereGeo = new T.SphereGeometry(1, 20, 14);
  const vertices = sphereGeo.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i),
      y = vertices.getY(i),
      z = vertices.getZ(i);
    const n = 1 + 0.025 * Math.sin(x * 17 + z * 9) * Math.sin(y * 15 - z * 12);
    vertices.setXYZ(i, x * n, y * n, z * n);
  }
  sphereGeo.computeVertexNormals();
  const mesh = (
    group: T.Group,
    geometry: T.BufferGeometry,
    mat: T.Material,
    position: number[] = [0, 0, 0],
    scale: number[] = [1, 1, 1],
  ) => {
    const m = new T.Mesh(geometry, mat);
    m.position.set(...(position as [number, number, number]));
    m.scale.set(...(scale as [number, number, number]));
    m.castShadow = m.receiveShadow = true;
    group.add(m);
    return m;
  };
  const ellipsoid = (g: T.Group, mat: T.Material, p: number[], s: number[]) =>
    mesh(g, sphereGeo, mat, p, s);
  const round = (
    g: T.Group,
    mat: T.Material,
    p: number[],
    s: number[],
    radius = 0.1,
  ) => mesh(g, new RoundedBoxGeometry(s[0], s[1], s[2], 3, radius), mat, p);
  // Batch small grains, leaves and seeds by material into one draw call per group.
  const batch = (g: T.Group) => {
    const buckets = new Map<T.Material, T.BufferGeometry[]>();
    for (const child of [...g.children])
      if (child instanceof T.Mesh) {
        child.updateMatrix();
        const cloned = child.geometry.clone().applyMatrix4(child.matrix);
        const geo = cloned.index ? cloned.toNonIndexed() : cloned;
        if (geo !== cloned) cloned.dispose();
        const list = buckets.get(child.material) ?? [];
        list.push(geo);
        buckets.set(child.material, list);
        if (child.geometry !== sphereGeo) child.geometry.dispose();
        g.remove(child);
      }
    for (const [mat, geos] of buckets) {
      const combined = mergeGeometries(geos);
      geos.forEach((geo) => geo.dispose());
      if (combined) mesh(g, combined, mat);
    }
  };
  const part = (g: T.Group, x: number, y: number, z: number, order: number) => {
    batch(g);
    g.position.set(x, y, z);
    root.add(g);
    ingredients.push({
      object: g,
      home: g.position.clone(),
      order,
      drift: new T.Vector3(
        (random() - 0.5) * 1.9,
        1.1 + order * 0.42 + random() * 0.6,
        (random() - 0.5) * 1.4,
      ),
      spin: (random() - 0.5) * 1.2,
    });
    return g;
  };
  const profile = [
    [0, -0.08],
    [1.38, -0.08],
    [1.68, -0.015],
    [1.91, 0.12],
    [2.16, 0.25],
    [2.28, 0.28],
    [2.32, 0.25],
    [2.32, 0.2],
    [2.15, 0.18],
    [1.86, 0.055],
    [1.58, 0.015],
    [0, 0.015],
  ].map(([x, y]) => new T.Vector2(x, y));
  mesh(root, new T.LatheGeometry(profile, 96), ceramic);
  for (let i = 0; i < 3; i++) {
    const ring = mesh(
      root,
      new T.TorusGeometry(2.15 + i * 0.045, 0.007, 6, 96),
      i === 0 ? gold : ceramic,
      [0, 0.249 + i * 0.008, 0],
    );
    ring.rotation.x = Math.PI / 2;
  }
  const leaf = (
    g: T.Group,
    x: number,
    y: number,
    z: number,
    size = 0.35,
    turn = 0,
    mat = green,
  ) => {
    const shape = new T.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(-0.58, 0.4, -0.36, 0.85, 0, 1.1);
    shape.bezierCurveTo(0.36, 0.85, 0.58, 0.4, 0, 0);
    const geo = new T.ShapeGeometry(shape, 8);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++)
      pos.setY(
        i,
        Math.sin(-pos.getZ(i) * 2.8) * 0.18 + Math.abs(pos.getX(i)) * 0.12,
      );
    geo.computeVertexNormals();
    const m = mesh(g, geo, mat, [x, y, z], [size, size, size]);
    m.rotation.y = turn;
    const line = new T.LineCurve3(
      new T.Vector3(0, 0.003, 0),
      new T.Vector3(0, 0.1 * size, -1.05 * size),
    );
    const stem = mesh(
      g,
      new T.TubeGeometry(line, 1, 0.005, 4, false),
      lightGreen,
      [x, y, z],
    );
    stem.rotation.y = turn;
  };
  const herb = (x: number, z: number, height = 0.35) => {
    const g = new T.Group();
    for (let i = 0; i < 5; i++)
      leaf(
        g,
        (random() - 0.5) * 0.22,
        height + random() * 0.06,
        (random() - 0.5) * 0.2,
        0.3 + random() * 0.15,
        i * 1.8,
      );
    part(g, x, 0.03, z, 3);
  };
  const puree = (
    mat: T.Material,
    x: number,
    z: number,
    sx: number,
    sz: number,
  ) => {
    const g = new T.Group();
    ellipsoid(g, mat, [0, 0, 0], [sx, 0.08, sz]);
    part(g, x, 0.1, z, 0);
  };
  const droplets = (mat: T.Material) => {
    const g = new T.Group();
    for (let i = 0; i < 12; i++) {
      const angle = i * 0.52;
      const r = 1.5 + random() * 0.25;
      const size = 0.025 + random() * 0.045;
      ellipsoid(
        g,
        mat,
        [Math.sin(angle) * r, 0, Math.cos(angle) * r],
        [size, 0.012, size],
      );
    }
    part(g, 0, 0.13, 0, 3);
  };
  const seeds = (count: number, mat: T.Material, r: number, y: number) => {
    const g = new T.Group();
    for (let i = 0; i < count; i++) {
      const a = random() * Math.PI * 2,
        d = Math.sqrt(random()) * r;
      const m = ellipsoid(
        g,
        mat,
        [Math.cos(a) * d, random() * 0.035, Math.sin(a) * d],
        [0.045, 0.022, 0.085],
      );
      m.rotation.y = random() * Math.PI;
    }
    part(g, 0, y, 0, 3);
  };
  const rice = (x: number, z: number) => {
    const g = new T.Group();
    ellipsoid(g, riceMat, [0, 0.08, 0], [0.66, 0.28, 0.57]);
    for (let i = 0; i < 150; i++) {
      const a = random() * Math.PI * 2,
        r = Math.sqrt(random());
      const m = ellipsoid(
        g,
        riceMat,
        [
          Math.cos(a) * r * 0.62,
          0.08 + Math.sqrt(1 - r * r) * 0.27,
          Math.sin(a) * r * 0.54,
        ],
        [0.045, 0.028, 0.08],
      );
      m.rotation.y = random() * Math.PI;
    }
    part(g, x, 0.08, z, 0);
  };
  const broccoli = (x: number, z: number) => {
    const g = new T.Group();
    const stem = mesh(
      g,
      new T.CylinderGeometry(0.055, 0.08, 0.48, 8),
      lightGreen,
      [0, 0.22, 0],
    );
    stem.rotation.z = 0.4;
    for (let j = 0; j < 6; j++) {
      const a = j * 1.3;
      const px = Math.cos(a) * 0.16,
        pz = Math.sin(a) * 0.16;
      ellipsoid(g, green, [px, 0.48 + random() * 0.07, pz], [0.17, 0.14, 0.16]);
      for (let k = 0; k < 10; k++)
        ellipsoid(
          g,
          green,
          [
            px + (random() - 0.5) * 0.23,
            0.57 + random() * 0.06,
            pz + (random() - 0.5) * 0.23,
          ],
          [0.045, 0.045, 0.045],
        );
    }
    part(g, x, 0.06, z, 2);
  };
  const fillet = (salmon: boolean, x: number, z: number) => {
    const g = new T.Group();
    const body = round(
      g,
      salmon ? fishMat : cream,
      [0, 0.18, 0],
      [0.89, 0.35, 1.3],
      0.13,
    );
    const deform = (geometry: T.BufferGeometry) => {
      const pos = geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i),
          y = pos.getY(i),
          z = pos.getZ(i);
        pos.setXYZ(
          i,
          x * (0.86 + 0.14 * Math.cos(z * 3)) + Math.sin(z * 3) * 0.025,
          y + Math.cos(x * 4) * Math.cos(z * 2) * 0.035,
          z,
        );
      }
      geometry.computeVertexNormals();
    };
    deform(body.geometry);
    body.rotation.y = -0.24;
    const top = round(
      g,
      salmon ? orange : skinMat,
      [0, 0.36, 0],
      [0.86, 0.06, 1.26],
      0.04,
    );
    deform(top.geometry);
    top.rotation.y = -0.24;
    for (let i = 0; i < 11; i++) {
      const curve = new T.CatmullRomCurve3([
        new T.Vector3(-0.36, 0.398, -0.53 + i * 0.095),
        new T.Vector3(0, 0.408, -0.46 + i * 0.095),
        new T.Vector3(0.34, 0.398, -0.51 + i * 0.095),
      ]);
      const stripe = mesh(
        g,
        new T.TubeGeometry(curve, 12, 0.009, 4, false),
        i % 3 === 0 ? char : salmon ? cream : char,
      );
      stripe.rotation.y = -0.24;
    }
    for (let i = 0; i < 55; i++)
      ellipsoid(
        g,
        char,
        [(random() - 0.5) * 0.72, 0.405, (random() - 0.5) * 1.1],
        [0.012 + random() * 0.022, 0.005, 0.013],
      );
    part(g, x, 0.08, z, 1);
  };
  const carrot = (x: number, z: number, angle: number) => {
    const g = new T.Group();
    const c = mesh(g, new T.ConeGeometry(0.16, 1.15, 16), orange, [0, 0.13, 0]);
    c.rotation.x = Math.PI / 2;
    c.rotation.z = 0.1;
    for (let i = 0; i < 6; i++)
      leaf(g, 0.02, 0.18, -0.57, 0.3, i * 1.1, lightGreen);
    g.rotation.y = angle;
    part(g, x, 0.07, z, 2);
  };
  const tomato = (x: number, z: number) => {
    const g = new T.Group();
    ellipsoid(g, red, [0, 0.18, 0], [0.27, 0.21, 0.26]);
    for (let i = 0; i < 5; i++) leaf(g, 0, 0.39, 0, 0.17, i * 1.256);
    part(g, x, 0.04, z, 2);
  };
  const avocadoFan = (x: number, z: number) => {
    for (let i = 0; i < 6; i++) {
      const g = new T.Group();
      const edge = mesh(
        g,
        new T.TorusGeometry(0.45, 0.09, 10, 24, Math.PI * 0.9),
        green,
      );
      edge.rotation.x = Math.PI / 2;
      edge.scale.y = 1.4;
      const flesh = mesh(
        g,
        new T.TorusGeometry(0.41, 0.105, 10, 24, Math.PI * 0.9),
        avocado,
        [0, 0.02, 0],
      );
      flesh.rotation.x = Math.PI / 2;
      flesh.scale.y = 1.4;
      part(g, x + i * 0.09, 0.22 + i * 0.025, z + i * 0.12, 2);
    }
  };
  const chickpeas = (x: number, z: number, mat = cream) => {
    const g = new T.Group();
    for (let i = 0; i < 30; i++) {
      const a = random() * 6.28,
        r = Math.sqrt(random()) * 0.5;
      ellipsoid(
        g,
        mat,
        [Math.cos(a) * r, 0.07 + random() * 0.13, Math.sin(a) * r],
        [0.07, 0.065, 0.073],
      );
    }
    part(g, x, 0.08, z, 1);
  };

  if (id.includes("pumpkin")) {
    const bowlProfile = [
      [0, 0.02],
      [1.15, 0.02],
      [1.47, 0.28],
      [1.61, 0.63],
      [1.65, 0.68],
      [1.69, 0.66],
      [1.65, 0.35],
      [1.49, 0.04],
      [1.2, -0.1],
      [0, -0.1],
    ].map(([x, y]) => new T.Vector2(x, y));
    mesh(root, new T.LatheGeometry(bowlProfile, 80), ceramic);
    const soup = new T.Group();
    mesh(soup, new T.CylinderGeometry(1.55, 1.42, 0.1, 80), orange);
    part(soup, 0, 0.52, 0, 0);
    const swirl = new T.Group();
    const points = [];
    for (let i = 0; i < 100; i++) {
      const a = i * 0.145,
        r = 0.08 + i * 0.009;
      points.push(new T.Vector3(Math.cos(a) * r, 0.0, Math.sin(a) * r));
    }
    mesh(
      swirl,
      new T.TubeGeometry(new T.CatmullRomCurve3(points), 100, 0.023, 7, false),
      cream,
    );
    part(swirl, 0, 0.581, 0, 1);
    seeds(27, green, 1.15, 0.61);
    herb(0.3, -0.22, 0.61);
    droplets(lightGreen);
  } else if (id.includes("salmon")) {
    rice(-0.73, 0.25);
    fillet(true, 0.58, -0.15);
    broccoli(-0.75, -0.84);
    broccoli(-0.18, -1.1);
    broccoli(0.85, 0.91);
    herb(0.43, 0.18, 0.57);
    droplets(lightGreen);
  } else if (id.includes("sea-bass")) {
    puree(cream, -0.25, 0.1, 1.2, 0.83);
    fillet(false, 0.05, 0.12);
    carrot(-0.9, -0.65, -0.4);
    carrot(0.95, -0.3, 0.3);
    puree(orange, 0.82, 0.8, 0.39, 0.3);
    herb(0.15, 0.04, 0.6);
    droplets(lightGreen);
  } else if (id.includes("chicken")) {
    puree(cream, 0, 0.35, 1.25, 0.8);
    for (let i = 0; i < 5; i++) {
      const g = new T.Group();
      round(g, cream, [0, 0.1, 0], [0.22, 0.25, 0.91], 0.07);
      round(g, skinMat, [0, 0.25, 0], [0.22, 0.08, 0.9], 0.04);
      part(g, -0.53 + i * 0.27, 0.15, 0.15 + i * 0.07, 1);
    }
    tomato(-1, -0.55);
    tomato(-0.5, -0.95);
    broccoli(1, -0.65);
    herb(0.5, 0.4, 0.52);
    droplets(gold);
  } else if (id.includes("sweet-potato")) {
    rice(-0.45, 0.4);
    avocadoFan(-0.85, -0.7);
    for (let i = 0; i < 12; i++) {
      const g = new T.Group();
      const cube = round(g, orange, [0, 0, 0], [0.3, 0.25, 0.3], 0.045);
      cube.rotation.y = random() * 2;
      part(
        g,
        0.45 + random() * 0.7,
        0.24 + random() * 0.1,
        -0.65 + random() * 0.8,
        1,
      );
    }
    chickpeas(0.2, 0.9);
    tomato(-1.1, 0.65);
    herb(1, 0.5, 0.38);
    droplets(cream);
  } else if (id.includes("beet")) {
    puree(ruby, -0.4, 0.1, 1.1, 1);
    chickpeas(0.6, 0.4);
    fillet(false, 0.35, -0.65);
    for (let i = 0; i < 5; i++) herb(-0.8 + i * 0.26, 0.5, 0.24);
    droplets(gold);
  } else if (id.includes("tofu")) {
    rice(0, 0);
    for (let i = 0; i < 8; i++) {
      const g = new T.Group();
      round(g, cream, [0, 0, 0], [0.36, 0.3, 0.36], 0.05);
      round(g, skinMat, [0, 0.16, 0], [0.33, 0.025, 0.33], 0.02);
      part(
        g,
        (i % 3) * 0.4 - 0.4,
        0.38 + Math.floor(i / 3) * 0.05,
        Math.floor(i / 3) * 0.4 - 0.5,
        1,
      );
    }
    chickpeas(-0.9, -0.25, lightGreen);
    broccoli(0.95, 0.25);
    herb(0, 0, 0.8);
    seeds(25, gold, 1.1, 0.64);
  } else {
    const g = new T.Group();
    round(g, char, [0, 0, 0], [1.6, 0.19, 0.95], 0.16);
    round(g, cream, [0, 0.08, 0], [1.5, 0.1, 0.86], 0.15);
    for (let i = 0; i < 35; i++)
      ellipsoid(
        g,
        skinMat,
        [(random() - 0.5) * 1.3, 0.14, (random() - 0.5) * 0.7],
        [0.03, 0.006, 0.026],
      );
    part(g, 0, 0.15, 0, 0);
    avocadoFan(-0.6, -0.42);
    const egg = new T.Group();
    ellipsoid(egg, riceMat, [0, 0, 0], [0.48, 0.12, 0.4]);
    ellipsoid(egg, orange, [0.02, 0.09, 0], [0.21, 0.13, 0.2]);
    part(egg, 0.45, 0.49, 0.2, 2);
    tomato(-1, 0.68);
    herb(0.3, -0.2, 0.57);
    droplets(lightGreen);
  }
  // Model geometries own their buffers after batching.
  sphereGeo.dispose();
  // Dispose unused palette materials as well as used resources when the scene leaves view.
  root.userData.palette = [
    ceramic,
    green,
    lightGreen,
    cream,
    orange,
    char,
    gold,
    red,
    ruby,
    avocado,
    riceMat,
    fishMat,
    skinMat,
  ];
  return { root, ingredients };
}

export function assemble(
  model: PlateModel,
  progress: number,
  time: number,
  reduced: boolean,
) {
  for (const p of model.ingredients) {
    const t = T.MathUtils.clamp((progress - p.order * 0.12) / 0.58, 0, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    const lift = 1 - eased;
    p.object.position.copy(p.home).addScaledVector(p.drift, lift);
    if (!reduced && lift > 0.01)
      p.object.position.y +=
        Math.sin(time * 1.5 + p.order + p.home.x * 2) * 0.055 * lift;
    p.object.rotation.x = p.spin * lift * 0.35;
    p.object.rotation.z = p.spin * lift * 0.25;
  }
}

export function disposeModel(model: PlateModel) {
  const geometries = new Set<T.BufferGeometry>(),
    materials = new Set<T.Material>(model.root.userData.palette),
    textures = new Set<T.Texture>();
  model.root.traverse((o) => {
    if (o instanceof T.Mesh) {
      geometries.add(o.geometry);
      (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) =>
        materials.add(m),
      );
    }
  });
  for (const m of materials)
    for (const value of Object.values(m))
      if (value instanceof T.Texture) textures.add(value);
  textures.forEach((t) => t.dispose());
  materials.forEach((m) => m.dispose());
  geometries.forEach((g) => g.dispose());
}
