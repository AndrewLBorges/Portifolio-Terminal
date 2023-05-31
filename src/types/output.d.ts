export type output = {
    prompt: string;
    currentDirectory: string;
    outputList: string[];
};

export type Directory = {
    name: string;
    isFile: boolean;
    children?: Directory[];
  };