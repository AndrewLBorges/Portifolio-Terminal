import { CommandContext, CommandResult } from './types';

export type CommandHandler = (
  args: string,
  ctx: CommandContext
) => CommandResult | void;
