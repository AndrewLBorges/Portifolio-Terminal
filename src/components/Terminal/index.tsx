import { useReducer } from 'react';
import { Container } from './styles';
import HistoryLog from '../HistoryLog';
import CommandLine from '../CommandLine';
import { directoryTree } from '../../data/dirTree';
import * as Constants from '../../constants/commands';
import { commandList } from '../../data/commandList';
import { getCurrentDirectory } from '../../core/filesystem';
import { terminalReducer, initialTerminalState } from './reducer';
import { useTerminalKeyboard } from './hooks/useTerminalKeyboard';
import { useCommandEngine } from '../../core/commandEngine/useCommandEngine';
import { FileAction } from '../../types/directory';

const Terminal = () => {
  const [state, dispatch] = useReducer(terminalReducer, initialTerminalState);

  const { executeCommand } = useCommandEngine();

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: 'SET_INPUT_WIDTH',
      payload: event.target.value.length,
    });

    dispatch({
      type: 'SET_COMMAND',
      payload: event.target.value,
    });
  };

  const clearInput = () => {
    dispatch({ type: 'CLEAR_INPUT' });
  };

  const clearTerminal = () => {
    dispatch({ type: 'CLEAR_TERMINAL' });
  };

  const addToPromptHistory = (prompt: string) => {
    dispatch({ type: 'ADD_PROMPT_HISTORY', payload: prompt });
  };

  const updateOutput = (command: string, newOutput: string[]) => {
    dispatch({
      type: 'ADD_OUTPUT',
      payload: {
        prompt: command,
        outputList: newOutput,
        currentDirectory:
          state.currentDirectory.trim().length > 0
            ? `/${state.currentDirectory}`
            : state.currentDirectory,
      },
    });
  };

  const autoComplete = (currentValue: string) => {
    const [mainCommand, ...args] = currentValue.trim().split(' ');
    const fullArgs = args.join(' ');

    const fullCommand = commandList.find((com) =>
      com.startsWith(mainCommand.toLowerCase())
    );

    if (fullCommand && !fullArgs) {
      dispatch({ type: 'SET_COMMAND', payload: fullCommand });
      dispatch({ type: 'SET_INPUT_WIDTH', payload: fullCommand.length });
      return;
    }

    const directory = getCurrentDirectory(
      state.currentDirectory,
      directoryTree
    );

    const subDirectoryList = directory?.subDir?.map(
      (subDirectory) => subDirectory.name
    );

    const fullArgument = subDirectoryList?.find((subDir) =>
      subDir.startsWith(fullArgs)
    );

    if (fullArgument) {
      const newValue = `${mainCommand} ${fullArgument}`;
      dispatch({ type: 'SET_COMMAND', payload: newValue });
      dispatch({ type: 'SET_INPUT_WIDTH', payload: newValue.length });
    }
  };

  const handleFileAction = (action: FileAction) => {
    switch (action.type) {
      case 'external-link':
        window.open(action.url, '_blank', 'noopener,noreferrer');
        break;
    }
  };

  const runCommand = (input: string) => {
    const result = executeCommand({
      input,
      currentDirectory: state.currentDirectory,
      setCurrentDirectory: (dir: string) =>
        dispatch({ type: 'SET_CURRENT_DIRECTORY', payload: dir }),
      clearTerminal,
    });

    if (result?.output) {
      updateOutput(input, result.output);
    }

    if (result?.error) {
      updateOutput(input, result.error);
    }

    if (result?.action) {
      handleFileAction(result.action);
    }
  };

  useTerminalKeyboard({
    onEnter: () => {
      addToPromptHistory(state.command);
      runCommand(state.command);
      clearInput();
    },
    onClear: () => runCommand(Constants.CLEAR_COMMAND),
    onAutocomplete: autoComplete,
    onHistoryDown: () => dispatch({ type: 'HISTORY_DOWN' }),
    onHistoryUp: () => dispatch({ type: 'HISTORY_UP' }),
    getCurrentValue: () => state.command,
  });

  return (
    <Container>
      <HistoryLog outputHistory={state.outputHistory} />
      <CommandLine
        currentDirectory={state.currentDirectory}
        command={state.command}
        inputWidth={state.inputWidth}
        handleInputChange={handleInputChange}
      />
    </Container>
  );
};

export default Terminal;
