import { output } from '../../types/output';

export type TerminalState = {
  inputWidth: number;
  command: string;
  promptHistory: string[];
  historyIndex: number | null;
  currentDirectory: string;
  outputHistory: output[];
};

export type TerminalAction =
  | { type: 'SET_COMMAND'; payload: string }
  | { type: 'SET_INPUT_WIDTH'; payload: number }
  | { type: 'ADD_PROMPT_HISTORY'; payload: string }
  | { type: 'CLEAR_PROMPT_HISTORY' }
  | { type: 'ADD_OUTPUT'; payload: output }
  | { type: 'CLEAR_OUTPUT_HISTORY' }
  | { type: 'SET_CURRENT_DIRECTORY'; payload: string }
  | { type: 'CLEAR_INPUT' }
  | { type: 'CLEAR_TERMINAL' }
  | { type: 'HISTORY_UP' }
  | { type: 'HISTORY_DOWN' };
