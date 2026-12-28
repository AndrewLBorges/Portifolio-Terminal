import { resolvePath } from '../filesystem';
import { CommandHandler } from '../types';

export const cdCommand: CommandHandler = (args, ctx) => {
  const target = resolvePath(
    ctx.currentDirectory,
    args || '~',
    ctx.directoryTree
  );

  if (!target) return { error: `cd: ${args}: ${ctx.messages.notFound}` };

  if (target.node.isFile) {
    return { error: `cd: ${args}: ${ctx.messages.notADirectory}` };
  }

  return { nextDirectory: target.path };
};
