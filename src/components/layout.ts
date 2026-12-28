/**
 * These measure the terminal itself, not the window: in the 3D view it is only
 * as big as the monitor's screen.
 */

/** From this width, the sticky note stays on screen next to the text. */
export const NOTE_FITS = '@container (min-width: 760px)';

/** Otherwise it opens from the bar at the bottom. */
export const NOTE_FOLDS = '@container (max-width: 759.98px)';

export const NOTE_WIDTH = '16rem';

/** Set on the terminal's frame while it is the 3D monitor's screen. */
export const ON_MONITOR = '[data-on-monitor="true"] &';
