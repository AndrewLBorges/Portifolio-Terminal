import { Language } from '../../i18n/messages';
import { OutputEntry } from '../../types/output';

export type TerminalState = {
  language: Language;
  command: string;
  promptHistory: string[];
  historyIndex: number | null;
  currentDirectory: string;
  outputHistory: OutputEntry[];
};

export type TerminalAction =
  | { type: 'SET_COMMAND'; payload: string }
  | { type: 'ADD_PROMPT_HISTORY'; payload: string }
  | { type: 'ADD_OUTPUT'; payload: OutputEntry }
  | { type: 'SET_CURRENT_DIRECTORY'; payload: string }
  | { type: 'SET_LANGUAGE'; payload: Language }
  | { type: 'CLEAR_TERMINAL' }
  | { type: 'HISTORY_UP' }
  | { type: 'HISTORY_DOWN' };
