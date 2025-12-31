import { CommandHandler } from '../commandEngine';
import { lsCommand } from './ls';
import { cdCommand } from './cd';
import { clearCommand } from './clear';

export const commandRegistry: Record<string, CommandHandler> = {
  ls: lsCommand,
  cd: cdCommand,
  clear: clearCommand,
};
