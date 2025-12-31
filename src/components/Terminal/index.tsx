import { useEffect, useReducer, useState } from 'react';
import { Container } from './styles';
import { output } from '../../types/output';
import HistoryLog from '../HistoryLog';
import CommandLine from '../CommandLine';
import { DirectoryType } from '../../types/directory';
import { directoryTree } from '../../data/dirTree';
import * as Constants from '../../constants/commands';
import { commandList } from '../../data/commandList';
import { getCurrentDirectory } from '../../core/filesystem';
import { commandRegistry } from '../../core/commands';
import { CommandContext } from '../../core/commandEngine';
import { terminalReducer, initialTerminalState } from './reducer';

import { TerminalState } from './types';

const Terminal = () => {
  const [state, dispatch] = useReducer(terminalReducer, initialTerminalState);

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

  const clearPromptHistory = () => {
    dispatch({ type: 'CLEAR_PROMPT_HISTORY' });
    dispatch({ type: 'CLEAR_INPUT' });
  };

  const clearOutputHistory = () => {
    dispatch({ type: 'CLEAR_OUTPUT_HISTORY' });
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

  const autoComplete = () => {
    const [mainCommand, ...args] = state.command.trim().split(' ');
    const fullArgs = args.join(' ');

    const fullCommand = commandList.find((com) =>
      com.startsWith(mainCommand?.toLocaleLowerCase())
    );
    if (fullCommand && !fullArgs) {
      dispatch({
        type: 'SET_COMMAND',
        payload: fullCommand,
      });
      return;
    }

    let directory: DirectoryType | null = getCurrentDirectory(
      state.currentDirectory,
      directoryTree
    );
    let subDirectoryList = directory?.subDir?.map(
      (subDirectory) => subDirectory.name
    );

    const fullArgument = subDirectoryList?.find((subDir) =>
      subDir.startsWith(fullArgs)
    );
    if (fullArgument)
      dispatch({
        type: 'SET_COMMAND',
        payload: mainCommand + ' ' + fullArgument,
      });
  };

  const executeCommand = (input: string) => {
    const [cmd, ...args] = input.trim().split(' ');
    const handler = commandRegistry[cmd.toLowerCase()];

    if (!handler) {
      updateOutput(input, [`${cmd}: command not found`]);
      return;
    }

    const ctx: CommandContext = {
      currentDirectory: state.currentDirectory,
      directoryTree,
      setCurrentDirectory: (dir: string) =>
        dispatch({ type: 'SET_CURRENT_DIRECTORY', payload: dir }),
      clearTerminal: () => {
        clearPromptHistory();
        clearOutputHistory();
      },
    };

    const result = handler(args.join(' '), ctx);

    if (result?.output) updateOutput(input, result.output);
    if (result?.error) updateOutput(input, result.error);
  };

  return (
    <Container>
      <HistoryLog outputHistory={state.outputHistory} />
      <CommandLine
        currentDirectory={state.currentDirectory}
        command={state.command}
        inputWidth={state.inputWidth}
        handleInputChange={handleInputChange}
        onEnter={() => {
          addToPromptHistory(state.command);
          executeCommand(state.command);
          clearInput();
        }}
        onClear={() => executeCommand(Constants.CLEAR_COMMAND)}
        onAutocomplete={autoComplete}
      />
    </Container>
  );
};

export default Terminal;
