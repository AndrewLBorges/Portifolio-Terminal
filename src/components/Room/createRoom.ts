import {
    Color,
  Fog,
  HemisphereLight,
  Material,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Raycaster,
  Scene,
  SpotLight,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { createComputer, GLASS, GLASS_CENTER } from './computer';
import { createDisks, DiskInfo } from './disks';
import { createKeyboard } from './keyboard';
import { projectOntoPlane } from './projection';

/** Where the camera looks, from how far, and from which angle. */
type Pose = { target: Vector3; distance: number; turn: number; tilt: number };

type PoseName = 'glass' | 'desk' | 'close';

const FIELD_OF_VIEW = 32;
const MAX_TURN = 0.75;
const MIN_TILT = 0;
const MAX_TILT = 0.6;

export type Room = {
  /** Moves back into the screen, then calls back. */
  leave: (onLeft: () => void) => void;
  enter: () => void;
  renameDisks: (disks: DiskInfo[]) => void;
  dispose: () => void;
};

/**
 * Builds the 3D room inside `host`, and keeps `screen` (the terminal's
 * element) drawn over the monitor's glass. Throws if WebGL isn't available.
 */
export const createRoom = (
  host: HTMLElement,
  screen: HTMLElement,
  projects: DiskInfo[],
  onDiskInserted: (slug: string) => void
): Room => {
  const renderer = new WebGLRenderer({ antialias: true });
  const canvas = renderer.domElement;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  canvas.style.cssText = 'display:block;touch-action:none;cursor:grab';
  host.append(canvas);

  const scene = new Scene();
  scene.background = new Color('#1a1230');
  const fog = new Fog('#1a1230', 1, 2);
  scene.fog = fog;
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 80);

  const plastic = new MeshStandardMaterial({ color: '#d8cdac', roughness: 0.62 });
  const computer = createComputer(plastic);
  const keyboard = createKeyboard(plastic);
  keyboard.group.position.set(-0.3, 0, 4.4);
  keyboard.group.rotation.x = 0.05;

  const listeners = new AbortController();
  const { signal } = listeners;

  let busyTimer = 0;
  const blinkActivity = (milliseconds: number) => {
    computer.setBusy(true);
    clearTimeout(busyTimer);
    busyTimer = window.setTimeout(() => {
      computer.setBusy(false);
      wake();
    }, milliseconds);
  };

  const disks = createDisks(projects, (slug) => {
    blinkActivity(1200);
    onDiskInserted(slug);
    if (poseName !== 'glass') goTo('close');
  });

  const desk = new Mesh(
    new PlaneGeometry(60, 26),
    new MeshStandardMaterial({ color: '#7a5636', roughness: 0.75 })
  );
  desk.rotation.x = -Math.PI / 2;
  desk.position.z = 7;
  desk.receiveShadow = true;
  const wall = new Mesh(
    new PlaneGeometry(60, 30),
    new MeshStandardMaterial({ color: '#3d3270', roughness: 1 })
  );
  wall.position.set(0, 10, -5);
  wall.receiveShadow = true;

  const lamp = new SpotLight('#fff0d8', 560, 40, 0.66, 0.8);
  lamp.position.set(-7, 11, 9);
  lamp.target.position.set(0.5, 2, 1);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(2048, 2048);
  lamp.shadow.radius = 4;
  lamp.shadow.bias = -0.0005;
  lamp.shadow.normalBias = 0.03;
  // The screen lights up what is in front of it
  const glow = new PointLight('#8f74ff', 4, 8);
  glow.position.set(0, 3.6, 3.7);

  scene.add(
    computer.group, keyboard.group, disks.group, desk, wall,
    new HemisphereLight('#b0a6e6', '#5a4632', 1.1),
    lamp, lamp.target, glow
  );

  const glassMatrix = new Matrix4().makeTranslation(
    GLASS_CENTER.x, GLASS_CENTER.y, GLASS_CENTER.z
  );
  const glassTarget = new Vector3(GLASS_CENTER.x, GLASS_CENTER.y, GLASS_CENTER.z);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const viewport = { width: 1, height: 1 };
  const layout = { width: 1, height: 1 };

  const getPose = (name: PoseName): Pose => {
    const slope = Math.tan((FIELD_OF_VIEW * Math.PI) / 360) * 2;
    const forHeight = (height: number) => height / slope;
    const forWidth = (width: number) => width / (slope * camera.aspect);
    const fit = (width: number, height: number) =>
      Math.max(forWidth(width), forHeight(height));
    const narrow = viewport.width < 760;

    switch (name) {
      case 'glass':
        // Close enough for the glass to cover the whole window
        return {
          target: glassTarget,
          distance: Math.min(forWidth(GLASS.width), forHeight(GLASS.height)) * 0.98,
          turn: 0,
          tilt: 0,
        };
      case 'close':
        return {
          // Wide windows leave room for the note hanging off the right edge
          target: glassTarget.clone().setX(narrow ? 0 : 0.35),
          distance: narrow ? fit(4.15, 3.3) : fit(5.7, 3.7),
          turn: 0,
          tilt: 0,
        };
      case 'desk':
        return {
          target: new Vector3(0, 2.75, 2),
          distance: narrow ? fit(7.6, 7) : fit(9.4, 8),
          turn: 0.36,
          tilt: 0.2,
        };
    }
  };

  let poseName: PoseName = 'desk';
  let pose: Pose = getPose('glass');
  const look = { turn: 0, tilt: 0 };
  let onArrive: (() => void) | undefined;
  let frame = 0;
  let previous = 0;

  const clamp = (value: number, min: number, max: number) =>
    Math.min(max, Math.max(min, value));

  /** Moves the camera towards its goal; returns whether it is still moving. */
  const moveCamera = (seconds: number): boolean => {
    const goal = getPose(poseName);
    goal.turn = clamp(goal.turn + look.turn, -MAX_TURN, MAX_TURN);
    goal.tilt = clamp(goal.tilt + look.tilt, MIN_TILT, MAX_TILT);

    const step = reducedMotion ? 1 : 1 - Math.exp(-seconds * 4.5);
    const target = pose.target.clone().lerp(goal.target, step);
    pose = {
      target,
      distance: pose.distance + (goal.distance - pose.distance) * step,
      turn: pose.turn + (goal.turn - pose.turn) * step,
      tilt: pose.tilt + (goal.tilt - pose.tilt) * step,
    };

    const remaining =
      target.distanceTo(goal.target) +
      Math.abs(goal.distance - pose.distance) +
      Math.abs(goal.turn - pose.turn) +
      Math.abs(goal.tilt - pose.tilt);
    if (remaining < 0.004) pose = goal;

    const flat = Math.cos(pose.tilt) * pose.distance;
    camera.position.set(
      pose.target.x + Math.sin(pose.turn) * flat,
      pose.target.y + Math.sin(pose.tilt) * pose.distance,
      pose.target.z + Math.cos(pose.turn) * flat
    );
    camera.lookAt(pose.target);
    camera.updateMatrixWorld();
    // Narrow windows see the desk from further away; keep the computer clear
    fog.near = pose.distance + 3;
    fog.far = pose.distance + 22;
    return pose !== goal;
  };

  const render = (seconds: number): boolean => {
    const moving = moveCamera(seconds);
    const typing = keyboard.update(seconds);
    const loading = disks.update(reducedMotion ? 10 : seconds);
    screen.style.transform = projectOntoPlane(
      camera, glassMatrix, GLASS, layout, viewport
    );
    renderer.render(scene, camera);

    if (!moving && onArrive) {
      const arrived = onArrive;
      onArrive = undefined;
      arrived();
      return false;
    }
    return moving || typing || loading;
  };

  // Only draws while something moves, to spare the visitor's battery
  const tick = (time: number) => {
    const seconds = Math.min((time - previous) / 1000, 0.05);
    previous = time;
    frame = 0;
    if (render(seconds)) frame = requestAnimationFrame(tick);
  };
  const wake = () => {
    if (frame || signal.aborted) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const goTo = (name: PoseName) => {
    poseName = name;
    look.turn = look.tilt = 0;
    wake();
  };

  const resize = () => {
    viewport.width = window.innerWidth;
    viewport.height = window.innerHeight;
    // Small windows get a lower resolution, so the text stays readable
    layout.width = viewport.width < 760 ? 440 : 880;
    layout.height = (layout.width * GLASS.height) / GLASS.width;
    screen.style.width = `${layout.width}px`;
    screen.style.height = `${layout.height}px`;
    disks.place(viewport.width < 760);
    camera.aspect = viewport.width / viewport.height;
    camera.updateProjectionMatrix();
    renderer.setSize(viewport.width, viewport.height);
    wake();
  };

  let drag: { x: number; y: number; moved: boolean } | undefined;

  /** The disk under the pointer. */
  const pickDisk = (event: PointerEvent): string | undefined => {
    const pointer = new Vector2(
      (event.clientX / viewport.width) * 2 - 1,
      1 - (event.clientY / viewport.height) * 2
    );
    const raycaster = new Raycaster();
    raycaster.setFromCamera(pointer, camera);
    // Anything in front of a disk blocks it
    return disks.find(raycaster.intersectObjects(scene.children)[0]?.object);
  };

  window.addEventListener('resize', resize, { signal });
  window.addEventListener('blur', () => { keyboard.releaseAll(); wake(); }, { signal });
  window.addEventListener(
    'keydown',
    (event) => {
      keyboard.press(event.code, true);
      if (event.key === 'Enter') {
        blinkActivity(350);
      }
      wake();
    },
    { signal, capture: true }
  );
  window.addEventListener(
    'keyup',
    (event) => { keyboard.press(event.code, false); wake(); },
    { signal, capture: true }
  );

  // Using the screen leans in; clicking anywhere else leans back
  screen.addEventListener(
    'click',
    () => { if (poseName === 'desk') goTo('close'); },
    { signal }
  );
  // Keeps the focus in the terminal
  canvas.addEventListener('mousedown', (event) => event.preventDefault(), { signal });
  canvas.addEventListener(
    'pointerdown',
    (event) => {
      drag = { x: event.clientX, y: event.clientY, moved: false };
      canvas.setPointerCapture(event.pointerId);
      canvas.style.cursor = 'grabbing';
    },
    { signal }
  );
  canvas.addEventListener(
    'pointermove',
    (event) => {
      if (poseName === 'glass') return;
      if (!drag) {
        const disk = pickDisk(event);
        disks.hover(disk);
        canvas.style.cursor = disk ? 'pointer' : 'grab';
        wake();
        return;
      }
      const x = event.clientX - drag.x;
      const y = event.clientY - drag.y;
      if (!drag.moved && Math.hypot(x, y) < 5) return;
      drag = { x: event.clientX, y: event.clientY, moved: true };

      const base = getPose(poseName);
      look.turn = clamp(look.turn - x * 0.005, -MAX_TURN - base.turn, MAX_TURN - base.turn);
      look.tilt = clamp(look.tilt + y * 0.004, MIN_TILT - base.tilt, MAX_TILT - base.tilt);
      wake();
    },
    { signal }
  );
  const endDrag = (event: PointerEvent) => {
    if (event.type === 'pointerup' && drag && !drag.moved && poseName !== 'glass') {
      const disk = pickDisk(event);
      if (disk) {
        disks.hover(undefined);
        disks.toggle(disk);
        wake();
      } else if (poseName === 'close') {
        goTo('desk');
      }
    }
    drag = undefined;
    canvas.style.cursor = 'grab';
  };
  canvas.addEventListener('pointerup', endDrag, { signal });
  canvas.addEventListener('pointercancel', endDrag, { signal });

  // The labels are handwritten, once the font is here
  document.fonts
    .load("40px 'Gochi Hand'")
    .then(() => { disks.redraw(); wake(); })
    .catch(() => {});

  screen.style.transformOrigin = '0 0';
  resize();
  pose = getPose('glass');
  // Already in place before the page switches over
  render(0);

  return {
    enter: () => { onArrive = undefined; goTo('desk'); },
    renameDisks: (renamed) => { disks.rename(renamed); wake(); },
    leave: (onLeft) => { onArrive = onLeft; goTo('glass'); },
    dispose: () => {
      cancelAnimationFrame(frame);
      clearTimeout(busyTimer);
      listeners.abort();
      for (const property of ['transform', 'transform-origin', 'width', 'height']) {
        screen.style.removeProperty(property);
      }
      scene.traverse((object) => {
        if (!(object instanceof Mesh)) return;
        object.geometry.dispose();
        (object.material as Material).dispose();
      });
      disks.dispose();
      lamp.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
};
