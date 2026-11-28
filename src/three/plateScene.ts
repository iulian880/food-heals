import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createPlateModel, assemble, disposeModel } from "./plateModel";

export interface SceneState {
  progress: number | null;
  exploded: boolean;
  replay: number;
  angle: number;
}
export function mountPlateScene(
  host: HTMLElement,
  id: string,
  mode: "card" | "showcase" | "detail",
  getState: () => SceneState,
  onFailure: () => void,
) {
  const renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, mode === "card" ? 1.25 : 1.65),
  );
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  host.append(canvas);
  const scene = new T.Scene();
  const pmrem = new T.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  room.dispose();
  pmrem.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.35;
  const camera = new T.PerspectiveCamera(36, 1, 0.1, 40);
  camera.position.set(0, 6.7, 7.7);
  camera.lookAt(0, 0.6, 0);
  scene.add(new T.HemisphereLight("#fff4db", "#716b52", 0.85));
  const key = new T.DirectionalLight("#fff2d4", 2.5);
  key.position.set(-3, 7, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -4;
  key.shadow.camera.right = 4;
  key.shadow.camera.top = 5;
  key.shadow.camera.bottom = -4;
  key.shadow.normalBias = 0.025;
  key.shadow.bias = -0.0003;
  key.shadow.radius = 4;
  scene.add(key);
  const rim = new T.DirectionalLight("#dbe5e7", 1.1);
  rim.position.set(4, 3, -3);
  scene.add(rim);
  const model = createPlateModel(id);
  scene.add(model.root);
  const floorGeo = new T.PlaneGeometry(20, 20),
    floorMat = new T.ShadowMaterial({ opacity: 0.23 });
  const floor = new T.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.16;
  floor.receiveShadow = true;
  scene.add(floor);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let dirty = true,
    disposed = false,
    visible = true,
    current = reduced.matches ? 1 : 0,
    previousTime = performance.now(),
    start = previousTime,
    previousReplay = getState().replay;
  let pointerX = 0,
    pointerY = 0,
    rotation = 0,
    tilt = 0,
    dragging = false,
    lastX = 0,
    dragAngle = 0;
  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.position.set(0, 6.7, 7.7);
    if (camera.aspect < 0.9)
      camera.position.multiplyScalar(0.9 / camera.aspect);
    camera.lookAt(0, 0.6, 0);
    camera.updateProjectionMatrix();
    dirty = true;
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  const visibility = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    dirty = true;
  });
  visibility.observe(host);
  const invalidate = () => {
    dirty = true;
  };
  const scroll = () => {
    if (mode !== "detail") dirty = true;
  };
  const move = (event: PointerEvent) => {
    if (mode === "detail" && dragging) {
      dragAngle += (event.clientX - lastX) * 0.008;
      lastX = event.clientX;
      dirty = true;
    } else if (event.pointerType === "mouse" && !reduced.matches) {
      const r = host.getBoundingClientRect();
      pointerX = ((event.clientX - r.left) / r.width - 0.5) * 0.3;
      pointerY = ((event.clientY - r.top) / r.height - 0.5) * 0.12;
      dirty = true;
    }
  };
  const leave = () => {
    pointerX = pointerY = 0;
    dirty = true;
  };
  const down = (e: PointerEvent) => {
    if (mode !== "detail") return;
    dragging = true;
    lastX = e.clientX;
    host.setPointerCapture(e.pointerId);
  };
  const up = (e: PointerEvent) => {
    dragging = false;
    if (host.hasPointerCapture(e.pointerId))
      host.releasePointerCapture(e.pointerId);
  };
  const lost = (e: Event) => {
    e.preventDefault();
    onFailure();
  };
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  host.addEventListener("pointerdown", down);
  host.addEventListener("pointerup", up);
  host.addEventListener("pointercancel", up);
  canvas.addEventListener("webglcontextlost", lost);
  window.addEventListener("scroll", scroll, { passive: true });
  reduced.addEventListener("change", invalidate);
  document.addEventListener("visibilitychange", invalidate);
  const update = () => {
    if (disposed || !visible || document.hidden || host.closest("[inert]"))
      return;
    const now = performance.now(),
      dt = Math.min((now - previousTime) / 1000, 0.05);
    previousTime = now;
    const state = getState();
    if (state.replay !== previousReplay) {
      previousReplay = state.replay;
      start = now;
      current = 0;
      dragAngle = 0;
      dirty = true;
    }
    let target = mode === "detail" && state.exploded ? 0 : 1;
    if (!reduced.matches) {
      if (mode === "detail")
        target = state.exploded ? 0 : Math.min(1, (now - start) / 2200);
      else if (state.progress !== null) target = state.progress;
      else {
        const bounds = host.getBoundingClientRect();
        target = T.MathUtils.clamp(
          (innerHeight * 0.94 - bounds.top) / (innerHeight * 0.5),
          0,
          1,
        );
      }
    }
    const smoothing = 1 - Math.exp(-dt * 8);
    const nextRotation =
      state.angle +
      dragAngle +
      pointerX +
      (mode === "showcase" ? (target - 0.5) * 0.35 : -0.18);
    const changing =
      Math.abs(target - current) > 0.001 ||
      Math.abs(rotation - nextRotation) > 0.001 ||
      Math.abs(tilt - pointerY) > 0.001;
    if (!dirty && !changing && (current > 0.999 || reduced.matches)) return;
    current = reduced.matches
      ? target
      : T.MathUtils.lerp(current, target, smoothing);
    rotation = reduced.matches
      ? nextRotation
      : T.MathUtils.lerp(rotation, nextRotation, smoothing);
    tilt = T.MathUtils.lerp(tilt, pointerY, smoothing);
    model.root.rotation.y = rotation;
    model.root.rotation.x = tilt;
    assemble(model, current, now / 1000, reduced.matches);
    renderer.render(scene, camera);
    host.dataset.progress = current.toFixed(3);
    host.dataset.rotation = rotation.toFixed(3);
    host.dataset.motion = reduced.matches ? "reduced" : "full";
    dirty = false;
  };
  renderer.setAnimationLoop(update);
  return () => {
    disposed = true;
    renderer.setAnimationLoop(null);
    observer.disconnect();
    visibility.disconnect();
    canvas.removeEventListener("webglcontextlost", lost);
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", leave);
    host.removeEventListener("pointerdown", down);
    host.removeEventListener("pointerup", up);
    host.removeEventListener("pointercancel", up);
    window.removeEventListener("scroll", scroll);
    reduced.removeEventListener("change", invalidate);
    document.removeEventListener("visibilitychange", invalidate);
    disposeModel(model);
    environment.dispose();
    floorGeo.dispose();
    floorMat.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
