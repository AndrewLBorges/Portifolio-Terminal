export type DirectoryType = {
  name: string;
  isFile: boolean;
  children?: Directory[];
};