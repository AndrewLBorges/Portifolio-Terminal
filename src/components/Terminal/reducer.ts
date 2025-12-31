import { TerminalState, TerminalAction } from './types';

export const initialTerminalState: TerminalState = {
  inputWidth: 0,
  command: '',
  promptHistory: [],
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
        promptHistory: [],
        outputHistory: [],
      };
    case 'SET_COMMAND':
      return {
        ...state,
        command: action.payload,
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
      };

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
