import { CommandName } from '../commandNames';
import { CommandHandler } from '../types';
import { catCommand } from './cat';
import { cdCommand } from './cd';
import { clearCommand } from './clear';
import { helpCommand } from './help';
import { langCommand } from './lang';
import { lsCommand } from './ls';
import { openCommand } from './open';
import { projectsCommand } from './projects';
import { showFile } from './show';
import { viewCommand } from './view';

export const commandRegistry: Record<CommandName, CommandHandler> = {
  help: helpCommand,
  about: showFile('~/about.md'),
  projects: projectsCommand,
  skills: showFile('~/skills.md'),
  experience: showFile('~/experience.md'),
  contact: showFile('~/contact.md'),
  ls: lsCommand,
  cd: cdCommand,
  cat: catCommand,
  open: openCommand,
  lang: langCommand,
  view: viewCommand,
  clear: clearCommand,
};
