import { DirectoryType } from '../types/directory';

export type CommandContext = {
  currentDirectory: string;
  directoryTree: DirectoryType;
  setCurrentDirectory: (dir: string) => void;
  clearOutput: () => void;
};

export type CommandResult = {
  output?: string[];
  error?: string[];
};
