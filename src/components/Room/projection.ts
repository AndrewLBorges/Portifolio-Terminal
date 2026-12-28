import { Matrix4, PerspectiveCamera } from 'three';

type Size = { width: number; height: number };

/**
 * The CSS transform that draws an element of `layout` pixels exactly over a
 * plane of `plane` units in the 3D scene, as seen by the camera.
 */
export const projectOntoPlane = (
  camera: PerspectiveCamera,
  planeMatrix: Matrix4,
  plane: Size,
  layout: Size,
  viewport: Size
): string => {
  const toPlane = new Matrix4().set(
    plane.width / layout.width, 0, 0, -plane.width / 2,
    0, -plane.height / layout.height, 0, plane.height / 2,
    0, 0, 1, 0,
    0, 0, 0, 1
  );
  const toPixels = new Matrix4().set(
    viewport.width / 2, 0, 0, viewport.width / 2,
    0, -viewport.height / 2, 0, viewport.height / 2,
    0, 0, 1, 0,
    0, 0, 0, 1
  );
  const { elements: m } = toPixels
    .multiply(camera.projectionMatrix)
    .multiply(camera.matrixWorldInverse)
    .multiply(planeMatrix)
    .multiply(toPlane);

  // Depth doesn't matter for a flat element, so the z row and column stay flat
  const values = [
    m[0], m[1], 0, m[3],
    m[4], m[5], 0, m[7],
    0, 0, 1, 0,
    m[12], m[13], 0, m[15],
  ].map((value, index) => (index === 10 ? 1 : value / m[15]));

  return `matrix3d(${values.map((value) => value.toFixed(10)).join(',')})`;
};
