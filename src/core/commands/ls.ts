import { DirectoryType } from '../../types/directory';
import { Segment } from '../../types/output';
import { resolvePath } from '../filesystem';
import { CommandHandler } from '../types';

// Full paths, so entries still work after moving to another directory
const toSegment = (
  { name, isFile, content, project }: DirectoryType,
  path: string,
  text = name
): Segment => ({
  text,
  tone: isFile ? 'file' : 'directory',
  command: `${!isFile ? 'ls' : content || project ? 'cat' : 'open'} ~/${path}`,
});

export const lsCommand: CommandHandler = (args, ctx) => {
  // Flags such as -la are accepted, but don't change the output
  const path = args
    .split(' ')
    .filter((arg) => !arg.startsWith('-'))
    .join(' ');

  const target = resolvePath(ctx.currentDirectory, path, ctx.directoryTree);

  if (!target) return { error: `ls: ${path}: ${ctx.messages.notFound}` };

  const { node, path: base } = target;
  const items = node.isFile
    ? [toSegment(node, base, path)]
    : (node.subDir ?? []).map((entry) =>
        toSegment(
          entry,
          [base, entry.name].filter(Boolean).join('/'),
          entry.isFile ? entry.name : `${entry.name}/`
        )
      );

  return { output: [{ type: 'list', items }] };
};
