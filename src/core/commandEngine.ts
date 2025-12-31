import { DirectoryType } from '../types/directory';

export type CommandContext = {
  currentDirectory: string;
  directoryTree: DirectoryType;
  setCurrentDirectory: (dir: string) => void;
  clearTerminal: () => void;
};

export type CommandResult = {
  output?: string[];
  error?: string[];
};

export type CommandHandler = (
  args: string,
  ctx: CommandContext
) => CommandResult | void;
