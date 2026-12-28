import { resolvePath } from '../filesystem';
import { CommandHandler } from '../types';

export const lsCommand: CommandHandler = (args, ctx) => {
  // Flags such as -la are accepted, but don't change the output
  const path = args
    .split(' ')
    .filter((arg) => !arg.startsWith('-'))
    .join(' ');

  const target = resolvePath(ctx.currentDirectory, path, ctx.directoryTree);

  if (!target) {
    return { error: [`ls: ${path}: No such file or directory`] };
  }

  if (target.node.isFile) return { output: [path] };

  return { output: (target.node.subDir ?? []).map((entry) => entry.name) };
};
