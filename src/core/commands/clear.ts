import { CommandHandler } from '../commandEngine';

export const clearCommand: CommandHandler = (_, ctx) => {
  ctx.clearTerminal();
};
