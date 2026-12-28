import { resolvePath } from '../filesystem';
import { CommandHandler } from '../types';

export const cdCommand: CommandHandler = (args, ctx) => {
  const target = resolvePath(
    ctx.currentDirectory,
    args || '~',
    ctx.directoryTree
  );

  if (!target) {
    return { error: [`cd: ${args}: No such file or directory`] };
  }

  if (target.node.isFile) {
    return { error: [`cd: ${args}: Not a directory`] };
  }

  return { nextDirectory: target.path };
};
