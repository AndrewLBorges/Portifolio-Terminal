import { directoryTree } from '../../data/dirTree';
import { commandRegistry } from '../commands';
import { CommandContext, CommandResult } from '../types';

type ExecuteParams = {
  input: string;
  currentDirectory: string;
  setCurrentDirectory: (dir: string) => void;
  clearTerminal: () => void;
};

export function useCommandEngine() {
  const executeCommand = ({
    input,
    currentDirectory,
    setCurrentDirectory,
    clearTerminal,
  }: ExecuteParams): CommandResult => {
    const trimmed = input.trim();
    if (!trimmed) return {};

    const ctx: CommandContext = {
      currentDirectory,
      directoryTree,
      setCurrentDirectory,
      clearTerminal,
    };

    if (trimmed.startsWith('./')) {
      const fileName = trimmed.slice(2);

      const openCommndHandler = commandRegistry['open'];
      return openCommndHandler(fileName, ctx) ?? {};
    }

    const [cmd, ...args] = trimmed.split(' ');
    const handler = commandRegistry[cmd.toLowerCase()];

    if (!handler) {
      return {
        error: [`${cmd}: command not found`],
      };
    }

    return handler(args.join(' '), ctx) ?? {};
  };

  return { executeCommand };
}
