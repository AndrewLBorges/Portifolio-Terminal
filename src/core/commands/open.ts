import { resolvePath } from '../filesystem';
import { CommandHandler } from '../types';

export const openCommand: CommandHandler = (arg, ctx) => {
  if (!arg) {
    return { error: ['open: missing file operand'] };
  }

  const target = resolvePath(ctx.currentDirectory, arg, ctx.directoryTree);

  if (!target) {
    return { error: [`open: ${arg}: No such file`] };
  }

  if (!target.node.isFile) {
    return { error: [`open: ${arg}: Is a directory`] };
  }

  if (!target.node.action) {
    return { error: [`open: ${arg}: No executable action`] };
  }

  return {
    output: [`Opening ${target.node.name}...`],
    action: target.node.action,
  };
};
