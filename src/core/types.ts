import { Language, Messages } from '../i18n/messages';
import { DirectoryType, FileAction } from '../types/directory';
import { Output } from '../types/output';

export type CommandContext = {
  currentDirectory: string;
  directoryTree: DirectoryType;
  language: Language;
  messages: Messages;
};

export type CommandResult = {
  error?: string;
  /** Shown after the error, if there is one. */
  output?: Output[];
  action?: FileAction;
  /** Directory to move to, as a path from the root ('' is the root). */
  nextDirectory?: string;
  nextLanguage?: Language;
  clear?: boolean;
};

export type CommandHandler = (
  args: string,
  ctx: CommandContext
) => CommandResult;
