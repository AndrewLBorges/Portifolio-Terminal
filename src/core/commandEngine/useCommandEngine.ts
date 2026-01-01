import { directoryTree } from '../../data/dirTree';
import { commandRegistry } from '../commands';
import { CommandContext } from '../commandEngine';

type ExecuteParams = {
  input: string;
  currentDirectory: string;
  setCurrentDirectory: (dir: string) => void;
  clearTerminal: () => void;
};

type ExecuteResult = {
  output?: string[];
  error?: string[];
};

export function useCommandEngine() {
  const executeCommand = ({
    input,
    currentDirectory,
    setCurrentDirectory,
    clearTerminal,
  }: ExecuteParams): ExecuteResult => {
    const trimmed = input.trim();
    if (!trimmed) return {};

    const [cmd, ...args] = trimmed.split(' ');
    const handler = commandRegistry[cmd.toLowerCase()];

    if (!handler) {
      return {
        error: [`${cmd}: command not found`],
      };
    }

    const ctx: CommandContext = {
      currentDirectory,
      directoryTree,
      setCurrentDirectory,
      clearTerminal,
    };

    return handler(args.join(' '), ctx) ?? {};
  };

  return { executeCommand };
}
