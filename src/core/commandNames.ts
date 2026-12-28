/** Every command, in the order `help` lists them. */
export const commandNames = [
  'help',
  'ls',
  'cd',
  'open',
  'lang',
  'clear',
] as const;

export type CommandName = (typeof commandNames)[number];
