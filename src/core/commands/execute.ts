import { CommandHandler } from '../commandEngine';
import { getCurrentDirectory } from '../filesystem';

export const executeCommand: CommandHandler = (arg, ctx) => {
  if (!arg) {
    return { error: ['execute: missing file operand'] };
  }

  const directory = getCurrentDirectory(
    ctx.currentDirectory,
    ctx.directoryTree
  );

  const target = directory?.subDir?.find((d) => d.name === arg);

  if (!target) {
    return { error: [`execute: ${arg}: No such file`] };
  }

  if (!target.isFile) {
    return { error: [`execute: ${arg}: Is a directory`] };
  }

  if (!target.action) {
    return { error: [`execute: ${arg}: No executable action`] };
  }

  return {
    output: [`Executing ${arg}...`],
    action: target.action,
  };
};
