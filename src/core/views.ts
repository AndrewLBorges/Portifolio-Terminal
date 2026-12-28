export const views = ['2d', '3d'] as const;

export type View = (typeof views)[number];
