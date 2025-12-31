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
