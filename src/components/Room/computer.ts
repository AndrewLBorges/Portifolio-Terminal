import {
  BoxGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Material,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Path,
  PlaneGeometry,
  Shape,
  SphereGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { glyphs, GLYPH_HEIGHT, GLYPH_WIDTH } from '../Banner/glyphs';
import { colors } from '../colors';

/** The glass, in scene units (about 10 cm each). The desk is at y = 0. */
export const GLASS = { width: 4, height: 3 };
export const GLASS_CENTER = { x: 0, y: 4.25, z: 2 };

const FRONT = 2.06;

const roundedRect = <T extends Path>(
  path: T, x: number, y: number, width: number, height: number, radius: number
): T => {
  path.moveTo(x + radius, y);
  path.lineTo(x + width - radius, y);
  path.quadraticCurveTo(x + width, y, x + width, y + radius);
  path.lineTo(x + width, y + height - radius);
  path.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  path.lineTo(x + radius, y + height);
  path.quadraticCurveTo(x, y + height, x, y + height - radius);
  path.lineTo(x, y + radius);
  path.quadraticCurveTo(x, y, x + radius, y);
  return path;
};

const box = (
  width: number, height: number, depth: number, material: Material, radius = 0.04
) => {
  const mesh = new Mesh(
    new RoundedBoxGeometry(width, height, depth, 3, radius),
    material
  );
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
};

/** The maker's badge, in the banner's pixel letters. */
const createBadge = (text: string, material: Material) => {
  const badge = new Group();
  const pixel = 0.026;
  const shape = new PlaneGeometry(pixel, pixel);
  [...text].forEach((letter, index) =>
    glyphs[letter]?.forEach((row, y) =>
      [...row].forEach((value, x) => {
        if (value !== '#') return;
        const mesh = new Mesh(shape, material);
        mesh.position.set(
          (index * (GLYPH_WIDTH + 1) + x) * pixel,
          (GLYPH_HEIGHT / 2 - y) * pixel,
          0
        );
        badge.add(mesh);
      })
    )
  );
  return badge;
};

const createMonitor = (plastic: Material, shade: Material) => {
  const monitor = new Group();
  const { x, y, z } = GLASS_CENTER;

  const outline = roundedRect(new Shape(), -2.6, -2.3, 5.2, 4.35, 0.22);
  outline.holes.push(roundedRect(new Path(), -2.08, -1.58, 4.16, 3.16, 0.2));
  const bezel = new Mesh(
    new ExtrudeGeometry(outline, {
      depth: 0.5, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 4,
    }),
    plastic
  );
  bezel.position.set(x, y, FRONT - 0.56);
  bezel.castShadow = bezel.receiveShadow = true;
  monitor.add(bezel);

  // Behind the page's element, and seen around its rounded corners
  const glass = new Mesh(
    new PlaneGeometry(4.3, 3.3),
    new MeshStandardMaterial({ color: '#0c0819', roughness: 0.25 })
  );
  glass.position.set(x, y, z - 0.02);
  monitor.add(glass);

  // The tube's housing narrows towards the back
  const housing = new BoxGeometry(4.9, 4, 3.1);
  const points = housing.getAttribute('position');
  for (let i = 0; i < points.count; i += 1) {
    if (points.getZ(i) < 0) {
      points.setXY(i, points.getX(i) * 0.68, points.getY(i) * 0.66 - 0.2);
    }
  }
  housing.computeVertexNormals();
  const back = new Mesh(housing, plastic);
  back.position.set(x, y - 0.12, FRONT - 2.08);
  back.castShadow = true;
  monitor.add(back);

  const neck = new Mesh(new CylinderGeometry(1.1, 1.45, 0.3, 40), shade);
  neck.position.set(0, 1.78, 0.6);
  neck.castShadow = neck.receiveShadow = true;
  monitor.add(neck);

  const badge = createBadge(
    'BORGES',
    new MeshStandardMaterial({ color: colors.letterShadow })
  );
  badge.position.set(-2.1, y - 1.98, FRONT + 0.003);
  monitor.add(badge);

  for (const offset of [1.05, 1.35]) {
    const knob = new Mesh(new CylinderGeometry(0.09, 0.09, 0.1, 20), shade);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(offset, y - 1.98, FRONT + 0.03);
    monitor.add(knob);
  }
  const power = box(0.36, 0.2, 0.1, shade);
  power.position.set(1.95, y - 1.98, FRONT + 0.02);
  monitor.add(power);

  return monitor;
};

const createCase = (plastic: Material, shade: Material, activity: Material) => {
  const group = new Group();
  const slot = new MeshStandardMaterial({ color: '#2c2838', roughness: 0.8 });
  const front = 2.62;

  const body = box(6.4, 1.6, 5.2, plastic, 0.09);
  body.position.y = 0.82;
  group.add(body);

  // A 5¼" and a 3½" floppy drive
  const drives = [
    { x: 1.75, y: 1.13, width: 2.4, height: 0.56, mouth: 1.9 },
    { x: 2.05, y: 0.5, width: 1.8, height: 0.42, mouth: 1.35 },
  ];
  for (const drive of drives) {
    const face = box(drive.width, drive.height, 0.08, shade, 0.03);
    face.position.set(drive.x, drive.y, front);
    const mouth = new Mesh(new BoxGeometry(drive.mouth, 0.06, 0.02), slot);
    mouth.position.set(drive.x, drive.y + 0.06, front + 0.045);
    const eject = box(0.22, 0.09, 0.08, plastic, 0.02);
    eject.position.set(
      drive.x + drive.width / 2 - 0.28, drive.y - drive.height / 2 + 0.1, front + 0.05
    );
    group.add(face, mouth, eject);
  }

  for (let i = 0; i < 9; i += 1) {
    const vent = new Mesh(new BoxGeometry(0.07, 0.75, 0.02), slot);
    vent.position.set(-2.8 + i * 0.17, 0.86, front - 0.01);
    group.add(vent);
  }

  const button = box(0.34, 0.34, 0.12, shade, 0.05);
  button.position.set(-0.75, 1.02, front);
  const on = new Mesh(
    new SphereGeometry(0.045, 12, 12),
    new MeshBasicMaterial({ color: colors.user })
  );
  on.position.set(-0.85, 0.55, front);
  const disk = new Mesh(new SphereGeometry(0.045, 12, 12), activity);
  disk.position.set(-0.65, 0.55, front);
  group.add(button, on, disk);

  return group;
};

const createFloppy = () => {
  const floppy = new Group();
  const body = box(0.9, 0.05, 0.94, new MeshStandardMaterial({ color: '#4a3aa8', roughness: 0.6 }), 0.02);
  const label = new Mesh(
    new BoxGeometry(0.7, 0.01, 0.5),
    new MeshStandardMaterial({ color: colors.text })
  );
  label.position.set(0, 0.027, 0.18);
  const shutter = new Mesh(
    new BoxGeometry(0.45, 0.012, 0.28),
    new MeshStandardMaterial({ color: '#b9b6c4', metalness: 0.7, roughness: 0.35 })
  );
  shutter.position.set(0.05, 0.027, -0.32);
  floppy.add(body, label, shutter);
  return floppy;
};

const createMouse = (plastic: Material, shade: Material) => {
  const mouse = new Group();
  const body = box(0.66, 0.3, 1.05, plastic, 0.14);
  body.position.y = 0.16;
  mouse.add(body);
  for (const side of [-1, 1]) {
    const button = box(0.27, 0.05, 0.36, shade, 0.02);
    button.position.set(side * 0.15, 0.3, -0.27);
    mouse.add(button);
  }
  return mouse;
};

export const createComputer = (plastic: MeshStandardMaterial) => {
  const group = new Group();
  const shade = new MeshStandardMaterial({ color: '#bdaf86', roughness: 0.7 });
  const activity = new MeshBasicMaterial({ color: '#4a2d2d' });

  const mouse = createMouse(plastic, shade);
  mouse.position.set(3.75, 0, 4.3);
  mouse.rotation.y = -0.15;
  const floppy = createFloppy();
  floppy.position.set(-4.1, 0.03, 3.4);
  floppy.rotation.y = 0.5;

  group.add(
    createCase(plastic, shade, activity),
    createMonitor(plastic, shade),
    mouse,
    floppy
  );

  return {
    group,
    setBusy: (busy: boolean) => activity.color.set(busy ? '#ffb340' : '#4a2d2d'),
  };
};
