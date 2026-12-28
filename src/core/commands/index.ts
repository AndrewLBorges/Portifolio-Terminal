import { CommandName } from '../commandNames';
import { CommandHandler } from '../types';
import { cdCommand } from './cd';
import { clearCommand } from './clear';
import { helpCommand } from './help';
import { langCommand } from './lang';
import { lsCommand } from './ls';
import { openCommand } from './open';

export const commandRegistry: Record<CommandName, CommandHandler> = {
  help: helpCommand,
  ls: lsCommand,
  cd: cdCommand,
  open: openCommand,
  lang: langCommand,
  clear: clearCommand,
};
