import { DirectoryType } from '../types/directory';

export type ResolvedPath = {
  node: DirectoryType;
  /** Path from the root, without a leading slash ('' is the root). */
  path: string;
};

/**
 * Resolves a path typed by the user. Supports relative and absolute paths,
 * `.`, `..` and `~` (the home directory, which is the root of the tree).
 */
export const resolvePath = (
  currentDirectory: string,
  inputPath: string,
  tree: DirectoryType
): ResolvedPath | null => {
  const isAbsolute = /^(\/|~(\/|$))/.test(inputPath);
  const fullPath = isAbsolute
    ? inputPath.replace(/^~/, '')
    : `${currentDirectory}/${inputPath}`;

  const stack = [tree];

  for (const part of fullPath.split('/').filter(Boolean)) {
    const current = stack[stack.length - 1];
    if (current.isFile) return null;

    if (part === '.') continue;

    if (part === '..') {
      if (stack.length > 1) stack.pop();
      continue;
    }

    const next = current.subDir?.find((entry) => entry.name === part);
    if (!next) return null;
    stack.push(next);
  }

  return {
    node: stack[stack.length - 1],
    path: stack
      .slice(1)
      .map((entry) => entry.name)
      .join('/'),
  };
};

/** Entries matching a partially typed path. Directories end with a slash. */
export const getPathCompletions = (
  currentDirectory: string,
  inputPath: string,
  tree: DirectoryType
): string[] => {
  const nameStart = inputPath.lastIndexOf('/') + 1;
  const directory = resolvePath(
    currentDirectory,
    inputPath.slice(0, nameStart),
    tree
  );
  const partial = inputPath.slice(nameStart);

  return (directory?.node.subDir ?? [])
    .filter((entry) => entry.name.startsWith(partial))
    .map((entry) => (entry.isFile ? entry.name : `${entry.name}/`));
};
