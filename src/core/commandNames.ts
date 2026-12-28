/** Every command, in the order `help` lists them. */
export const commandNames = [
  'help',
  'about',
  'projects',
  'skills',
  'experience',
  'contact',
  'ls',
  'cd',
  'cat',
  'open',
  'lang',
  'view',
  'clear',
] as const;

export type CommandName = (typeof commandNames)[number];
