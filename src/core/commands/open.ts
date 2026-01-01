import { CommandHandler } from '../commandEngine';
import { getCurrentDirectory, resolvePath } from '../filesystem';

export const openCommand: CommandHandler = (arg, ctx) => {
  if (!arg) {
    return { error: ['open: missing file operand'] };
  }

  const directory = getCurrentDirectory(
    ctx.currentDirectory,
    ctx.directoryTree
  );

  const target = resolvePath(ctx.currentDirectory, arg, ctx.directoryTree);

  if (!target) {
    return { error: [`open: ${arg}: No such file`] };
  }

  if (!target.isFile) {
    return { error: [`open: ${arg}: Is a directory`] };
  }

  if (!target.action) {
    return { error: [`open: ${arg}: No executable action`] };
  }

  return {
    output: [`Opening ${arg}...`],
    action: target.action,
  };
};
