import { CommandHandler } from '../commandEngine';
import { lsCommand } from './ls';
import { cdCommand } from './cd';
import { clearCommand } from './clear';
import { openCommand } from './open';

export const commandRegistry: Record<string, CommandHandler> = {
  ls: lsCommand,
  cd: cdCommand,
  clear: clearCommand,
  open: openCommand,
};
