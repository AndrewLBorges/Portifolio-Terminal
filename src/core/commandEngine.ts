import { CommandName, commandNames } from './commandNames';
import { commandRegistry } from './commands';
import { richText } from './output';
import { CommandContext, CommandResult } from './types';

const isCommandName = (name: string): name is CommandName =>
  (commandNames as readonly string[]).includes(name);

export function executeCommand(
  input: string,
  ctx: CommandContext
): CommandResult {
  const trimmed = input.trim();
  if (!trimmed) return {};

  if (trimmed.startsWith('./')) {
    return commandRegistry.open(trimmed, ctx);
  }

  const [cmd, ...args] = trimmed.split(/\s+/);
  const name = cmd.toLowerCase();

  if (!isCommandName(name)) {
    return {
      error: `${cmd}: ${ctx.messages.commandNotFound}`,
      output: [richText(ctx.messages.commandNotFoundHint)],
    };
  }

  return commandRegistry[name](args.join(' '), ctx);
}
