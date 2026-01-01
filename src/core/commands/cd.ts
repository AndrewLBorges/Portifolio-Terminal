import { normalizePath } from '../../utils/filesystem/normalizePath';
import { CommandHandler } from '../commandEngine';
import { resolvePath } from '../filesystem';

export const cdCommand: CommandHandler = (args, ctx) => {
  if (!args) return;

  const normalizedArgs = normalizePath(args);

  // cd ..
  if (normalizedArgs === '..') {
    const parts = ctx.currentDirectory.split('/').filter(Boolean);
    parts.pop();
    ctx.setCurrentDirectory(parts.join('/'));
    return;
  }

  const target = resolvePath(
    ctx.currentDirectory,
    normalizedArgs,
    ctx.directoryTree
  );

  if (!target) {
    return {
      error: [`cd: ${args}: No such file or directory`],
    };
  }

  if (target.isFile) {
    return {
      error: [`cd: ${args}: Not a directory`],
    };
  }

  const newPath = normalizedArgs.startsWith('/')
    ? normalizedArgs.replace(/^\/+/, '')
    : [...ctx.currentDirectory.split('/'), ...normalizedArgs.split('/')]
        .filter(Boolean)
        .join('/');

  ctx.setCurrentDirectory(newPath);
};
