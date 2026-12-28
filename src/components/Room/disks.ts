import {
  BoxGeometry,
  CanvasTexture,
  Group,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  Quaternion,
  SRGBColorSpace,
  Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { colors } from '../colors';
import { DRIVE_SLOT } from './computer';

export type DiskInfo = { slug: string; name: string };

const WIDTH = 1.2;
const HEIGHT = 1.25;
const THICKNESS = 0.05;
const LABEL = { width: 1, height: 0.62 };

/** The holder: rows rise towards the back, so every label shows. */
const ROWS = 3;
const ROW_RISE = 0.52;
const ROW_DEPTH = 0.42;

const SECONDS_TO_INSERT = 1.3;
/** How far along the way the disk waits in front of the drive. */
const AT_SLOT = 0.68;

const plasticColors = ['#5a45c9', '#1f8f86', '#c2553f', '#33558f', '#8f3f78'];

const drawLabel = (canvas: HTMLCanvasElement, name: string) => {
  const context = canvas.getContext('2d');
  if (!context) return;
  const { width, height } = canvas;

  context.fillStyle = '#fbf4dd';
  context.fillRect(0, 0, width, height);
  context.fillStyle = colors.letterShadow;
  context.fillRect(0, 0, width, height * 0.13);

  // The largest size at which the name fits, on up to three lines
  let size = 104;
  let lines: string[] = [];
  for (; size > 30; size -= 6) {
    context.font = `${size}px 'Gochi Hand', cursive`;
    lines = [];
    for (const word of name.split(' ')) {
      const longer = lines.length ? `${lines[lines.length - 1]} ${word}` : word;
      if (lines.length && context.measureText(longer).width <= width * 0.88) {
        lines[lines.length - 1] = longer;
      } else {
        lines.push(word);
      }
    }
    const widest = Math.max(...lines.map((line) => context.measureText(line).width));
    if (widest <= width * 0.88 && lines.length * size <= height * 0.78) break;
  }

  context.fillStyle = colors.ink;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  lines.forEach((line, index) =>
    context.fillText(
      line, width / 2, height * 0.57 + (index - (lines.length - 1) / 2) * size
    )
  );
};

const createDisk = (color: string) => {
  const mesh = new Group();
  const body = new Mesh(
    new RoundedBoxGeometry(WIDTH, HEIGHT, THICKNESS, 2, 0.02),
    new MeshStandardMaterial({ color, roughness: 0.55 })
  );
  body.castShadow = body.receiveShadow = true;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = Math.round((512 * LABEL.height) / LABEL.width);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  const label = new Mesh(
    new PlaneGeometry(LABEL.width, LABEL.height),
    new MeshStandardMaterial({ map: texture, roughness: 0.9 })
  );
  label.position.set(0, HEIGHT / 2 - LABEL.height / 2 - 0.04, THICKNESS / 2 + 0.002);
  label.receiveShadow = true;

  const shutter = new Mesh(
    new BoxGeometry(0.62, 0.38, THICKNESS + 0.012),
    new MeshStandardMaterial({ color: '#b9b6c4', metalness: 0.7, roughness: 0.35 })
  );
  shutter.position.set(0.06, -HEIGHT / 2 + 0.2, 0);

  mesh.add(body, label, shutter);
  return { mesh, canvas, texture };
};

// Flat and face up, with the metal shutter going in first
const flat = new Quaternion().setFromRotationMatrix(
  new Matrix4().makeBasis(
    new Vector3(-1, 0, 0), new Vector3(0, 0, 1), new Vector3(0, 1, 0)
  )
);
const leaning = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -0.28);
const beforeSlot = new Vector3(
  DRIVE_SLOT.x, DRIVE_SLOT.y, DRIVE_SLOT.z + HEIGHT / 2 + 0.2
);
// A little stays out, to click on to eject it
const inSlot = new Vector3(
  DRIVE_SLOT.x, DRIVE_SLOT.y, DRIVE_SLOT.z - HEIGHT / 2 + 0.16
);

const ease = (value: number) => value * value * (3 - 2 * value);

/**
 * One floppy disk per project. Only one fits in the drive: inserting another
 * ejects it first.
 */
export const createDisks = (
  infos: DiskInfo[],
  onInserted: (slug: string) => void
) => {
  const group = new Group();
  const holderMaterial = new MeshStandardMaterial({ color: '#4b4263', roughness: 0.5 });

  const disks = infos.map(({ slug, name }, index) => {
    const disk = createDisk(plasticColors[index % plasticColors.length]);
    drawLabel(disk.canvas, name);
    const step = new Mesh(new BoxGeometry(1, 1, 1), holderMaterial);
    step.castShadow = step.receiveShadow = true;
    group.add(disk.mesh, step);
    return {
      ...disk, slug, name, step,
      home: new Vector3(),
      /** From 0, in the holder, to 1, in the drive. */
      progress: 0,
      inserting: false,
      lift: 0,
    };
  });
  let hovered: string | undefined;

  const redraw = () => {
    for (const disk of disks) {
      drawLabel(disk.canvas, disk.name);
      disk.texture.needsUpdate = true;
    }
  };

  const pose = (disk: (typeof disks)[number]) => {
    const { mesh, home, progress, lift } = disk;
    if (progress <= AT_SLOT) {
      const way = ease(progress / AT_SLOT);
      mesh.position.lerpVectors(home, beforeSlot, way);
      mesh.position.y += Math.sin(way * Math.PI) * 1.3 + lift;
      mesh.quaternion.slerpQuaternions(leaning, flat, way);
    } else {
      const way = ease((progress - AT_SLOT) / (1 - AT_SLOT));
      mesh.position.lerpVectors(beforeSlot, inSlot, way);
      mesh.quaternion.copy(flat);
    }
  };

  return {
    group,
    redraw,

    /** The disk that an object in the scene is part of. */
    find: (object: Object3D | undefined): string | undefined =>
      disks.find(({ mesh }) => object && mesh === object.parent)?.slug,

    rename: (renamed: DiskInfo[]) => {
      for (const disk of disks) {
        disk.name = renamed.find(({ slug }) => slug === disk.slug)?.name ?? disk.name;
      }
      redraw();
    },

    /** Beside the computer, or in front of the keyboard in narrow windows. */
    place: (narrow: boolean) => {
      disks.forEach((disk, index) => {
        const row = index % ROWS;
        const column = Math.floor(index / ROWS);
        const x = narrow ? -0.1 + column * 1.5 : -4.6 - column * 1.5;
        const z = (narrow ? 7.4 : 4.4) - row * ROW_DEPTH;
        const height = 0.16 + row * ROW_RISE;
        disk.step.scale.set(1.4, height, ROW_DEPTH);
        disk.step.position.set(x, height / 2, z);
        disk.home.set(x, height + HEIGHT / 2 - 0.05, z - 0.08);
        pose(disk);
      });
    },

    hover: (slug: string | undefined) => {
      hovered = slug;
    },

    /** Puts a disk in the drive, or takes it out if it is already there. */
    toggle: (slug: string) => {
      for (const disk of disks) {
        disk.inserting = disk.slug === slug && !disk.inserting;
      }
    },

    /** Moves the disks; returns whether any is still moving. */
    update: (seconds: number): boolean => {
      let moving = false;
      for (const disk of disks) {
        const lift = disk.slug === hovered && disk.progress === 0 ? 0.14 : 0;
        if (Math.abs(lift - disk.lift) > 0.001) {
          disk.lift += (lift - disk.lift) * (1 - Math.exp(-seconds * 14));
          moving = true;
        } else {
          disk.lift = lift;
        }

        const goal = disk.inserting ? 1 : 0;
        if (disk.progress !== goal) {
          moving = true;
          const inTheWay =
            disk.inserting &&
            disks.some((other) => other !== disk && other.progress > AT_SLOT / 2);
          if (!inTheWay) {
            const step = seconds / SECONDS_TO_INSERT;
            disk.progress = disk.inserting
              ? Math.min(1, disk.progress + step)
              : Math.max(0, disk.progress - step);
            if (disk.progress === 1) onInserted(disk.slug);
          }
        }
        pose(disk);
      }
      return moving;
    },

    dispose: () => disks.forEach(({ texture }) => texture.dispose()),
  };
};
