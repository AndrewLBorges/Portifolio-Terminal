import { CommandHandler } from '../commandEngine';
import { lsCommand } from './ls';
import { cdCommand } from './cd';
import { clearCommand } from './clear';
import { executeCommand } from './execute';

export const commandRegistry: Record<string, CommandHandler> = {
  ls: lsCommand,
  cd: cdCommand,
  clear: clearCommand,
  execute: executeCommand,
};
