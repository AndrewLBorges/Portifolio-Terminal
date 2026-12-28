import { resolvePath } from '../filesystem';
import { CommandHandler } from '../types';
import { catCommand } from './cat';

export const openCommand: CommandHandler = (arg, ctx) => {
  const { messages } = ctx;

  if (!arg) return { error: `open: ${messages.missingFile}` };

  const target = resolvePath(ctx.currentDirectory, arg, ctx.directoryTree);

  if (!target) return { error: `open: ${arg}: ${messages.notFound}` };

  const { name, isFile, action, content } = target.node;

  if (!isFile) return { error: `open: ${arg}: ${messages.isADirectory}` };
  if (!action && content) return catCommand(arg, ctx);
  if (!action) return { error: `open: ${arg}: ${messages.noAction}` };

  return {
    output: [{ type: 'text', segments: [{ text: messages.opening(name) }] }],
    action,
  };
};
