export type DirectoryType = {
  name: string;
  isFile: boolean;
  subDir?: DirectoryType[];
};