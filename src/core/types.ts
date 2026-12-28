import { DirectoryType, FileAction } from '../types/directory';

export type CommandContext = {
  currentDirectory: string;
  directoryTree: DirectoryType;
};

export type CommandResult = {
  output?: string[];
  error?: string[];
  action?: FileAction;
  /** Directory to move to, as a path from the root ('' is the root). */
  nextDirectory?: string;
  clear?: boolean;
};

export type CommandHandler = (
  args: string,
  ctx: CommandContext
) => CommandResult;
