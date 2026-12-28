import { Group, Mesh, MeshStandardMaterial } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const UNIT = 0.285;
const KEY_HEIGHT = 0.16;
const TRAVEL = 0.07;

/** A key's KeyboardEvent.code and width; a number alone is empty space. */
type Key = [code: string, width?: number] | number;

const keys = (codes: string): Key[] => codes.split(' ').map((code) => [code]);

const rows: Key[][] = [
  [['Escape'], 1, ...keys('F1 F2 F3 F4'), 0.5, ...keys('F5 F6 F7 F8'), 0.5, ...keys('F9 F10 F11 F12')],
  [
    ...keys('Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal'),
    ['Backspace', 2], 0.4, ...keys('Insert Home PageUp'),
  ],
  [
    ['Tab', 1.5],
    ...keys('KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight'),
    ['Backslash', 1.5], 0.4, ...keys('Delete End PageDown'),
  ],
  [
    ['CapsLock', 1.75],
    ...keys('KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote'),
    ['Enter', 2.25],
  ],
  [
    ['ShiftLeft', 2.25],
    ...keys('KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash'),
    ['ShiftRight', 2.75], 1.4, ['ArrowUp'],
  ],
  [
    ['ControlLeft', 1.5], 1, ['AltLeft', 1.5], ['Space', 7], ['AltRight', 1.5], 1,
    ['ControlRight', 1.5], 0.4, ...keys('ArrowLeft ArrowDown ArrowRight'),
  ],
];

const COLUMNS = 18.4;
export const KEYBOARD_WIDTH = COLUMNS * UNIT + 0.4;

const isCharacter = (code: string) =>
  /^(Key|Digit|Space|Minus|Equal|Bracket|Semicolon|Quote|Comma|Period|Slash|Backquote|Backslash)/.test(code);

export const createKeyboard = (plastic: MeshStandardMaterial) => {
  const group = new Group();
  const depth = rows.length * UNIT + 0.6;

  const body = new Mesh(
    new RoundedBoxGeometry(KEYBOARD_WIDTH, 0.26, depth, 3, 0.08),
    plastic
  );
  body.position.y = 0.13;
  body.castShadow = body.receiveShadow = true;
  group.add(body);

  const light = new MeshStandardMaterial({ color: '#ebe2c2', roughness: 0.7 });
  const dark = new MeshStandardMaterial({ color: '#a39a7c', roughness: 0.7 });
  const shapes = new Map<number, RoundedBoxGeometry>();
  const caps = new Map<string, { mesh: Mesh; pressed: boolean }>();
  const top = 0.26 + KEY_HEIGHT / 2 - 0.02;

  rows.forEach((row, rowIndex) => {
    let x = -(COLUMNS * UNIT) / 2;
    // The function keys sit a little apart
    const z = -depth / 2 + 0.32 + rowIndex * UNIT + (rowIndex > 0 ? 0.1 : 0);

    for (const key of row) {
      if (typeof key === 'number') {
        x += key * UNIT;
        continue;
      }
      const [code, width = 1] = key;
      let shape = shapes.get(width);
      if (!shape) {
        shape = new RoundedBoxGeometry(
          width * UNIT - 0.035, KEY_HEIGHT, UNIT - 0.035, 2, 0.035
        );
        shapes.set(width, shape);
      }
      const mesh = new Mesh(shape, isCharacter(code) ? light : dark);
      mesh.position.set(x + (width * UNIT) / 2, top, z);
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
      caps.set(code, { mesh, pressed: false });
      x += width * UNIT;
    }
  });

  return {
    group,
    press: (code: string, pressed: boolean) => {
      const cap = caps.get(code);
      if (cap) cap.pressed = pressed;
    },
    releaseAll: () => caps.forEach((cap) => (cap.pressed = false)),
    /** Moves the keys; returns whether any is still moving. */
    update: (seconds: number): boolean => {
      let moving = false;
      caps.forEach(({ mesh, pressed }) => {
        const goal = top - (pressed ? TRAVEL : 0);
        const distance = goal - mesh.position.y;
        if (Math.abs(distance) < 0.001) {
          mesh.position.y = goal;
          return;
        }
        mesh.position.y += distance * (1 - Math.exp(-seconds * 35));
        moving = true;
      });
      return moving;
    },
  };
};
