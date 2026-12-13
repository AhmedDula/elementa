import * as THREE from "three";
import type { ChemicalElement } from "@/app/(site)/data/elements";
import { colorFor } from "@/lib/table/palette";

export type AtomSceneHandle = {
  setScroll: (progress: number) => void;
  dispose: () => void;
};

type Options = { reducedMotion?: boolean };

// The Bohr model, honestly labelled: shells and electron counts from the data,
// with the electrons spread evenly around each ring. It is a diagram in 3D, not
// a quantum picture, and the page says so.
export const mountAtomScene = (
  canvas: HTMLCanvasElement,
  element: ChemicalElement,
  { reducedMotion = false }: Options = {}
): AtomSceneHandle => {
  const accent = new THREE.Color(colorFor(element.category));

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 3.2, 9);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x0b111c, 1.4));

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(4, 6, 6);
  scene.add(key);

  const group = new THREE.Group();
  scene.add(group);

  const nucleus = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 32, 24),
    new THREE.MeshStandardMaterial({
      color: accent,
      roughness: 0.35,
      metalness: 0.25,
      emissive: accent.clone().multiplyScalar(0.18),
    })
  );
  group.add(nucleus);

  const shells = element.shells.length ? element.shells : [1];
  const rings: THREE.Mesh[] = [];
  const electrons: { mesh: THREE.Mesh; radius: number; speed: number; offset: number }[] = [];

  shells.forEach((count, index) => {
    const radius = 1.15 + index * 0.78;

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.012, 8, 96),
      new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.35 })
    );
    ring.rotation.x = Math.PI / 2 + index * 0.18;
    ring.rotation.y = index * 0.22;
    group.add(ring);
    rings.push(ring);

    // Capped at 12 so a seven-shell element does not turn into a swarm.
    const visible = Math.min(count, 12);
    for (let i = 0; i < visible; i += 1) {
      const electron = new THREE.Mesh(
        new THREE.SphereGeometry(0.042, 12, 10),
        new THREE.MeshStandardMaterial({
          color: new THREE.Color("#ffffff"),
          emissive: accent,
          emissiveIntensity: 0.5,
          roughness: 0.4,
        })
      );
      group.add(electron);
      electrons.push({
        mesh: electron,
        radius,
        speed: 0.5 / (index + 1) + 0.12,
        offset: (i / visible) * Math.PI * 2,
      });
    }
  });

  const maxRadius = 1.15 + (shells.length - 1) * 0.78;

  let scrollProgress = 0;
  let frame = 0;
  let visible = true;
  let distanceScale = 1;

  const resize = () => {
    const width = canvas.clientWidth || 1;
    const height = canvas.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    distanceScale = camera.aspect < 1 ? 1 + (1 - camera.aspect) * 1.2 : 1;
    // On a phone the model sits in its own square, so shrink it until the
    // outermost shell fits inside the frame instead of being cropped.
    group.scale.setScalar(
      width < height ? Math.min(1, 3.05 / (maxRadius * 1.12)) : 1
    );
    camera.updateProjectionMatrix();
  };

  const render = (elapsed: number) => {
    const tilt = 0.35 + scrollProgress * 0.5;

    group.rotation.y = elapsed * 0.18 + scrollProgress * 0.6;
    group.rotation.x = Math.sin(elapsed * 0.25) * 0.06;

    electrons.forEach((electron) => {
      const angle = electron.offset + elapsed * electron.speed;
      electron.mesh.position.set(
        Math.cos(angle) * electron.radius,
        Math.sin(angle) * electron.radius * Math.sin(tilt),
        Math.sin(angle) * electron.radius * Math.cos(tilt)
      );
    });

    camera.position.set(0, 3.2 * distanceScale, (9 - scrollProgress * 2.4) * distanceScale);
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  };

  const clock = new THREE.Clock();

  const loop = () => {
    frame = requestAnimationFrame(loop);
    if (!visible) return;
    render(clock.getElapsedTime());
  };

  const onVisibility = () => {
    visible = document.visibilityState === "visible";
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  document.addEventListener("visibilitychange", onVisibility);

  if (reducedMotion) {
    render(0);
  } else {
    loop();
  }

  return {
    setScroll: (progress: number) => {
      scrollProgress = Math.min(Math.max(progress, 0), 1);
      if (reducedMotion) render(0);
    },
    dispose: () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });

      scene.clear();
      renderer.dispose();
    },
  };
};
