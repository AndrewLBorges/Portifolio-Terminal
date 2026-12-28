import { CommandHandler } from '../types';
import { catCommand } from './cat';

/** A command that shows one file, wherever the visitor is. */
export const showFile =
  (path: string): CommandHandler =>
  (_, ctx) =>
    catCommand(path, ctx);
