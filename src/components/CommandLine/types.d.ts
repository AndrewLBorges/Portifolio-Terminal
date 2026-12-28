import { KeyboardEventHandler } from 'react';

export interface ICommandLine {
  label: string;
  currentDirectory: string;
  command: string;
  onCommandChange: (command: string) => void;
  onKeyDown: KeyboardEventHandler<HTMLTextAreaElement>;
}
