import { MouseEvent, useLayoutEffect, useReducer, useRef } from 'react';
import { complete } from '../../core/autocomplete';
import { executeCommand } from '../../core/commandEngine';
import { commandNames } from '../../core/commands';
import { directoryTree } from '../../data/dirTree';
import { FileAction } from '../../types/directory';
import CommandLine from '../CommandLine';
import HistoryLog from '../HistoryLog';
import { useTerminalKeyboard } from './hooks/useTerminalKeyboard';
import { initialTerminalState, terminalReducer } from './reducer';
import { Container } from './styles';

const Terminal = () => {
  const [state, dispatch] = useReducer(terminalReducer, initialTerminalState);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Keep the prompt in view after new output, or when a long command wraps
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [state.outputHistory, state.command]);

  const setCommand = (command: string) => {
    dispatch({ type: 'SET_COMMAND', payload: command });
  };

  const addOutput = (outputList: string[]) => {
    dispatch({
      type: 'ADD_OUTPUT',
      payload: {
        prompt: state.command,
        outputList,
        currentDirectory: state.currentDirectory,
      },
    });
  };

  const autoComplete = () => {
    const { value, candidates } = complete(
      state.command,
      state.currentDirectory,
      directoryTree,
      commandNames
    );

    if (candidates.length > 0) addOutput(candidates);
    setCommand(value);
  };

  const handleFileAction = (action: FileAction) => {
    switch (action.type) {
      case 'external-link':
        window.open(action.url, '_blank', 'noopener,noreferrer');
        break;
    }
  };

  const runCommand = () => {
    const result = executeCommand(state.command, {
      currentDirectory: state.currentDirectory,
      directoryTree,
    });

    if (state.command.trim()) {
      dispatch({ type: 'ADD_PROMPT_HISTORY', payload: state.command });
    }

    if (result.clear) {
      dispatch({ type: 'CLEAR_TERMINAL' });
      return;
    }

    addOutput(result.error ?? result.output ?? []);
    setCommand('');

    if (result.nextDirectory !== undefined) {
      dispatch({
        type: 'SET_CURRENT_DIRECTORY',
        payload: result.nextDirectory,
      });
    }

    if (result.action) handleFileAction(result.action);
  };

  const handleKeyDown = useTerminalKeyboard({
    onEnter: runCommand,
    onClear: () => dispatch({ type: 'CLEAR_TERMINAL' }),
    onAutocomplete: autoComplete,
    onHistoryDown: () => dispatch({ type: 'HISTORY_DOWN' }),
    onHistoryUp: () => dispatch({ type: 'HISTORY_UP' }),
  });

  const focusInput = (event: MouseEvent) => {
    // Don't steal focus from text being selected to copy
    if (event.target === inputRef.current) return;
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus();
  };

  return (
    <Container ref={containerRef} onClick={focusInput}>
      <HistoryLog outputHistory={state.outputHistory} />
      <CommandLine
        ref={inputRef}
        currentDirectory={state.currentDirectory}
        command={state.command}
        onCommandChange={setCommand}
        onKeyDown={handleKeyDown}
      />
    </Container>
  );
};

export default Terminal;
