import { Tone } from '../types/output';

export const colors = {
  screen: '#1c1433',
  text: '#f3edff',
  line: '#4a3d73',
  letterShadow: '#6d4fd6',
  user: '#7fe0c3',
  /** The sticky note's paper, and every command that can be run. */
  paper: '#ffe066',
  paperFold: '#e0b93a',
  ink: '#2a1d4a',
};

export const toneColors: Record<Tone, string> = {
  command: colors.paper,
  directory: '#93bbff',
  file: colors.text,
  error: '#ff8f85',
  muted: '#afa3cc',
};
