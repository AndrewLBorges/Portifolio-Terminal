import { commandRegistry } from './commands';
import { CommandContext, CommandResult } from './types';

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

  // hasOwn, so that input like "constructor" isn't found on the prototype
  if (!Object.hasOwn(commandRegistry, name)) {
    return { error: [`${cmd}: command not found`] };
  }

  return commandRegistry[name](args.join(' '), ctx);
}
