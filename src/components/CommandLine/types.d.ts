import { KeyboardEventHandler } from 'react';

export interface ICommandLine {
  currentDirectory: string;
  command: string;
  onCommandChange: (command: string) => void;
  onKeyDown: KeyboardEventHandler<HTMLTextAreaElement>;
}
