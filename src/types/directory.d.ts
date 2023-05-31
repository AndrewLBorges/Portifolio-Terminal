export type Directory = {
    name: string;
    isFile: boolean;
    children?: Directory[];
  };