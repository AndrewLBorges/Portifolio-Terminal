import { CommandHandler } from '../types';
import { cdCommand } from './cd';
import { clearCommand } from './clear';
import { lsCommand } from './ls';
import { openCommand } from './open';

export const commandRegistry: Record<string, CommandHandler> = {
  cd: cdCommand,
  clear: clearCommand,
  ls: lsCommand,
  open: openCommand,
};

export const commandNames = Object.keys(commandRegistry);
