import { CommandHandler } from '../commandEngine';
import {
  getCurrentDirectory,
  findParentDirectory,
  subDirIsFile,
} from '../filesystem';

export const cdCommand: CommandHandler = (args, ctx) => {
  const directory = getCurrentDirectory(
    ctx.currentDirectory,
    ctx.directoryTree
  );

  if (!directory) return;

  if (args === '..') {
    const parent = findParentDirectory(ctx.directoryTree, directory);
    ctx.setCurrentDirectory(parent?.name ?? '');
    return;
  }

  const exists = directory.subDir?.some((d) => d.name === args);
  if (!exists) {
    return { error: [`cd: ${args}: No such file or directory`] };
  }

  if (subDirIsFile(directory.subDir, args)) {
    return { error: [`cd: ${args}: Not a directory`] };
  }

  ctx.setCurrentDirectory(args);
};
