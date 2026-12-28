import { languages } from '../i18n/messages';
import { DirectoryType } from '../types/directory';
import { commandNames } from './commandNames';
import { getPathCompletions } from './filesystem';
import { views } from './views';

/** Commands that take one of a few words, rather than a path. */
const options: Record<string, readonly string[]> = {
  lang: languages,
  view: views,
};

export type Completion = {
  /** The input after completing as much as is unambiguous. */
  value: string;
  /** What to list when the input can't be completed any further. */
  candidates: string[];
};

const commonPrefix = (words: string[]): string => {
  let prefix = words[0] ?? '';
  for (const word of words) {
    while (!word.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  return prefix;
};

export const complete = (
  input: string,
  currentDirectory: string,
  tree: DirectoryType
): Completion => {
  const [, command, separator, argument] =
    /^\s*(\S*)(\s*)(.*)$/.exec(input) ?? [];
  const isCommand = !separator && !command.startsWith('./');

  let base: string;
  let partial: string;
  let matches: string[];

  if (isCommand) {
    base = '';
    partial = command.toLowerCase();
    matches = commandNames.filter((name) => name.startsWith(partial));
  } else {
    const path = separator ? argument : command;
    const nameStart = path.lastIndexOf('/') + 1;
    base = input.slice(0, input.length - path.length + nameStart);
    partial = path.slice(nameStart);
    const name = command.toLowerCase();
    if (Object.hasOwn(options, name)) {
      matches = options[name].filter((option) => option.startsWith(partial));
    } else {
      matches = getPathCompletions(currentDirectory, path, tree);
    }
    if (command.toLowerCase() === 'cd') {
      matches = matches.filter((match) => match.endsWith('/'));
    }
  }

  if (matches.length === 0) return { value: input, candidates: [] };

  if (matches.length === 1) {
    return {
      value: base + matches[0] + (isCommand ? ' ' : ''),
      candidates: [],
    };
  }

  const prefix = commonPrefix(matches);
  return {
    value: base + prefix,
    candidates: prefix === partial ? matches : [],
  };
};
