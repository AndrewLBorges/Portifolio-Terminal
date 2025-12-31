import { CommandHandler } from '../commandEngine';
import { getCurrentDirectory } from '../filesystem';

export const lsCommand: CommandHandler = (_, ctx) => {
  const directory = getCurrentDirectory(
    ctx.currentDirectory,
    ctx.directoryTree
  );

  const list = directory?.subDir?.map((d) => d.name) ?? [];

  return { output: list };
};
