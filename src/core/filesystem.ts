import { DirectoryType } from '../types/directory';

export const getCurrentDirectory = (
  target: string,
  node: DirectoryType
): DirectoryType | null => {
  if (node.name === target) return node;

  if (!node.subDir) return null;

  for (const sub of node.subDir) {
    const result = getCurrentDirectory(target, sub);
    if (result) return result;
  }

  return null;
};

export const findParentDirectory = (
  tree: DirectoryType,
  target: DirectoryType
): DirectoryType | null => {
  if (tree.subDir?.includes(target)) return tree;

  for (const sub of tree.subDir ?? []) {
    const parent = findParentDirectory(sub, target);
    if (parent) return parent;
  }

  return null;
};

export const subDirIsFile = (
  subDirs: DirectoryType[] | undefined,
  name: string
): boolean => {
  return !!subDirs?.find((d) => d.name === name)?.isFile;
};

export const resolvePath = (
  currentPath: string,
  inputPath: string,
  tree: DirectoryType
): DirectoryType | null => {
  const parts = inputPath.split('/').filter(Boolean);

  let currentDir = tree;

  // Navigate to current directory first
  if (currentPath) {
    const currentParts = currentPath.split('/').filter(Boolean);

    for (const part of currentParts) {
      const next = currentDir.subDir?.find((d) => d.name === part && !d.isFile);
      if (!next) return null;
      currentDir = next;
    }
  }

  // Resolve input path
  for (const part of parts) {
    const next = currentDir.subDir?.find((d) => d.name === part);
    if (!next) return null;
    currentDir = next;
  }

  return currentDir;
};

export const getPathCompletions = (
  currentPath: string,
  inputPath: string,
  tree: DirectoryType
): string[] => {
  const parts = inputPath.split('/');
  const partial = parts.pop() ?? '';

  let baseDir = tree;

  // Resolve current directory first
  if (currentPath) {
    const currentParts = currentPath.split('/').filter(Boolean);

    for (const part of currentParts) {
      const next = baseDir.subDir?.find((d) => d.name === part && !d.isFile);
      if (!next) return [];
      baseDir = next;
    }
  }

  // Resolve path before the partial
  for (const part of parts) {
    if (!part) continue;

    const next = baseDir.subDir?.find((d) => d.name === part && !d.isFile);
    if (!next) return [];
    baseDir = next;
  }

  return (
    baseDir.subDir
      ?.filter((entry) => entry.name.startsWith(partial))
      .map((entry) => (entry.isFile ? entry.name : `${entry.name}/`)) ?? []
  );
};
