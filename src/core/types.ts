import { DirectoryType, FileAction } from '../types/directory';

export type CommandContext = {
  currentDirectory: string;
  directoryTree: DirectoryType;
  setCurrentDirectory: (dir: string) => void;
  clearTerminal: () => void;
};

export type CommandResult = {
  output?: string[];
  error?: string[];
  action?: FileAction;
};
