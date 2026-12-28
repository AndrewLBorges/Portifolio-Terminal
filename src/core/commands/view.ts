import { CommandHandler } from '../types';
import { views } from '../views';

/** Without an argument, switches to the other view. */
export const viewCommand: CommandHandler = (arg, { view, messages }) => {
  const next = arg
    ? views.find((name) => name === arg.toLowerCase())
    : views.find((name) => name !== view);

  if (!next) return { error: `view: ${arg}: ${messages.unknownView}` };
  return { nextView: next };
};
