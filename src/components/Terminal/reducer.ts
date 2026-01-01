import { TerminalState, TerminalAction } from './types';

export const initialTerminalState: TerminalState = {
  inputWidth: 0,
  command: '',
  promptHistory: [],
  historyIndex: null,
  currentDirectory: '',
  outputHistory: [],
};

export function terminalReducer(
  state: TerminalState,
  action: TerminalAction
): TerminalState {
  switch (action.type) {
    case 'CLEAR_TERMINAL':
      return {
        ...state,
        command: '',
        inputWidth: 0,
        outputHistory: [],
      };
    case 'SET_COMMAND':
      return {
        ...state,
        command: action.payload,
        historyIndex: null,
      };

    case 'SET_INPUT_WIDTH':
      return {
        ...state,
        inputWidth: action.payload,
      };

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
        inputWidth: state.promptHistory[newIndex].length,
        historyIndex: newIndex,
      };
    }

    case 'HISTORY_DOWN': {
      if (state.historyIndex === null) return state;

      const newIndex = state.historyIndex + 1;

      if (newIndex >= state.promptHistory.length) {
        return {
          ...state,
          command: '',
          inputWidth: 0,
          historyIndex: null,
        };
      }

      return {
        ...state,
        command: state.promptHistory[newIndex],
        inputWidth: state.promptHistory[newIndex].length,
        historyIndex: newIndex,
      };
    }

    case 'CLEAR_PROMPT_HISTORY':
      return {
        ...state,
        promptHistory: [],
      };

    case 'ADD_OUTPUT':
      return {
        ...state,
        outputHistory: [...state.outputHistory, action.payload],
      };

    case 'CLEAR_OUTPUT_HISTORY':
      return {
        ...state,
        outputHistory: [],
      };

    case 'SET_CURRENT_DIRECTORY':
      return {
        ...state,
        currentDirectory: action.payload,
      };

    case 'CLEAR_INPUT':
      return {
        ...state,
        command: '',
        inputWidth: 0,
      };

    default:
      return state;
  }
}
