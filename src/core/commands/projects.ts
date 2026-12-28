import { projects } from '../../data/projects';
import { projectsOutput } from '../projects';
import { CommandHandler } from '../types';

export const projectsCommand: CommandHandler = (_, ctx) => ({
  output: [projectsOutput(projects, ctx.language, ctx.messages)],
});
