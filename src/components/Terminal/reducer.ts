import { welcomeOutput } from '../../core/welcome';
import { Language, messages } from '../../i18n/messages';
import { TerminalState, TerminalAction } from './types';

export const createInitialState = (
  language: Language,
  lastVisit: Date | null
): TerminalState => ({
  language,
  command: '',
  promptHistory: [],
  historyIndex: null,
  currentDirectory: '',
  outputHistory: [
    {
      currentDirectory: '',
      output: welcomeOutput(messages[language], language, lastVisit),
    },
  ],
});

export function terminalReducer(
  state: TerminalState,
  action: TerminalAction
): TerminalState {
  switch (action.type) {
    case 'CLEAR_TERMINAL':
      return { ...state, command: '', outputHistory: [] };

    case 'SET_COMMAND':
      return { ...state, command: action.payload, historyIndex: null };

    case 'ADD_PROMPT_HISTORY':
      return {
        ...state,
        promptHistory: [...state.promptHistory, action.payload],
        historyIndex: null,
      };

    case 'HISTORY_UP': {
      if (state.promptHistory.length === 0) return state;

      const newIndex =
        state.historyIndex === null
          ? state.promptHistory.length - 1
          : Math.max(0, state.historyIndex - 1);

      return {
        ...state,
        command: state.promptHistory[newIndex],
        historyIndex: newIndex,
      };
    }

    case 'HISTORY_DOWN': {
      if (state.historyIndex === null) return state;

      const newIndex = state.historyIndex + 1;

      if (newIndex >= state.promptHistory.length) {
        return { ...state, command: '', historyIndex: null };
      }

      return {
        ...state,
        command: state.promptHistory[newIndex],
        historyIndex: newIndex,
      };
    }

    case 'ADD_OUTPUT':
      return {
        ...state,
        outputHistory: [...state.outputHistory, action.payload],
      };

    case 'SET_CURRENT_DIRECTORY':
      return { ...state, currentDirectory: action.payload };

    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };

    default:
      return state;
  }
}
