import { output } from '../../types/output';

export type TerminalState = {
  command: string;
  promptHistory: string[];
  historyIndex: number | null;
  currentDirectory: string;
  outputHistory: output[];
};

export type TerminalAction =
  | { type: 'SET_COMMAND'; payload: string }
  | { type: 'ADD_PROMPT_HISTORY'; payload: string }
  | { type: 'ADD_OUTPUT'; payload: output }
  | { type: 'SET_CURRENT_DIRECTORY'; payload: string }
  | { type: 'CLEAR_TERMINAL' }
  | { type: 'HISTORY_UP' }
  | { type: 'HISTORY_DOWN' };
