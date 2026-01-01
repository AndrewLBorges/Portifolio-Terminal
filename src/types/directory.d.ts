export type FileAction = {
  type: 'external-link';
  url: string;
};

export type DirectoryType = {
  name: string;
  isFile: boolean;
  action?: FileAction;
  subDir?: DirectoryType[];
};
