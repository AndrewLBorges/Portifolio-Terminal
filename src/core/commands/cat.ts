import { Output } from '../../types/output';
import { parseContent } from '../output';
import { resolvePath } from '../filesystem';
import { projectsOutput } from '../projects';
import { CommandHandler } from '../types';

export const catCommand: CommandHandler = (arg, ctx) => {
  const { messages } = ctx;

  if (!arg) return { error: `cat: ${messages.missingFile}` };

  const target = resolvePath(ctx.currentDirectory, arg, ctx.directoryTree);

  if (!target) return { error: `cat: ${arg}: ${messages.notFound}` };

  const { isFile, content, project, action } = target.node;

  if (!isFile) return { error: `cat: ${arg}: ${messages.isADirectory}` };

  // The card has the links
  if (project) {
    return { output: [projectsOutput([project], ctx.language, messages)] };
  }

  const output: Output[] = content ? parseContent(content[ctx.language]) : [];

  if (action) {
    output.push({
      type: 'text',
      segments: [
        {
          text: action.url,
          tone: 'command',
          command: `open ~/${target.path}`,
        },
      ],
    });
  }

  return { output };
};
